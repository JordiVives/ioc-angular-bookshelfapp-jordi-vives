import { Routes } from '@angular/router';
import { BooksPage } from './pages/books-page/books-page.component';
import { Library } from './pages/library/library.component';
import { Login } from './pages/login/login.component';
import { BookInfoPage } from './pages/book-info-page/book-info-page.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {path: 'books', component: BooksPage, data: {breadCrumb: 'Catàleg'}},
    {path: 'library', component: Library, data: {breadCrumb: 'Biblioteca Personal'}, canActivate: [authGuard]},
    {path: 'statistics', loadChildren: () => import('./pages/statistics/statistics.routes').then(m => m.statisticsRoutes), data: {breadCrumb: 'Estadístiques'}},
    {path: 'login', component: Login, data: {breadCrumb: 'Iniciar sessió'}},
    {path: 'books/:id', component: BookInfoPage, data: {breadCrumb: 'Informació del Llibre'}},
    {path: '', redirectTo: 'books', pathMatch: 'full'},
    {path: '**', redirectTo: 'books'}
];
