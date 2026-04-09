import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router'; // 1. Router import karein
import { CommonModule } from '@angular/common'; // 2. CommonModule import karein
import { NavbarComponent } from './components/navbar/navbar.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  // 3. CommonModule ko imports mein add karein
  imports: [RouterOutlet, NavbarComponent, SidebarComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'admin';

  // 4. Constructor mein router ko PUBLIC define karein
  constructor(public router: Router) {}
  
}
