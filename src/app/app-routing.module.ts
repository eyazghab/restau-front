import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddEventsComponent } from './components/add-events/add-events.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { AdminComponent } from './components/admin/admin.component';
import { EditProductComponent } from './components/edit-product/edit-product.component';
import { EditeventComponent } from './components/editevent/editevent.component';
import { EventinfoComponent } from './components/eventinfo/eventinfo.component';
import { HommeComponent } from './components/homme/homme.component';
import { LoginComponent } from './components/login/login.component';
import { ProductinfoComponent } from './components/productinfo/productinfo.component';
import { ProductsComponent } from './components/products/products.component';
import { SignupComponent } from './components/signup/signup.component';


const routes: Routes = [
  //https:localhos:4200/signin
 {path :"signin",component: LoginComponent},
 //https:localhos:4200/subscription
 {path :"subscription",component: SignupComponent},
 //https:localhos:4200/home
 {path :"",component: HommeComponent},
 //https:localhos:4200/products
 {path :"product",component: ProductsComponent},
 //https:localhos:4200/admin
 {path :"admin",component: AdminComponent},
 //https:localhos:4200/addProducts
 {path :"addproduct",component: AddProductComponent},
  //https:localhos:4200/addevent
  {path :"addevent",component: AddEventsComponent},
 //https:localhos:4200/products
 {path :"products",component: ProductsComponent},
  //https:localhos:4200/productsinfo
  {path :"productinfo/:id",component: ProductinfoComponent},
   //https:localhos:4200/eventinfo
  {path :"eventinfo/:id",component: EventinfoComponent},
  //https:localhos:4200/editproduct
  {path :"editproduct/:id",component: EditProductComponent},
  //https:localhos:4200/editevent
  {path :"editevent/:id",component: EditeventComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
