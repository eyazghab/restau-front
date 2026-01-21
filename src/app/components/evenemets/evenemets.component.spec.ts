import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EvenemetsComponent } from './evenemets.component';

describe('EvenemetsComponent', () => {
  let component: EvenemetsComponent;
  let fixture: ComponentFixture<EvenemetsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EvenemetsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EvenemetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
