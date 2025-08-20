import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { CategoryService } from '../../Services/category.service';
import { HttpClient } from '@angular/common/http';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule,MatIconModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  productUrl = "";
  productName = "";
  productPrice = "";
  rating=0;
  selectedCategory: string = "all";
  products: any[] = [];
  filteredProducts: any[] = [];

  constructor(private http: HttpClient, private categoryService: CategoryService) {}

  ngOnInit(): void {
    // Load products from db.json
    this.http.get<any[]>("http://localhost:5001/products").subscribe(data => {
      this.products = data;
      this.filteredProducts = [...this.products];
    });

    // Listen for category selection changes
    this.categoryService.selectedCategory$.subscribe(category => {
      this.selectedCategory = category;
      if (category === "all") {
        this.filteredProducts = [...this.products];
      } else {
        this.filteredProducts = this.products.filter(
          p => p.category?.toLowerCase() === category.toLowerCase()
        );
      }
    });
  }

  resetFilter() {
    this.filteredProducts = [...this.products]; // Show all products
    this.categoryService.setCategory("all");    // Also reset service state
  }
}