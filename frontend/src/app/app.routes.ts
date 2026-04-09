import { Routes } from '@angular/router';
import { CartComponent } from './pages/cart/cart.component';

export const routes: Routes = [
  {
    path: 'cart',
    loadComponent: () =>
      import('./pages/cart/cart.component').then((m) => m.CartComponent),
  },
  {
    path: '', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./components/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'order', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./pages/place-order/place-order.component').then(
        (m) => m.PlaceOrderComponent
      ),
  },
  {
    path: 'verify', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./pages/verify/verify.component').then((m) => m.VerifyComponent),
  },
  {
    path: 'myorders', // Khali path (Localhost:4200)
    loadComponent: () =>
      import('./pages/my-orders/my-orders.component').then(
        (m) => m.MyOrdersComponent
      ),
  },
];
