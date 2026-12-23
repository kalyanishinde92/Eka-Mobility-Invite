import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './auth/auth.guard';
import { HeaderComponent } from './layout/header/header.component';


const routes: Routes = [

  
  {
    path: 'invite-visitor',
    loadChildren: () =>
      import('../app/views/invite-visitor/invite-visitor.module').then((m) => m.InviteVisitorModule),
  },

  {
    path: 'login',
    loadChildren: () =>
      import('../app/views/login/login.module').then((m) => m.LoginModule),
  },

  {
    path: 'pratik',
    loadChildren: () =>
      import('../app/views/invite-visitor1/invite-visitor1.module').then((m) => m.InviteVisitor1Module),
  },

  

 

      // {
      //   path: 'list',
      //   loadChildren: () =>
      //     import(
      //       '../app/views/create-appoinment/create-appoinment.module'
      //     ).then((m) => m.CreateAppoinmentModule),
      //   canActivate: [AuthGuard],
      //   data: {
      //     role: ['Admin','BranchAdmin','User','Security'],
      //   },
      // },

      
      

      
  
  // {
  //   path: 'super',
  //   component: HeaderComponent,
  //   children: [
  //     {
  //       path: 'super-admin',
  //       loadChildren: () =>
  //         import('../app/views/super-admin/super-admin.module').then(
  //           (m) => m.SuperAdminModule
  //         ),
  //     },
  //   ]
  // },
  // { path: '', redirectTo: 'invite-visitor', pathMatch: 'full' },
  // { path: 'invite-visitor', redirectTo: 'invite-visitor', pathMatch: 'full' },
  // { path: '', redirectTo: 'invite-visitor', pathMatch: 'full' },
  { path: '**', redirectTo: 'login', pathMatch: 'full' },
  // { path: '', redirectTo: 'invite-visitor', pathMatch: 'full' }
// 

];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
