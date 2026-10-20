import { Routes } from '@angular/router';
import { Mentorship } from './features/mentorship/mentorship';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/landing/landing/landing').then((m) => m.Landing),
  },
  {
    path: 'mentoria',
    component: Mentorship,
  },
];
