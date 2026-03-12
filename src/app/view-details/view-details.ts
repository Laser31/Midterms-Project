import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink, RouterOutlet } from '@angular/router';
import { Product } from '../models/interfaces/product';
import { ProductServicesComponent } from '../services/product-services/product-services.component';

@Component({
  selector: 'app-view-details',
  imports: [FormsModule,CommonModule,RouterLink,RouterOutlet],
  templateUrl: './view-details.html',
  styleUrl: './view-details.css',
})
export class ViewDetails {
  productId = '';
  product : Product | undefined;
  reviewNote = '';
  errorMessage = ''

  constructor (
    private route: ActivatedRoute,
    private router: Router,
    private productService : ProductServicesComponent
  ) {}

  ngOnInit() {
    const id = Number ( this.route.snapshot.paramMap.get('id'))
    if (isNaN(id)) {
      this.errorMessage = 'Invalid user ID.';
      return;
    }
  }
}
