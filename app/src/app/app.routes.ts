import { Routes } from '@angular/router';
import { Login } from './login/login';
import { App } from './app';
import { Form } from './form/form';

export const routes: Routes = [
    {path:"login",component:Login},
    {path:"dashboard",component:Form},
    { path: '', redirectTo: '/login', pathMatch: 'full' }
];
