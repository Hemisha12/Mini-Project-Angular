import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Forms ke liye zaruri hai
import { StoreService } from '../store.service/store.service.component';
@Component({
  selector: 'app-login-popup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-popup.component.html',
  styleUrls: ['./login-popup.component.css'],
})
export class LoginPopupComponent {
  currState: string = 'Login';

  // User ka data store karne ke liye object
  data = {
    name: '',
    email: '',
    password: '',
  };

  @Output() setShowLogin = new EventEmitter<boolean>();

  // Constructor mein service inject karein
  constructor(public storeService: StoreService) {}

  onClose() {
    this.setShowLogin.emit(false);
  }

  onSubmit() {
    let endpoint =
      this.currState === 'Login' ? '/api/user/login' : '/api/user/register';

    // API call jo MongoDB mein data bhejegi
    this.storeService.loginOrRegister(endpoint, this.data).subscribe({
      next: (res: any) => {
        if (res.success) {
          this.storeService.setToken(res.token);
          this.onClose(); // Popup band karne ke liye
          alert(this.currState + ' Successful!');
        } else {
          alert(res.message);
        }
      },
      error: (err) => {
        console.error('API Error:', err);
        alert('Something went wrong!');
      },
    });
  }
}
