import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../models/interfaces/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {
 
  products: Product[] = [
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
    },
    {
      id: 2,
      name: 'Gaming Mouse',
      category: 'Electronics',
      price: 49.99,
      stock: 0,
      status: 'Out of Stock',
      description: 'RGB gaming mouse with programmable buttons',
      sku: 'ELEC-002',
      rating: 4.2,
      manufacturer: 'GameTech'
    },
    {
      id: 3,
      name: 'Laptop Backpack',
      category: 'Accessories',
      price: 39.99,
      stock: 3,
      status: 'Limited',
      description: 'Water-resistant backpack with USB charging port',
      sku: 'ACC-001',
      rating: 4.8,
      manufacturer: 'TravelGear'
    },
    {
      id: 4,
      name: 'Smart Watch',
      category: 'Electronics',
      price: 199.99,
      stock: 12,
      status: 'Available',
      description: 'Fitness tracker with heart rate monitor',
      sku: 'ELEC-003',
      rating: 4.6,
      manufacturer: 'TechFit'
    },
    {
      id: 5,
      name: 'Coffee Maker',
      category: 'Home',
      price: 89.99,
      stock: 8,
      status: 'Available',
      description: 'Programmable coffee maker with thermal carafe',
      sku: 'HOME-001',
      rating: 4.3,
      manufacturer: 'BrewMaster'
    },
    {
      id: 6,
      name: 'Yoga Mat',
      category: 'Sports',
      price: 29.99,
      stock: 2,
      status: 'Limited',
      description: 'Non-slip exercise mat with carrying strap',
      sku: 'SPT-001',
      rating: 4.7,
      manufacturer: 'FlexFit'
    },
    {
      id: 7,
      name: 'Desk Lamp',
      category: 'Home',
      price: 34.99,
      stock: 0,
      status: 'Out of Stock',
      description: 'LED desk lamp with wireless charging',
      sku: 'HOME-002',
      rating: 4.1,
      manufacturer: 'LightPlus'
    },
    {
      id: 8,
      name: 'Bluetooth Speaker',
      category: 'Electronics',
      price: 59.99,
      stock: 23,
      status: 'Available',
      description: 'Portable waterproof Bluetooth speaker',
      sku: 'ELEC-004',
      rating: 4.4,
      manufacturer: 'SoundWave'
    },
    {
      id: 9,
      name: 'Water Bottle',
      category: 'Sports',
      price: 19.99,
      stock: 5,
      status: 'Limited',
      description: 'Insulated stainless steel water bottle',
      sku: 'SPT-002',
      rating: 4.9,
      manufacturer: 'HydroFlask'
    },
    {
      id: 10,
      name: 'Notebook Set',
      category: 'Office',
      price: 14.99,
      stock: 50,
      status: 'Available',
      description: 'Set of 3 premium hardcover notebooks',
      sku: 'OFF-001',
      rating: 4.0,
      manufacturer: 'WriteWell'
    }
  ];

  selectedProduct: Product | null = null;
  showModal: boolean = false;

  viewProductDetails(product: Product): void {
    this.selectedProduct = product;
    this.showModal = true;
    console.log('Viewing product:', product); // For debugging
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedProduct = null;
  }
}