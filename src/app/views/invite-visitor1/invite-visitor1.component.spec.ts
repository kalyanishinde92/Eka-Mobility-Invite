import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InviteVisitor1Component } from './invite-visitor1.component';

describe('InviteVisitor1Component', () => {
  let component: InviteVisitor1Component;
  let fixture: ComponentFixture<InviteVisitor1Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InviteVisitor1Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InviteVisitor1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
