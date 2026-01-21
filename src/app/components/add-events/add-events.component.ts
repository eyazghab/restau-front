import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-events',
  templateUrl: './add-events.component.html',
  styleUrls: ['./add-events.component.css']
})
export class AddEventsComponent implements OnInit {
  eventForm: FormGroup;
  event: any = {};
  constructor(private formBuilder: FormBuilder, private router: Router) { }

  ngOnInit() {
    
    this.eventForm = this.formBuilder.group({
      Name: [""],
      Time: [""],
      Availability: [""]
    });
  }
  addEvent() {
    let eventTab= JSON.parse(localStorage.getItem("events") || "[]");
    this.event.id=this.maxId(eventTab)+1;
    eventTab.push(this.event);
    localStorage.setItem("events",JSON.stringify(eventTab));
    console.log("here object", this.eventForm.value);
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
