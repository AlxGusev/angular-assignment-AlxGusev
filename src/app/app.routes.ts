import { Routes } from '@angular/router';
import { Home } from './home/home'
import { ApiDataPage } from './api-data-page/api-data-page';
import { FormPage } from './form-page/form-page';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'home' },
    { path: 'home', component: Home },
    { path: 'tasks', component: ApiDataPage },
    { path: 'add', component: FormPage },
];