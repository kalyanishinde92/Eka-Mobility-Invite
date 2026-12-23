import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkAppointmentComponent } from './bulk-appointment.component';

describe('BulkAppointmentComponent', () => {
  let component: BulkAppointmentComponent;
  let fixture: ComponentFixture<BulkAppointmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BulkAppointmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkAppointmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
