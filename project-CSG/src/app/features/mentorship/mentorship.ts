import { Component } from '@angular/core';
import { Header } from '../landing/components/header/header';
import { Footer } from '../landing/components/footer/footer';

@Component({
  selector: 'app-mentorship',
  standalone: true,
  imports: [Header, Footer],
  templateUrl: './mentorship.html',
  styleUrl: './mentorship.scss',
})
export class Mentorship {}
