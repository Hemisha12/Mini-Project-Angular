import { Component, OnInit } from '@angular/core';
import { StoreService } from '../../components/store.service/store.service.component';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './place-order.component.html',
  styleUrls: ['./place-order.component.css'],
})
export class PlaceOrderComponent implements OnInit {
  data = {
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: '',
  };

  constructor(
    public storeService: StoreService,
    private router: Router,
    private http: HttpClient,
  ) {}

  ngOnInit(): void {
    // Check if user is logged in and cart is not empty
    if (
      !this.storeService.token ||
      this.storeService.getTotalCartAmount() === 0
    ) {
      this.router.navigate(['/cart']);
    }
  }

  // placeOrder() {
  //   let orderItems: any[] = [];

  //   this.storeService.food_list.forEach((item) => {
  //     if (this.storeService.cartItems[item._id] > 0) {
  //       let itemInfo = { ...item };
  //       itemInfo['quantity'] = this.storeService.cartItems[item._id];
  //       orderItems.push(itemInfo);
  //     }
  //   });

  //   let orderData = {
  //     address: this.data,
  //     items: orderItems,
  //     amount: this.storeService.getTotalCartAmount() + 20,
  //   };

  //   // API Call
  //   this.http
  //     .post(this.storeService.url + '/api/order/place', orderData, {
  //       headers: { Authorization: `Bearer ${this.storeService.token}` },
  //     })
  //     .subscribe({
  //       next: (response: any) => {
  //         if (response.success) {
  //           const { session_url } = response;
  //           window.location.replace(session_url);
  //         } else {
  //           alert('Error placing order');
  //         }
  //       },
  //       error: (err) => {
  //         console.error('ORDER ERROR =>', err);
  //         alert('Unauthorized / Connection Error');
  //       },
  //     });
  // }
  placeOrder() {
    // Check delivery information
    if (
      !this.data.firstName ||
      !this.data.lastName ||
      !this.data.email ||
      !this.data.street ||
      !this.data.city ||
      !this.data.state ||
      !this.data.zipcode ||
      !this.data.country ||
      !this.data.phone
    ) {
      alert('Please fill all delivery information');
      return;
    }
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(this.data.phone)) {
      alert('Phone number must be exactly 10 digits');
      return;
    }
    // Check cart empty
    if (this.storeService.getTotalCartAmount() === 0) {
      alert('Please select food before payment');
      return;
    }

    let orderItems: any[] = [];

    this.storeService.food_list.forEach((item) => {
      if (this.storeService.cartItems[item._id] > 0) {
        let itemInfo = { ...item };
        itemInfo['quantity'] = this.storeService.cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: this.data,
      items: orderItems,
      amount: this.storeService.getTotalCartAmount() + 20,
    };

    // API Call
    this.http
      .post(this.storeService.url + '/api/order/place', orderData, {
        headers: { Authorization: `Bearer ${this.storeService.token}` },
      })
      .subscribe({
        next: (response: any) => {
          if (response.success) {
            const { session_url } = response;
            window.location.replace(session_url);
          } else {
            alert('Error placing order');
          }
        },
        error: (err) => {
          console.error('ORDER ERROR =>', err);
          alert('Unauthorized / Connection Error');
        },
      });
  }
}
