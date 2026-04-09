import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoginPopupComponent } from './components/login-popup/login-popup.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ExploreMenuComponent } from './components/explore-menu/explore-menu.component';
import { FoodDisplayComponent } from './components/food-display/food-display.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
    NavbarComponent,
    LoginPopupComponent,
    RouterModule,
    HeaderComponent,
    FooterComponent,
    ExploreMenuComponent,
    FoodDisplayComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'frontend';
  showLogin: boolean = false;
  currentCategory: string = 'All';
}
