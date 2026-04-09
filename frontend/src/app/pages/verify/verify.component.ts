import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { StoreService } from '../../components/store.service/store.service.component'; // Apne service ka path check karein

@Component({
  selector: 'app-verify',
  templateUrl: './verify.component.html',
  styleUrls: ['./verify.component.css'],
})
export class VerifyComponent implements OnInit {
  success: string | null = null;
  orderId: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private storeService: StoreService
  ) {}

  ngOnInit(): void {
    // 1. URL se query parameters lena (React's useSearchParams)
    this.success = this.route.snapshot.queryParamMap.get('success');
    this.orderId = this.route.snapshot.queryParamMap.get('orderId');

    console.log(this.success, this.orderId);

    this.verifyPayment();
  }

  async verifyPayment() {
    const url = this.storeService.url + '/api/order/verify';
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    try {
      // 2. API Call (React's axios.post)
      this.http
        .post<any>(
          url,
          { success: this.success, orderId: this.orderId },
          { headers }
        )
        .subscribe({
          next: (response) => {
            if (response.success) {
              this.router.navigate(['/myorders']);
            } else {
              this.router.navigate(['/']);
            }
          },
          error: (error) => {
            console.log('VERIFY PAYMENT ERROR =>', error);
            this.router.navigate(['/']);
          },
        });
    } catch (error) {
      console.log('Unexpected Error =>', error);
      this.router.navigate(['/']);
    }
  }
}
