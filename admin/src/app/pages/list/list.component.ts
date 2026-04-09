import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { AssetsService } from '../../../../public/assets/assets.component';
import { Router } from '@angular/router'; // Router import karein
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.css'],
})
export class ListComponent implements OnInit {
  list: any[] = [];
  url: string = '';
  showModal: boolean = false;
  selectedFood: any = {};

  constructor(
    private http: HttpClient,
    public assetService: AssetsService,
    private router: Router, // Router inject karein
  ) {
    this.url = this.assetService.url;
  }

  ngOnInit(): void {
    this.fetchList();
  }

  fetchList() {
    this.http.get<any>(`${this.url}/api/food/list`).subscribe({
      next: (res) => {
        if (res.success) {
          this.list = res.data;
        } else {
          alert('Error fetching list');
        }
      },
      error: (err) => console.error(err),
    });
  }
  openEditModal(item: any) {
    this.selectedFood = { ...item }; // Spread operator use kiya taaki original list turant change na ho
    this.showModal = true;
  }
  // Naya Update Function
  updateFood() {
    if (this.selectedFood.price < 100) {
      alert('price must be at least ₹100');
      return; // Function yahi ruk jayega, API call nahi hogi
    }
    this.http
      .post<any>(`${this.url}/api/food/update`, this.selectedFood)
      .subscribe({
        next: (res) => {
          if (res.success) {
            alert('Updated successfully!');
            this.showModal = false;
            this.fetchList(); // List refresh karein
          } else {
            alert('Update failed');
          }
        },
        error: (err) => console.error(err),
      });
  }

  // Note: Agar aap 'Add' page ko hi 'Edit' ke liye use kar rahe hain,
  // toh queryParams se data fetch kar sakte hain.

  removeFood(foodId: string) {
    const confirmDelete = confirm(
      'Are you sure you want to remove this food item?',
    );
    if (!confirmDelete) return;

    this.http
      .post<any>(`${this.url}/api/food/remove`, { id: foodId })
      .subscribe({
        next: (res) => {
          if (res.success) {
            alert('Food removed successfully');
            this.fetchList();
          } else {
            alert('Error removing food');
          }
        },
        error: (err) => console.error(err),
      });
  }
}
