import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
    title: 'E-Commerce-Kais | Home',
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./components/search/search.component').then((m) => m.SearchComponent),
    title: 'E-Commerce-Kais | Search',
  },
  {
    path: 'inbox',
    loadComponent: () =>
      import('./components/inbox/inbox.component').then((m) => m.InboxComponent),
    title: 'E-Commerce-Kais | Inbox',
  },
  {
    path: 'Movies',
    loadComponent: () =>
      import('./components/movies/movies.component').then((m) => m.MoviesComponent),
    title: 'E-Commerce-Kais | Movies',
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./components/products/products.component').then(
        (m) => m.ProductsComponent,
      ),
    title: 'E-Commerce-Kais | Products',
  },
  {
    path: 'navbar',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'footer',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/app-not-found/app-not-found.component').then(
        (m) => m.AppNotFoundComponent,
      ),
    title: 'E-Commerce-Kais | Not Found',
  },
];
