import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AssetsService {
  // Backend URL
  public readonly url = 'http://localhost:4000';

  // Assets Paths (Ensure images are in src/assets/ folder)
  public readonly assets = {
    logo: 'assets/logo.png',
    add_icon: 'assets/add_icon.png',
    order_icon: 'assets/order_icon.png',
    profile_image: 'assets/profile_image.png',
    upload_area: 'assets/upload_area.png',
    parcel_icon: 'assets/parcel_icon.png'
  };

  constructor() { }
}