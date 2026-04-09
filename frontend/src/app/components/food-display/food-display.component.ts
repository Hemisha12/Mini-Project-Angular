import { Component, Input, OnInit } from '@angular/core'; // 1. OnInit add kiya
import { StoreService } from '../store.service/store.service.component';
import { FoodItemComponent } from '../food-item/food-item.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-food-display',
  standalone: true, // standalone ensure karein
  imports: [CommonModule, FoodItemComponent],
  templateUrl: './food-display.component.html',
  styleUrl: './food-display.component.css',
})
export class FoodDisplayComponent implements OnInit {
  // 2. implements OnInit lagaya
  @Input() category: string = 'All';
  food_list: any[] = [];

  // 3. Constructor mein naam 'storeService' kar diya taaki neeche match kare
  constructor(private storeService: StoreService) {}

  ngOnInit(): void {
    this.storeService.getFoodList().subscribe({
      next: (res: any) => {
        // Backend data format handling
        if (res && res.data && Array.isArray(res.data)) {
          this.food_list = res.data;
        } else if (Array.isArray(res)) {
          this.food_list = res;
        } else {
          console.error('Backend did not return an array!', res);
          this.food_list = [];
        }
      },
      error: (err) => console.error('API Error:', err),
    });
  }
}
