import { Component, Injectable } from '@angular/core';
import { Product } from '../../models/interfaces/product';

@Component({
  selector: 'app-product-services',
  imports: [],
  templateUrl: './product-services.component.html',
  styleUrl: './product-services.component.css'
})
export class ProductServicesComponent {
   @Injectable({
    providedIn: 'root'
   })
   
  private products: Product[] =  [
    {
      id: 1,
      name: 'Wireless Headphones',
      category: 'Electronics',
      price: 79.99,
      stock: 45,
      status: 'Available',
      description: 'High-quality wireless headphones with noise cancellation',
      sku: 'ELEC-001',
      rating: 4.5,
      manufacturer: 'SoundMaster'
    }
  ]

  getProducts(): Product[]{
    return this.products
  }
  getProductById(id: number): Product | undefined {
   return this.products.find(e => e.id === id);
  }

  updateProduct(updated:Product): void {
    const idx = this.products.findIndex(e => e.id === updated.id);
    if (idx !== -1) this.products[idx] = {...updated};
  }

  isAuthenticated(): boolean {
    return !!sessionStorage.getItem('auth_token');
  }
  login(): void { sessionStorage.setItem('auth_token','demo-token')}
  logout(): void { sessionStorage.removeItem('auth_token');}

}
