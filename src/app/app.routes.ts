import { Routes } from '@angular/router';
import { Users } from './features/users/users';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', loadComponent: () => import('./home/home').then(m => m.Home) },
  { path: 'users', component: Users },
  { path: '**', redirectTo: '/home' }
];
