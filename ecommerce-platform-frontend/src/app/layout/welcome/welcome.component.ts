import {Component, ChangeDetectionStrategy} from '@angular/core';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./welcome.component.scss']
})
export class WelcomeComponent {
}
