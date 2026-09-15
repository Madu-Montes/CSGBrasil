import { Component } from '@angular/core';
import { Header } from '../components/header/header';
import { Hero } from '../components/hero/hero';
import { About } from '../components/about/about';
import { Testimonials } from '../components/testimonials/testimonials';
import { Events } from '../components/events/events';
import { Products } from '../components/products/products';
import { Supportes } from '../components/supportes/supportes';
import { Footer } from '../components/footer/footer';

@Component({
  imports: [Header, Hero, About, Testimonials, Events, Products, Supportes, Footer, ],
  selector: 'app-landing',
  styleUrl: './landing.scss',
  templateUrl: './landing.html',
})
export class Landing {}
