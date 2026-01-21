import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-product',
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.css']
})
export class EditProductComponent implements OnInit {
  product: any = {};
  productTab: any;
  id: any;
  productForm: FormGroup;
  constructor(private activatedRoute: ActivatedRoute, private router: Router) { }

  ngOnInit() {
    this.id = this.activatedRoute.snapshot.paramMap.get("id");
    this.productTab = JSON.parse(localStorage.getItem("products") || "[]")
    for (let i = 0; i < this.productTab.length; i++) {
      if (this.productTab[i].id == this.id) {
        this.product = this.productTab[i];
        break;
      }
    }
  }
  validate() {
    for (let i = 0; i < this.productTab.length; i++) {
      if(this.productTab[i].id==this.id){
        this.productTab[i]=this.product;
        break;
      }
      localStorage.setItem("products",JSON.stringify(this.productTab));
    }
    this.router.navigate(["admin"]);
  }
}
