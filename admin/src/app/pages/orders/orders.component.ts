import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AssetsService } from '../../../../public/assets/assets.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css'],
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];
  url: string = '';

  constructor(
    private http: HttpClient,
    public assetService: AssetsService,
  ) {
    this.url = this.assetService.url;
  }

  ngOnInit(): void {
    this.fetchAllOrders();
  }

  fetchAllOrders() {
    this.http.get<any>(this.url + '/api/order/list').subscribe({
      next: (res) => {
        if (res.success) {
          this.orders = res.data;
        } else {
          alert('Error fetching orders');
        }
      },
      error: (err) => console.error(err),
    });
  }

  // statusHandler(event: any, orderId: string) {
  //   const status = event.target.value;
  //   this.http.post<any>(this.url + "/api/order/status", { orderId, status }).subscribe({
  //     next: (res) => {
  //       if (res.success) {
  //         this.fetchAllOrders();
  //       }
  //     },
  //     error: (err) => console.error(err)
  //   });
  // }
  statusHandler(event: any, orderId: string) {
    const status = event.target.value;

    this.http
      .post<any>(this.url + '/api/order/status', { orderId, status })
      .subscribe({
        next: (res) => {
          if (res.success) {
            alert('Order status updated successfully'); // message
            this.fetchAllOrders();
          } else {
            alert('Failed to update order status');
          }
        },
        error: (err) => {
          console.error(err);
          alert('Server error while updating order status');
        },
      });
  }
}
