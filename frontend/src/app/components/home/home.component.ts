import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// FoodDisplayComponent ko yahan import karein
import { FoodDisplayComponent } from '../food-display/food-display.component';
import { HeaderComponent } from '../header/header.component';
import { ExploreMenuComponent } from '../explore-menu/explore-menu.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    ExploreMenuComponent,
    FoodDisplayComponent, // <--- Yeh yahan hona bahut zaroori hai
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  currentCategory: string = 'All';
}
