import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }
  validEmail: string = 'admin@disherfood.com';
  validPassword: string = '123456';

  // onSubmit() {
  //   if (this.loginForm.valid) {
  //     console.log('Login Data:', this.loginForm.value);
  //     // Here you would call your Auth Service
  //     // On success:
  //     this.router.navigate(['/add']);
  //   }
  // }
  onSubmit() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;

      if (email === this.validEmail && password === this.validPassword) {
        alert('Login successful');
        this.router.navigate(['/add']);
      } else {
        alert('Invalid email or password');
      }
    } else {
      alert('Please enter valid email and password');
    }
  }
}
