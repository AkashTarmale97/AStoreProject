import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../Services/category.service';

@Component({
  selector: 'app-sidenavigation',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './sidenavigation.component.html',
  styleUrl: './sidenavigation.component.css'
})
export class SidenavigationComponent {
isSidebarOpen = false;
categories:string[]=["Grocery","Fashion","Appliances","Mobiles","Electronics","Smart Gadgets","Home","Food","Sports Hub"];

constructor(private categoryService:CategoryService){}

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  selectCategory(category:string){
    this.categoryService.setCategory(category);
    this.toggleSidebar();
  }
}
