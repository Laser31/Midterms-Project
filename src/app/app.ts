import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductsComponent } from './products/products';
import { ViewDetails } from './view-details/view-details';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ProductsComponent,ViewDetails],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('midterm-project');
}
