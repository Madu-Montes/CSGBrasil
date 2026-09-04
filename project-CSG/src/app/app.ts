import { Component } from '@angular/core';
import { Header } from './features/landing/components/header/header';
import { Hero } from './features/landing/components/hero/hero';
import { About } from './features/landing/components/about/about';
import { Testimonials } from './features/landing/components/testimonials/testimonials';
import { Events } from './features/landing/components/events/events';
import { Products } from './features/landing/components/products/products';
import { Supportes } from './features/landing/components/supportes/supportes';
import { Footer } from "./features/landing/components/footer/footer";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Header, Hero, About, Testimonials, Events, Products, Supportes, Footer],
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {

}

