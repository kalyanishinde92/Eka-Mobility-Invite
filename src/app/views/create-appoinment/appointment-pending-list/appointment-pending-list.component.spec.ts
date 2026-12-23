import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentPendingListComponent } from './appointment-pending-list.component';

describe('AppointmentPendingListComponent', () => {
  let component: AppointmentPendingListComponent;
  let fixture: ComponentFixture<AppointmentPendingListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AppointmentPendingListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AppointmentPendingListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
