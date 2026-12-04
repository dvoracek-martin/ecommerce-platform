import {RenderMode, ServerRoute} from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'products/:id/:slug',
    renderMode: RenderMode.Server
  },
  {
    path: 'admin/products/update/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'admin/categories/update/:id',
    renderMode: RenderMode.Server
  },
  {
    path: 'admin/tags/update/:id',
    renderMode: RenderMode.Server
  },
  {
    path: '**',
    renderMode: RenderMode.Server
  }
];
