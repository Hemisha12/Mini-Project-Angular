import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { StoreService } from '../../components/store.service/store.service.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css'],
})
export class MyOrdersComponent implements OnInit {
  data: any[] = [];
  token: string | null = null;

  constructor(private http: HttpClient, private storeService: StoreService) {}

  ngOnInit(): void {
    // LocalStorage se token check karein
    this.token = localStorage.getItem('token');
    if (this.token) {
      this.fetchOrders();
    }
  }

  fetchOrders() {
    const url = this.storeService.url + '/api/order/userorders';
    const headers = new HttpHeaders({
      Authorization: `Bearer ${this.token}`,
    });

    // POST request with empty body {}
    this.http.post<any>(url, {}, { headers }).subscribe({
      next: (response) => {
        if (response.success) {
          this.data = response.data;
        }
      },
      error: (err) => {
        console.error('Error fetching orders:', err);
      },
    });
  }
}
