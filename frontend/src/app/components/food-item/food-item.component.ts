import { Component, Input } from '@angular/core';
import { StoreService } from '../store.service/store.service.component';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-food-item',
  imports: [CommonModule],
  templateUrl: './food-item.component.html',
  styleUrl: './food-item.component.css',
})
export class FoodItemComponent {
  @Input() id: string = '';
  @Input() name: string = '';
  @Input() image: string = '';
  @Input() price: number = 0;
  @Input() description: string = '';
  constructor(public storeService: StoreService) {}
}
