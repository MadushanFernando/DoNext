import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../shared/ui/header/header';
import { Footer } from '../shared/ui/footer/footer';
import { Loading } from '../core/state/loading';

@Component({
  selector: 'app-layout',
  imports: [
    RouterOutlet,
    Header,
    Footer
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  loadingService = inject(Loading);
}
