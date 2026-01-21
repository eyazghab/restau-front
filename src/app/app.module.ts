import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { TeamComponent } from './components/team/team.component';
import { ProductsComponent } from './components/products/products.component';
import { PortfolioComponent } from './components/portfolio/portfolio.component';
import { TestimonialComponent } from './components/testimonial/testimonial.component';
import { EventsComponent } from './components/events/events.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HommeComponent } from './components/homme/homme.component';
import { AdminComponent } from './components/admin/admin.component';
import { ProductsTableComponent } from './components/products-table/products-table.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { HttpClientModule } from '@angular/common/http';
import { ProductinfoComponent } from './components/productinfo/productinfo.component';
import { EditProductComponent } from './components/edit-product/edit-product.component';
import { EvenemetsComponent } from './components/evenemets/evenemets.component';
import { AddEventsComponent } from './components/add-events/add-events.component';
import { EventinfoComponent } from './components/eventinfo/eventinfo.component';
import { EditeventComponent } from './components/editevent/editevent.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    HommeComponent,
    FooterComponent,
    LoginComponent,
    SignupComponent,
    TeamComponent,
    ProductsComponent,
    PortfolioComponent,
    TestimonialComponent,
    EventsComponent,
    CarouselComponent,
    AdminComponent,
    ProductsTableComponent,
    AddProductComponent,
    ProductinfoComponent,
    EditProductComponent,
    EvenemetsComponent,
    AddEventsComponent,
    EventinfoComponent,
    EditeventComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
