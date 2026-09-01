import { Component } from '@angular/core';
import { Header } from './features/landing/components/header/header';
import { Hero } from './features/landing/components/hero/hero';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
}

