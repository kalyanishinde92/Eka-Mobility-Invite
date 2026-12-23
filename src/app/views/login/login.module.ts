import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { InviteVisitor1Module } from '../invite-visitor1/invite-visitor1.module';
import { InviteVisitorComponent } from '../invite-visitor/invite-visitor.component';

const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'invite-visitor',
    component: InviteVisitorComponent
  },
]



@NgModule({
  declarations: [
    LoginComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    ReactiveFormsModule,
    FormsModule
  ]
})
export class LoginModule { }
