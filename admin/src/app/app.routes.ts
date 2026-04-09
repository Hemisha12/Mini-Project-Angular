import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'add', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./pages/add/add.component').then((m) => m.AddComponent),
  },
  {
    path: 'list', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./pages/list/list.component').then((m) => m.ListComponent),
  },
  {
    path: 'orders', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./pages/orders/orders.component').then((m) => m.OrdersComponent),
  },
  {
    path: 'login', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./components/login/login.component').then(
        (m) => m.LoginComponent
      ),
    data: { hideLayout: true },
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];
