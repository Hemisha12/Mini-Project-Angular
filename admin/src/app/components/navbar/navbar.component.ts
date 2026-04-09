import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AssetsService } from '../../../../public/assets/assets.component'; // Naya Service path

import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
})
export class NavbarComponent {
  // Service ko inject karein
  constructor(
    public assetService: AssetsService,
    private router: Router,
  ) {}
  //   logout() {
  //     const confirmLogout = confirm('Are you sure you want to logout?');

  //     if (confirmLogout) {
  //       localStorage.removeItem('admin');
  //       alert('Logout successfully');
  //     }
  //   }
  // }

  logout() {
    const confirmLogout = confirm('Are you sure you want to logout?');

    if (confirmLogout) {
      // 3. Data remove karein
      localStorage.removeItem('admin');
      alert('Logout successfully');

      this.router.navigate(['/login']);
    }
  }
}
