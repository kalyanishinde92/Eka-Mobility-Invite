import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { first } from 'rxjs/operators';
import { DataService } from 'src/app/services/data.service';
import { UserService } from 'src/app/services/user.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
 loginForm!:FormGroup;
 filterlist=[];
 ToDate;
 todayDate;
 printerType;
  GetUsernameValue: any;
  Getempsrno: any;
  MasterCountList: any;
  branchCount: any;
  deptCount: any;
  desigCount: any;
  apprSettingCount: any;
  categoryCount: any;
  employeeCount: any;
  purposeCount: any;
  constructor(
    private fb: FormBuilder,
    private router :Router,
    public userService: UserService,
     public toastr: ToastrService,
     private dataservice : DataService,
     private datepipe:DatePipe
     ){}

  ngOnInit(){

 this.loginForm = this.fb.group({
  UserName: new FormControl('', Validators.compose([
     Validators.required
   ])),
   Password: new FormControl('', Validators.compose([

        Validators.required,
      ])),
    });
    // $(".toggle-password").click(function() {

    //   $(this).toggleClass("fa-eye fa-eye-slash");
    //   var input = $($(this).attr("toggle"));
    //   if (input.attr("type") == "password") {
    //     input.attr("type", "text");
    //   } else {
    //     input.attr("type", "password");
    //   }
    //   });
    $(document).ready(function () {
      $(".toggle-password").click(function () {
          $(this).toggleClass("fa-eye fa-eye-slash"); // Toggle eye icon
          
          var input = $($(this).attr("toggle"));
          if (input.attr("type") === "password") {
              input.attr("type", "text");
          } else {
              input.attr("type", "password");
          }
      });
  });
    this.getDetails()
    // this.getAllMasterCountList()

  }
  validation_messages = 
  {
    'UserName': [
      { type: 'required', message: 'Username is required.' },
      // { type: 'pattern', message: 'Your username must contain only numbers and letters.' },
      // { type: 'minlength', message: 'Username must be at least 5 characters long.' },
    ],
    'Password': [
      { type: 'required', message: 'Password is required.' },
    ],
  };


  // 
  getDetails(){
    this.dataservice.getRecordsNoFilter('SuperAdmin/GetSuperAdminDeatils').subscribe(res=>{
      console.log(res); 
      this.filterlist=res;
      let ToDate=this.filterlist[0].toDate;

      this.ToDate=this.datepipe.transform(ToDate,'yyyy-MM-dd');
      this.printerType=this.filterlist[0].printerType;
      var menuType=this.filterlist[0].menu;
     
      // sessionStorage.setItem('menu',menuType)
      console.log(this.ToDate);
      
    })
  }



  ForgotPass(){
    // this.router.navigate(['/change-password'])
    // const userName = 'JohnDoe'; // Replace with dynamic logic to fetch user name
    // this.router.navigate(['/change-password', this.loginForm.value.UserName]);
    this.router.navigate(['/forgot-password']);
  }


  getUserName(event){
       this.GetUsernameValue= event.target.value


      //  this.userService.GetMasterDataId(this.GetUsernameValue)


      //  this.dataservice.getRecordsNoFilter('Employee/GetUserNameWiseEMPSRNO?User_Name='+ this.GetUsernameValue).subscribe(res =>{
      //   if(res!="")
      //    this.Getempsrno =res[0].empsrno

      //    sessionStorage.setItem('Getempsrno',this.Getempsrno)

      //   //  this.getMasterStatusDetails(this.Getempsrno)
      //   // console.log(" this.GetUsernameValue",this.GetUsernameValue)
      //   // if(res==1){
      

         
      //   // }
    
      // // else{
      // //   this.toastr.error('Server Side Error');
      // // }
      // },
      // err=>{
      //   if(err.status==0){
      //     this.toastr.error('Server Side Error');
      //   }
      // }
      // )
  }

  // 
  loginUser() {
    debugger
    let today=new Date();
    this.todayDate=this.datepipe.transform(today,'yyyy-MM-dd')
    if(this.loginForm.invalid){
      this.toastr.error('Please filled all required field..!');
      // return false;
    }
    // else if(this.ToDate < this.todayDate){
    //   this.toastr.error('Validity Expire..!');
    // }
   
    else {
        this.dataservice.postRecord('Login/CheckUsercredentials?User_Name='+this.loginForm.value.UserName+'&Password='+this.loginForm.value.Password,{}).subscribe(res =>{
  
        if(res==1){
        //  this.userService.login('Login/JWTToken?Username='+this.loginForm.value.UserName+'&Password='+this.loginForm.value.Password,{});
        this.userService.login(this.loginForm.value.UserName,this.loginForm.value.Password)
         sessionStorage.setItem('printer',this.printerType)
        }
       else if(res==-1){
         this.toastr.error('UserName or Password Invalid..!');
       }
       else if(res==-2){
        this.toastr.error('Validity Expire..!');
      }
      else if(res==-3){
        this.toastr.error('Login Id is InValid..!');
      }
      else if(res==-4){
        this.toastr.error('Login Id is InValid..!');
      }
      else if(res==-6){
        this.toastr.error('Login failed: The company associated with your account is currently inactive.');
      }
      else if(res==-7){
        this.toastr.error('Your Subscription date is over.');
      }
      else if(res==-8){
        this.toastr.error(' "Login failed : This account is no longer active..!');
      }
      else{
        this.toastr.error('Server Side Error');
      }
      },
      err=>{
        if(err.status==0){
          this.toastr.error('Server Side Error');
        }
      }
      )
    }

  }



  // getAllMasterCountList() {
  //   debugger
  //         this.dataservice
  //                 .getRecordsNoFilter('DashBoardCount/AllMasterCount?UserID='+this.userId)
  //                 .pipe(first())
  //                 .subscribe(
  //                         (res) => {
  //                                 console.log('appoinment', res);
  //                                 this.MasterCountList = res
  //                             this.branchCount  = this.MasterCountList[0].branchCount
  //                             this.deptCount   = this.MasterCountList[0].deptCount
  //                             this.desigCount   = this.MasterCountList[0].desigCount
  //                             this.apprSettingCount= this.MasterCountList[0].apprSettingCount
                               
  //                             this.categoryCount= this.MasterCountList[0].categoryCount
  //                             this.employeeCount= this.MasterCountList[0].employeeCount
  //                             this.purposeCount= this.MasterCountList[0].purposeCount
                              

  //                             if (
  //                               this.branchCount > 0 &&
  //                               this.deptCount > 0 &&
  //                               this.desigCount > 0 &&
  //                               this.apprSettingCount > 0 &&
  //                               this.employeeCount > 0 &&
  //                               this.categoryCount > 0 &&
  //                               this.purposeCount > 0
  //                             ) {
  //                               const modalButton = document.querySelector('button[data-target="#exampleModal"]');
  //                               if (modalButton) {
  //                                 (modalButton as HTMLElement).click();
  //                               }
  //                             }

  //                           },
  
  //                              err => {
  //                                if (err.status == 0) {
  //                                  this.toastr.error('Server Side Error');
  //                                }
  //                               }

  //                 );
  // }




  
}
