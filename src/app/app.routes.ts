import { Routes } from '@angular/router';
import { BookListComponent } from './components/book-list/book-list';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },
  { path: 'books', component: BookListComponent }
];
