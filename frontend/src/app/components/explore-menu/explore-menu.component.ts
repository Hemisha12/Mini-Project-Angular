import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { menu_list } from '../../../../public/assets/assets.component'; // Path verify karein

@Component({
  selector: 'app-explore-menu',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './explore-menu.component.html',
  styleUrl: './explore-menu.component.css',
})
export class ExploreMenuComponent {
  // React props replacement
  @Input() category: string = 'All';
  @Output() categoryChange = new EventEmitter<string>();

  menu_list = menu_list;

  // React setCategory logic
  selectCategory(menuName: string) {
    const newCategory = this.category === menuName ? 'All' : menuName;
    this.categoryChange.emit(newCategory);
  }
}
