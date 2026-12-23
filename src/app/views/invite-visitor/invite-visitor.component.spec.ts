import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InviteVisitorComponent } from './invite-visitor.component';

describe('InviteVisitorComponent', () => {
  let component: InviteVisitorComponent;
  let fixture: ComponentFixture<InviteVisitorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InviteVisitorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InviteVisitorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
