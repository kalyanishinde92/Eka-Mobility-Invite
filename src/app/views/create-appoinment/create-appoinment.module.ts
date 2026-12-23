import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListApointmentComponent } from './list-apointment/list-apointment.component';
import {NgxPaginationModule} from 'ngx-pagination';
import { SharedModule } from 'src/app/shared/shared.module';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { AppoinmentDetailsComponent } from './appoinment-details/appoinment-details.component';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { VisitorListComponent } from './visitor-list/visitor-list.component';
import { AppointmentPendingListComponent } from './appointment-pending-list/appointment-pending-list.component';
import { BulkAppointmentComponent } from './bulk-appointment/bulk-appointment.component';
import { WebcamModule } from 'ngx-webcam';

const routes:Routes=[
  {
    path:'',
    component:ListApointmentComponent
  },
  {
    path:'appoinment',
    component:AppoinmentDetailsComponent
  },
  {
    path:'internalMeeting',
    component:VisitorListComponent
  },
  {
    path:'appointment-pending',
    component:AppointmentPendingListComponent
  },
  {
    path:'appointment-bulk',
    component:BulkAppointmentComponent
  }
]

@NgModule({
  declarations: [
    ListApointmentComponent,
     AppoinmentDetailsComponent,
     VisitorListComponent, 
    //  AppointmentPendingListComponent, 
     BulkAppointmentComponent
    ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgxPaginationModule,
    RouterModule.forChild(routes),
    // RouterModule.forChild(routes, { useHash: true }),
    SharedModule,
    Ng2SearchPipeModule,
    WebcamModule,
    SharedModule,
    NgMultiSelectDropDownModule

  ]
})
export class CreateAppoinmentModule { }
