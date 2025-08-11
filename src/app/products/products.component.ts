import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OnInit } from '@angular/core';
import { CategoryService } from '../Services/category.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  productUrl="";
  productName="";
  productPrice="";
  selectedCategory: string = "all";
products=[
  {"id":1, "productUrl":"/assets/images/jacket.jpg", "productName":"Jacket", "productPrice":"800",
    "category":"fashion"
  },
  {"id":2, "productUrl":"/assets/images/shoes.jpg", "productName":"Shoes", "productPrice":"1200",
    "category":"sports"
  },
  {"id":3, "productUrl":"/assets/images/apple.jpg", "productName":"Apple", "productPrice":"250",
    "category":"food"
  },
  {"id":4, "productUrl":"/assets/images/redmi.jpg", "productName":"Redmi", "productPrice":"25,000",
    "category":"mobiles"
  },
  { "id":5, "productUrl":"/assets/images/mi.jpg", "productName":"MI", "productPrice":"20,000",
    "category":"mobiles"
  },
  {"id":6, "productUrl":"/assets/images/samsung.jpg", "productName":"Samsung","productPrice":"29,000",
  "category":"mobiles"
  },
  {"id":7, "productUrl":"/assets/images/iphone.jpg", "productName":"Iphone", "productPrice":"39,000",
    "category":"mobiles"
  },
  {"id":8, "productUrl":"/assets/images/grapes.jpg", "productName":"grapes", "productPrice":"100",
    "category":"food"
  },
  {"id":9, "productUrl":"/assets/images/banana.jpg", "productName":"Banana", "productPrice":"50",
    "category":"food"
  },
  {"id":10, "productUrl":"/assets/images/jogger.jpg", "productName":"Jogger Pant", "productPrice":"600",
    "category":"fashion"
  },
  {"id":11, "productUrl":"/assets/images/shirt.jpg", "productName":"Shirt", "productPrice":"500",
    "category":"fashion"
  },
  {"id":12, "productUrl":"/assets/images/washing-machine.jpg", "productName":"Washing Machine", "productPrice":"12,500",
    "category":"appliances"
  },
  {"id":13, "productUrl":"/assets/images/mixer.jpg", "productName":"Mixer", "productPrice":"1,500",
    "category":"appliances"
  },
  {"id":14, "productUrl":"/assets/images/tv.jpg", "productName":"TV", "productPrice":"22,500",
    "category":"appliances"
  },
  {"id":15, "productUrl":"/assets/images/dawn.jpg", "productName":"Dawn", "productPrice":"120",
    "category":"grocery"
  },
  {"id":16, "productUrl":"/assets/images/dettol.jpg", "productName":"Dettol", "productPrice":"150",
    "category":"grocery"
  },
  {"id":17, "productUrl":"/assets/images/first-crop.jpg", "productName":"First Crop", "productPrice":"20",
    "category":"grocery"
  },
  {"id":18, "productUrl":"/assets/images/fortune-oil.jpg", "productName":"Fortune Oil", "productPrice":"145",
    "category":"grocery"
  },
  {"id":19, "productUrl":"/assets/images/kurkure.jpg", "productName":"Kurkure", "productPrice":"10",
    "category":"grocery"
  },
  {"id":20, "productUrl":"/assets/images/maggi.jpg", "productName":"Maggi", "productPrice":"10",
    "category":"grocery"
  },
  {"id":21, "productUrl":"/assets/images/mega-pack.jpg", "productName":"Mega Pack", "productPrice":"50",
    "category":"grocery"
  },
  {"id":22, "productUrl":"/assets/images/tata-salt.jpg", "productName":"Tata Salt", "productPrice":"20",
    "category":"grocery"
  },
  {"id":23, "productUrl":"/assets/images/hp-printers.jpg", "productName":"HP Printer", "productPrice":"8000",
    "category":"electronics"
  },
  {"id":23, "productUrl":"/assets/images/prestige-breakfast-set.jpg", "productName":"Prestige Breakfast Set", 
    "productPrice":"2800", "category":"electronics"
  },
  {"id":24, "productUrl":"/assets/images/sarter-panel.jpg", "productName":"Starter Panel", 
    "productPrice":"3300", "category":"electronics"
  },
  {"id":25, "productUrl":"/assets/images/sony-camera.jpg", "productName":"Sony Camera", 
    "productPrice":"34,000", "category":"electronics"
  },
  {"id":26, "productUrl":"/assets/images/foldable-mobile-stand.jpg", "productName":"Foldable Mobile Stand", 
    "productPrice":"450", "category":"smart gadgets"
  },
  {"id":27, "productUrl":"/assets/images/hive-view-pr.jpg", "productName":"Hive View PR", 
    "productPrice":"4499", "category":"smart gadgets"
  },
  {"id":28, "productUrl":"/assets/images/security-camera.jpg", "productName":"Security Camera", 
    "productPrice":"3999", "category":"smart gadgets"
  },
  {"id":29, "productUrl":"/assets/images/smart-plug.jpg", "productName":"Smart Plug", 
    "productPrice":"999", "category":"smart gadgets"
  },
  {"id":30, "productUrl":"/assets/images/wall-mirror-store.jpg", "productName":"Wall Mirror Store", 
    "productPrice":"1999", "category":"smart gadgets"
  },
  {"id":31, "productUrl":"/assets/images/bed.jpg", "productName":"Bed", 
    "productPrice":"7599", "category":"home"
  },
  {"id":32, "productUrl":"/assets/images/sofa-set.jpg", "productName":"Sofa Set", 
    "productPrice":"9000", "category":"home"
  },
  {"id":33, "productUrl":"/assets/images/study-table.jpg", "productName":"Study Table", 
    "productPrice":"3500", "category":"home"
  },
  {"id":34, "productUrl":"/assets/images/white-ceramic-vase.jpg", "productName":"White Ceramic Vase", 
    "productPrice":"2500", "category":"home"
  },
  {"id":35, "productUrl":"/assets/images/electric-board.jpg", "productName":"Electric Board", 
    "productPrice":"799", "category":"home"
  },
  {"id":36, "productUrl":"/assets/images/badminton-racket.jpg", "productName":"Badminton Racket", 
    "productPrice":"399", "category":"sports hub"
  },
  {"id":37, "productUrl":"/assets/images/ball.jpg", "productName":"Ball", 
    "productPrice":"700", "category":"sports hub"
  },
  {"id":38, "productUrl":"/assets/images/carrom-board.jpg", "productName":"Carrom Board", 
    "productPrice":"1000", "category":"sports hub"
  },
  {"id":39, "productUrl":"/assets/images/dsc-bat.jpg", "productName":"DSC Cricket Bat", 
    "productPrice":"1700", "category":"sports hub"
  },
  {"id":40, "productUrl":"/assets/images/football.jpg", "productName":"Football", 
    "productPrice":"1300", "category":"sports hub"
  },
]
  
filteredProducts=[...this.products];
constructor(private categoryService:CategoryService){}

ngOnInit(): void {
  this.categoryService.selectedCategory$.subscribe(category =>{
    this.selectedCategory = category;
    if (category=="all"){
      this.filteredProducts = [...this.products];
    }
    else{
      this.filteredProducts = this.products.filter(p =>p.category.toLowerCase()===category.toLowerCase());
      
    }
  })
}

resetFilter() {
  this.filteredProducts = [...this.products]; // Show all products
  this.categoryService.setCategory("all");    // Also reset service state
}

}
