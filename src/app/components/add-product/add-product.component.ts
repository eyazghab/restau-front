import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {

  productForm: FormGroup;
  product: any = {};
  constructor(private formBuilder: FormBuilder, private router: Router) { }

  ngOnInit() {

    this.productForm = this.formBuilder.group({
      Family: ["", [Validators.required, Validators.minLength(3)]],
      Taste: ["", [Validators.required]],
      Price: ["", [Validators.required, Validators.minLength(6), Validators.maxLength(12)]]
    });
  }
  addProducts() {
    let productTab= JSON.parse(localStorage.getItem("products") || "[]");
    this.product.id=this.maxId(productTab)+1;
    productTab.push(this.product);
    localStorage.setItem("products",JSON.stringify(productTab));
    console.log("here object", this.productForm.value);
    this.router.navigate(["admin"]);
  }
  maxId(T: any) {
    let max;
    if (T.length == 0) {
      max = 0;
    } else {
      max = T[0].id;
      for (let i = 1; i < T.length; i++) {
        if (T[i].id > max) {
          max = T[i].id;
        }
      }
    }
    return max;
  }

}
