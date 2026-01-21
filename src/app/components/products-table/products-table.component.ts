import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
@Component({
  selector: 'app-products-table',
  templateUrl: './products-table.component.html',
  styleUrls: ['./products-table.component.css']
})
export class ProductsTableComponent implements OnInit {
  products:any=[];
  constructor(private router:Router) { }

  ngOnInit() {
    this.products=JSON.parse(localStorage.getItem("products"));
  }
  deleteproduct(x:number){
    for (let i = 0; i < this.products.length; i++) {
     if(this.products[i].id==x){
      this.products.splice(i,1);
      break;
     }
    }
    localStorage.setItem("products",JSON.stringify(this.products));
  }

  goToDisplay(x:number){
    this.router.navigate([`productinfo/${x}`]);
  }
  goToEdit(x:number){
    this.router.navigate([`editproduct/${x}`]);
  }
  
}
