import {Component, Inject, OnDestroy, OnInit, PLATFORM_ID, ChangeDetectionStrategy} from '@angular/core';
import {isPlatformBrowser} from '@angular/common';
import {Router} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';
import {ConfirmationDialogComponent} from '../../../shared/confirmation-dialog/confirmation-dialog.component';
import {MediaDTO} from '../../../dto/media/media-dto';
import {ResponseProductDTO} from '../../../dto/product/response-product-dto';
import {ProductService} from '../../../services/product.service';
import {FormControl} from '@angular/forms';
import {debounceTime, distinctUntilChanged} from 'rxjs/operators';
import {MatSnackBar} from '@angular/material/snack-bar';
import {TagService} from '../../../services/tag.service';
import {ResponseTagDTO} from '../../../dto/tag/response-tag-dto';
import {TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-products-admin-list',
  templateUrl: './products-admin-list.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./products-admin-list.component.scss']
})
export class ProductsAdminListComponent implements OnInit, OnDestroy {
  products: ResponseProductDTO[] = [];
  filteredProducts: ResponseProductDTO[] = [];
  isLoading = true;
  error: string | null = null;
  activeSlideIndices: number[] = [];
  searchControl = new FormControl('');
  activeSeControl = new FormControl(false);
  private intervals: any[] = [];

  constructor(
    private productService: ProductService,
    private tagService: TagService,
    private router: Router,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {
  }

  ngOnInit(): void {
    this.loadProducts();
    this.setupSearchFilter();
    this.activeSeControl.valueChanges.subscribe(() => this.applyFilters());
  }

  ngOnDestroy(): void {
    this.intervals.forEach(i => clearInterval(i));
  }

  setupSearchFilter(): void {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    const searchValue = (this.searchControl.value || '').toLowerCase().trim();
    const onlyActive = this.activeSeControl.value;

    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.translatedName.toLowerCase().includes(searchValue);
      const matchesActive = onlyActive ? product.active === true : true;
      return matchesSearch && matchesActive;
    });

    this.initializeCarousels();
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  loadProducts(): void {
    this.isLoading = true;
    this.productService.getAllProductsAdmin().subscribe({
      next: data => {
        this.products = data;
        this.filteredProducts = [...this.products];
        this.initializeCarousels();
        this.translateProducts()
        this.isLoading = false;
        this.error = null;
      },
      error: err => {
        this.error = err.message || this.translate.instant('PRODUCTS.ADMIN.LOAD_FAILED');
        this.isLoading = false;
      }
    });
  }

  initializeCarousels(): void {
    this.activeSlideIndices = [];
    this.filteredProducts.forEach((product, idx) => {
      if (!product.media || product.media.length < 1)
        return;
      this.activeSlideIndices[idx] = 0;
      const mediaCount = product.media?.length || 0;
      this.startCarousel(idx, mediaCount);
    });
  }

  startCarousel(productIndex: number, mediaCount: number): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (mediaCount <= 1) return;
    if (this.intervals[productIndex]) clearInterval(this.intervals[productIndex]);
    this.intervals[productIndex] = setInterval(() => {
      this.nextSlide(productIndex, mediaCount);
    }, 5000);
  }


  nextSlide(index: number, mediaCount: number): void {
    this.activeSlideIndices[index] = (this.activeSlideIndices[index] + 1) % mediaCount;
  }

  setActiveSlide(productIndex: number, slideIndex: number): void {
    this.activeSlideIndices[productIndex] = slideIndex;
    clearInterval(this.intervals[productIndex]);

    const mediaCount = this.filteredProducts[productIndex].media?.length || 0;
    this.startCarousel(productIndex, mediaCount);
  }

  trackById(_idx: number, item: ResponseProductDTO): number {
    return item.id;
  }

  trackByObjectKey(_idx: number, item: MediaDTO): string {
    return item.objectKey;
  }

  openDeleteDialog(itemId: number): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: 'DIALOG.DELETE_PRODUCT_TITLE',
        message: 'DIALOG.DELETE_PRODUCT_MESSAGE'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) this.deleteProduct(itemId);
    });
  }

  navigateToUpdate(itemId: number): void {
    this.router.navigate([`/admin/products/update/${itemId}`]);
  }

  navigateToCreate(): void {
    this.router.navigate(['/admin/products/create']);
  }

  navigateHome(): void {
    this.router.navigate(['/']);
  }

  private deleteProduct(id: number): void {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
        this.filteredProducts = this.filteredProducts.filter(p => p.id !== id);
        this.snackBar.open(this.translate.instant('PRODUCTS.ADMIN.DELETE_SUCCESS'), this.translate.instant('COMMON.CLOSE'), {duration: 3000});
      },
      error: err => console.error('Delete failed:', err)
    });
  }

  private translateProducts() {
    this.products.forEach(product => {
      product.translatedName = this.productService.getLocalizedName(product);
      product.translatedDescription = this.productService.getLocalizedDescription(product);
      product.translatedUrl = this.productService.getLocalizedUrl(product);
      product.responseTagDTOS.forEach(tag => {
          tag.translatedName = this.tagService.getLocalizedName(tag);
          tag.translatedDescription= this.tagService.getLocalizedDescription(tag);
          tag.translatedUrl= this.tagService.getLocalizedUrl(tag);
        });
    });
  }

  onTagClick(responseTagDTO: ResponseTagDTO): void {
    console.log(JSON.stringify(responseTagDTO));
    this.router.navigate(['/products'], {
      queryParams: {tags: responseTagDTO.translatedUrl}
    }).then(() => {
    });
  }
}
