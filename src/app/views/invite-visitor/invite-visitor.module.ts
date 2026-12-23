import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { InviteVisitorComponent } from './invite-visitor.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { SharedModule } from 'src/app/shared/shared.module';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { WebcamModule } from 'ngx-webcam';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { BrowserModule } from '@angular/platform-browser';


const routes: Routes = [
  {
    path: '',
    component: InviteVisitorComponent
  },

]

@NgModule({
  declarations: [],
  imports: [
     BrowserModule,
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
export class InviteVisitorModule { }
