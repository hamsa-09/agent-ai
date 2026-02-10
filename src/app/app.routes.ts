import { Routes } from '@angular/router';
import { LandingComponent } from './features/public/landing/landing.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'auth', loadChildren: () => import('./features/auth/auth.routes').then(m => m.authRoutes) },
  { path: '**', redirectTo: '' }
];
