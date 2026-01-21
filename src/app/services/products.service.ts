import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

  productURL: string="http://localhost:8081/api/products";
  constructor( private http:HttpClient) { }
  addProduct(objet){
   return this.http.post(this.productURL,objet);
  }
  getAllproducts(){
    return this.http.get(this.productURL);
  }
  getproductsById(id){
    return this.http.get(`${this.productURL}/${id}`);
  }
  
  deletproductsById(id){
    return this.http.delete(`${this.productURL}/${id}`);
  }
  //
   editproducts(objet){
//deja el objet fih id 
    return this.http.put(this.productURL,objet);
   }
}

