import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Signup } from './pages/signup/signup';
import { Dashboard } from './pages/dashboard/dashboard';
import { SignDocument } from './pages/sign-document/sign-document';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'signup',
    component: Signup
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'sign/:token',
    component: SignDocument
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];