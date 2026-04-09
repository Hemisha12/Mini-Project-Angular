import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { StoreService } from '../store.service/store.service.component'; // Assume this service exists
import { CommonModule } from '@angular/common';
import { isModuleNamespaceObject } from 'util/types';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule, // <--- Yahan hona chahiye tabhi [ngClass] chalega
    RouterModule, // <--- Isse routerLink chalega
  ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  // Equivalent to setShowLogin prop
  @Output() showLogin = new EventEmitter<boolean>();

  // Equivalent to useState("Home")
  activeMenu: string = 'Home';

  constructor(
    public storeService: StoreService, // Injected service for cart and token logic
    private router: Router,
  ) {}

  setMenu(menuName: string): void {
    this.activeMenu = menuName;
  }

  // logout(): void {
  //   localStorage.removeItem('token');
  //   this.storeService.setToken('');
  //   this.router.navigate(['/']);
  // }
  // logout() {
  //   this.storeService.setToken(''); // Service method call karein
  //   this.router.navigate(['/']);
  // }
  logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');

    if (confirmLogout) {
      localStorage.removeItem('token');
      this.storeService.token = '';
      this.router.navigate(['/']);
      alert('Logout successfully');
    }
  }
  handleCartClick() {
    if (this.storeService.token) {
      this.router.navigate(['/cart']);
    } else {
      // Agar token nahi hai toh login popup open karo
      this.showLogin.emit(true);
      alert('Please Login to view your cart');
    }
  }

  onSignInClick() {
    this.showLogin.emit(true); // Login popup open karne ke liye
  }

  navigateToOrders(): void {
    this.router.navigate(['/myorders']);
  }
}
