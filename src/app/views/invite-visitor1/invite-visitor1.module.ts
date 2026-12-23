import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { SharedModule } from 'src/app/shared/shared.module';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { WebcamModule } from 'ngx-webcam';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';

import { InviteVisitor1Component } from './invite-visitor1.component';



const routes: Routes = [
  {
    path: '',
    component: InviteVisitor1Component
  },

]

@NgModule({
  declarations: [],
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

@NgModule({
  declarations: [],
  imports: [
    CommonModule
  ]
})
export class InviteVisitor1Module { }
