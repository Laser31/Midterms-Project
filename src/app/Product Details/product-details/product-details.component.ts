import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { ProductsComponent } from '../../products/products';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/interfaces/product';
import { ProductServicesComponent } from '../../services/product-services/product-services.component';

@Component({
  selector: 'app-product-details',
  imports: [FormsModule,CommonModule,RouterLink,RouterOutlet],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit{
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  product: Product|undefined;
  saved  = false;
  errorMessage= '';
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductServicesComponent
 ) {}
 ngOninit() {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.product = this.productService.getProductById(id);
 
  if (!this.product) {
    this.errorMessage = `Product with ID ${id} not found.`
  }
 }
  goBack(): void{
    this.router.navigate(['/products']);
  }
  save(): void {
    
    if (this.product){
      this.productService.updateProduct(this.product);
      this.saved = true;
      setTimeout(() => (this.saved=false), 2500);
    }
  }
  }
  


