import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { AssetsService } from '../../../../public/assets/assets.component';

@Component({
  selector: 'app-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.css'],
})
export class AddComponent {
  isSubmitting: boolean = false;
  image: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;

  // Success ya Error message screen par dikhane ke liye
  message: string = '';

  data = {
    name: '',
    description: '',
    category: 'Salad',
    price: '',
  };

  constructor(
    public assetService: AssetsService,
    private http: HttpClient,
  ) {}

  onImageChange(event: any) {
    this.image = event.target.files[0];
    if (this.image) {
      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(this.image);
    }
  }

  // onSubmitHandler() {
  //   if (!this.image) {
  //     alert('Please upload an image');
  //     return;
  //   }

  //   const formData = new FormData();
  //   formData.append('image', this.image);
  //   formData.append('name', this.data.name);
  //   formData.append('description', this.data.description);
  //   formData.append('category', this.data.category);
  //   formData.append('price', this.data.price);

  //   this.http
  //     .post<any>(`${this.assetService.url}/api/food/add`, formData)
  //     .subscribe({
  //       next: (res) => {
  //         if (res.success) {
  //           this.message = '✅ Food Added Successfully';
  //           // Form Reset
  //           this.data = {
  //             name: '',
  //             description: '',
  //             category: 'Salad',
  //             price: '',
  //           };
  //           this.image = null;
  //           this.imagePreview = null;
  //         } else {
  //           this.message = '❌ Failed to add food';
  //         }
  //         // 3 second baad message hata dein
  //         setTimeout(() => (this.message = ''), 3000);
  //       },
  //       error: (err) => {
  //         this.message = '❌ Server Error';
  //         console.error(err);
  //       },
  //     });
  // }
  onSubmitHandler() {
    if (!this.image) {
      alert('Please upload an image');
      return;
    }
    if (!this.data.name || !this.data.price) {
      alert('Please fill product name and price');
      return;
    }
    const priceValue = Number(this.data.price);
    if (!this.data.name || !this.data.price || priceValue < 100) {
      alert('price must be at least ₹100');
      return;
    }
    // Check if already submitting to prevent duplicates
    if (this.isSubmitting) return;

    this.isSubmitting = true; // Request shuru hote hi true karein

    const formData = new FormData();
    formData.append('name', this.data.name);
    formData.append('description', this.data.description);
    formData.append('category', this.data.category);
    formData.append('price', this.data.price);
    formData.append('image', this.image);
    this.http
      .post<any>(`${this.assetService.url}/api/food/add`, formData)
      .subscribe({
        next: (res) => {
          this.isSubmitting = false; // Response aane par false karein
          if (res.success) {
            alert('Food Added Successfully');
            this.resetForm();
          } else {
            // Agar backend se success: false aata hai (Duplicate case)
            alert('❌ ' + res.message);
            this.message = '❌ ' + res.message;
            setTimeout(() => (this.message = ''), 3000);
          }
        },
        error: () => {
          this.isSubmitting = false; // Error par bhi false karein
          alert('Server Error');
        },
      });
  }

  resetForm() {
    this.data = { name: '', description: '', category: 'Salad', price: '' };
    this.image = null;
    this.imagePreview = null;
  }
}
