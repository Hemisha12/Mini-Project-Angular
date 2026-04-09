import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreService } from '../../components/store.service/store.service.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent {
  constructor(
    public storeService: StoreService,
    private router: Router,
  ) {}

  proceedToCheckout() {
    if (this.storeService.getTotalCartAmount() === 0) {
      alert('Please select food first');
    } else {
      alert('Proceed to checkout');
      this.router.navigate(['/order']); // checkout page route
    }
  }
}
