import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-evenemets',
  templateUrl: './evenemets.component.html',
  styleUrls: ['./evenemets.component.css']
})
export class EvenemetsComponent implements OnInit {
  events:any=[];
  constructor(private router:Router) { }

  ngOnInit() {
    this.events=JSON.parse(localStorage.getItem("events"));
  }
  deletevent(x:number){
    for (let i = 0; i < this.events.length; i++) {
     if(this.events[i].id==x){
      this.events.splice(i,1);
      break;
     }
    }
    localStorage.setItem("events",JSON.stringify(this.events));
  }

  goToDisplay(x:number){
    this.router.navigate([`eventinfo/${x}`]);
  }
  goToEdit(x:number){
    this.router.navigate([`editevent/${x}`]);
  }
  
}


