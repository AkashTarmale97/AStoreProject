import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../Services/category.service';
import { OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-sidenavigation',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './sidenavigation.component.html',
  styleUrl: './sidenavigation.component.css'
})
export class SidenavigationComponent implements OnInit{
isSidebarOpen = false;
categories:string[]=[];
// ["Grocery","Fashion","Appliances","Mobiles","Electronics","Smart Gadgets","Home","Food","Sports Hub"]
constructor(private categoryService:CategoryService, private http:HttpClient){}
ngOnInit(): void {
  this.http.get<any[]>('http://localhost:5001/productCategories').subscribe((data)=>{
    this.categories = data
      .filter(item => item.parent_category_id === null) // keep only null parent_category_id
      .map(item => item.category); // extract only category field
  })
}
  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  selectCategory(category:string){
    this.categoryService.setCategory(category);
    this.toggleSidebar();
  }
}
