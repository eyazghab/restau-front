import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editevent',
  templateUrl: './editevent.component.html',
  styleUrls: ['./editevent.component.css']
})
export class EditeventComponent implements OnInit {

  event: any = {};
  eventTab: any;
  id: any;
  eventForm: FormGroup;
  constructor(private activatedRoute: ActivatedRoute, private router: Router) { }

  ngOnInit() {
    this.id = this.activatedRoute.snapshot.paramMap.get("id");
    this.eventTab = JSON.parse(localStorage.getItem("events") || "[]")
    for (let i = 0; i < this.eventTab.length; i++) {
      if (this.eventTab[i].id == this.id) {
        this.event = this.eventTab[i];
        break;
      }
    }
  }
  validate() {
    for (let i = 0; i < this.eventTab.length; i++) {
      if(this.eventTab[i].id==this.id){
        this.eventTab[i]=this.event;
        break;
      }
      localStorage.setItem("events",JSON.stringify(this.eventTab));
    }
    this.router.navigate(["admin"]);
  }
}
