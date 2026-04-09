import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { assets as all_assets } from '../../../../public/assets/assets.component';
@Injectable({
  providedIn: 'root', // Yeh line zaroori hai
})
export class StoreService {
  public food_list: any[] = [];

  public token: string = '';
  public url: string = 'http://localhost:4000'; // Make sure this exists!
  public cartItems: { [key: string]: number } = {};
  public assets = all_assets;

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      this.token = localStorage.getItem('token') || '';
    }
  }
  // Login/Register ke liye API call
  loginOrRegister(endpoint: string, data: any): Observable<any> {
    // endpoint "/api/user/login" ya "/api/user/register" hoga
    return this.http.post(`${this.url}${endpoint}`, data);
  }
  setToken(newToken: string) {
    this.token = newToken;
    if (isPlatformBrowser(this.platformId)) {
      if (newToken) {
        localStorage.setItem('token', newToken);
      } else {
        localStorage.removeItem('token');
      }
    }
  }
  addToCart(itemId: string) {
    if (!this.cartItems[itemId]) {
      this.cartItems[itemId] = 1;
    } else {
      this.cartItems[itemId] += 1;
    }
  }

  removeFromCart(itemId: string) {
    if (this.cartItems[itemId] > 0) {
      this.cartItems[itemId] -= 1;
    }
  }
  // Is method ka naam check karein (Navbar mein yahi use ho raha hai)
  getTotalCartAmount(): number {
    let totalAmount = 0;
    for (const item in this.cartItems) {
      if (this.cartItems[item] > 0) {
        let itemInfo = this.food_list.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * this.cartItems[item];
        }
      }
    }
    return totalAmount;
  }

  getFoodList(): Observable<any> {
    return this.http.get<any>('http://localhost:4000/api/food/list').pipe(
      tap((response) => {
        // Agar backend se { success: true, data: [...] } aa raha hai:
        if (response.data) {
          this.food_list = response.data;
        } else {
          // Agar direct array aa raha hai:
          this.food_list = response;
        }
        console.log('Sahi Data:', this.food_list);
      })
    );
  }
}
