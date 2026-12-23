import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LayoutModule } from './layout/layout.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {NgxPaginationModule} from 'ngx-pagination';
import { DatePipe } from '@angular/common';
import { UserService } from './services/user.service';
import { AuthGuard } from './auth/auth.guard';
import { AuthInterceptor } from './auth/auth.interceptor';
import { ReactiveFormsModule } from '@angular/forms';

import { NgxSpinnerModule } from 'ngx-spinner';
import { InviteVisitorComponent } from './views/invite-visitor/invite-visitor.component';
import { InviteVisitor1Component } from './views/invite-visitor1/invite-visitor1.component';
import { WebcamModule } from 'ngx-webcam';



@NgModule({
  declarations: [
    AppComponent,

    InviteVisitorComponent,
    InviteVisitor1Component,
    


    
 
    ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LayoutModule,
    HttpClientModule,
    ToastrModule.forRoot( 
      { timeOut: 4000,
      positionClass: 'toast-top-right',
      preventDuplicates: true}),
    BrowserAnimationsModule,
    // BrowserAnimationsModule,
    NgxSpinnerModule,
     WebcamModule,
    NgxPaginationModule,
    ReactiveFormsModule,
    
  
 
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers:[DatePipe,UserService,AuthGuard,
    {
      provide : HTTP_INTERCEPTORS,
      useClass : AuthInterceptor,
      multi : true
    }],

  bootstrap: [AppComponent]
})
export class AppModule { }
