import { Component, Input, OnInit } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { data } from 'jquery';
import { ToastrService } from 'ngx-toastr';
import { filter, first } from 'rxjs/operators';
import { DataService } from 'src/app/services/data.service';
import { UserService } from 'src/app/services/user.service';

import { SharedService } from './SharedService';
import * as bootstrap from 'bootstrap';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  currentUser: any;
  unm: any;
  roleAs;
  personal = true;
  companyList = [];
  image: any;
  empName;
  inPremisesCount;
  visitorVisited;
  empno;
  notifyCount;
  preCount;
  notify_Count;
  vms: any;
  cms: boolean;
  user_Name: string;
  newFilterData: any[];
  visiCateStatus: string;
  isLinkActive: boolean = false;
  isDashboardActive: boolean = false;

  // isDashboardActive: boolean = true; // Default to true to show the dashboard image
  isInviteVisitorActive: boolean = false;
  isMeetingActive: boolean = false;
  isReportActive: boolean = false;
  isBlacklistActive: boolean = false;
  ispersonTrackingActive: boolean = false;
  SecurityDashboard: boolean = false;
  WalkinVisitor: boolean = false;
  PlannedVisitor: boolean = false;
  VisiInsights: boolean = false;
  UserDashboard: boolean = false;
  Masters: boolean = false;
  WalkingList: boolean = false;
  visitorHistoryActive: boolean = false;
  compName: any;
  NewbranchName: string;
  NewUser_NameName: string;
  ApprovalCategoryList: any;
  noApproval: any;
  unScheduledApproval: any;
  unScheduledReq: any;
  HubApprovelPendingCount: any;
  ref: any;
  SessionbranchID: string;
  PlannedCountList: any;
  WalkinCountList: any;


  MasterCountList: any;
  branchCount: any;
  deptCount: any;
  desigCount: any;
  apprSettingCount: any;
  categoryCount: any;
  employeeCount: any;
  purposeCount: any;

  UserData:any;
  constructor(
    private dataService: DataService,
    public userService: UserService,
    private actRoute: ActivatedRoute,
    private dataservice: DataService,
    private sanitizer: DomSanitizer,
    private toastr: ToastrService,
    private router:Router,

     private sharedService: SharedService
  ) {


    // this.hubData.onDataReceived((data) => {
    //   debugger;
    
    
      
    //   let parsedData: any = [];
    //   try {
    //     parsedData = JSON.parse(data);
    //   } catch (error) {
    //     console.error('Error parsing received data:', error);
    //     return;
    //   }
    
    
    //   if (Array.isArray(parsedData) && parsedData.length > 0) {
    
    //     const processedData = parsedData[0];
    //     console.log("processedData",processedData) 
     
    //     this.HubApprovelPendingCount = processedData?.ApprovelPendingCount[0].data || [];
    //        console.log("this.HubApprovelPendingCount",this.HubApprovelPendingCount) 
  
         
    //        this.notifyCount=this.HubApprovelPendingCount[0].count;
   
  
  
    
    
    //     this.ref.detectChanges();
    //   } else {
   
    //     console.error('Invalid data format received:', parsedData);
    //   }
    // });
    

    this.empno = sessionStorage.getItem('emp');
    this.SessionbranchID= sessionStorage.getItem('SessionbranchID')
    this.NewbranchName = sessionStorage.getItem('NewbranchName');
      console.log(" this.NewbranchName", this.NewbranchName);

    this.NewUser_NameName = sessionStorage.getItem('NewUser_NameName');
     console.log(" this.NewUser_NameName", this.NewUser_NameName);

    this.visiCateStatus = (sessionStorage.getItem('visiCateStatus') || '').trim();
    console.log("header this.visiCateStatus", this.visiCateStatus);

    this.user_Name = sessionStorage.getItem('user_Name');
    console.log(" this.user_Name", this.user_Name);

  }

  ngOnInit(): void {
    this.empno = sessionStorage.getItem('emp');
    this.SessionbranchID= sessionStorage.getItem('SessionbranchID')
    let menu = sessionStorage.getItem('menu');
    let menus = menu.split(",");
    if(menus.includes('vms')){
      this.vms=true;
    }
    else{
      this.vms=false;
    }
    // if(menus.includes('gate')){
    //   this.logreg=true;
    // }
    // else{
    //   this.logreg=false;
    // }
    if(menus.includes('cms')){
      this.cms=true;
    }
    else{
      this.cms=false;
    }


  //  // Set isDashboardActive to true dynamically based on the route
  //  this.router.events
  //  .pipe(filter(event => event instanceof NavigationEnd))
  //  .subscribe((event: NavigationEnd) => {
  //    this.isDashboardActive = event.url === '/auth/home' ? true : false;
  //  });

 // On initial load, check if the current route matches
 this.isDashboardActive = this.router.url === '/auth/home' ? true : false;


//  this.Masters = this.router.url.startsWith('/auth/masters');


    // this.empno = sessionStorage.getItem('emp');
    // this.NewbranchName = sessionStorage.getItem('NewbranchName');

    // this.NewUser_NameName = sessionStorage.getItem('NewUser_NameName');
    
    // this.visiCateStatus=sessionStorage.getItem('visiCateStatus');
    // this.user_Name = sessionStorage.getItem('user_Name');

    this.getVisitorCategoryList()
    this.getWalkinVisitorCount()
    this.getVisitor()
    // this.getAllMasterCountList()
   
    // this.getPremisesCount();
    this.currentUser = this.userService.currentUserValue;
    this.unm = this.currentUser.username;
    this.roleAs = sessionStorage.getItem('userRoles');
    let nm=sessionStorage.getItem('empName');
    // let emp=nm.split(" ")
    this.empName =nm;
    console.log(this.roleAs)
     console.log(this.empName)
    this.getCompanyList();
    this.getNotifyCount();
    console.log(this.roleAs);
    const $button = document.querySelector('#sidebar-toggle');
    const $wrapper = document.querySelector('#wrapper');
    if ($button !== null)
      $button.addEventListener('click', (e) => {
        e.preventDefault();
        if ($wrapper !== null) $wrapper.classList.toggle('toggled');
      });
    $('#myDropdown').on('show.bs.dropdown', function () {
      // do something…
    });


// condition wise icon change
// this.router.events.subscribe((event: any) => {
//   if (event.url === '/auth/masters/add-master') {
//     this.isLinkActive = true;
//   } else {
//     this.isLinkActive = false;
//   }
// });

this.router.events.subscribe((event: any) => {
  if (event.url === '/auth/home') {
    this.isDashboardActive = true;
  } else {
    this.isDashboardActive = false;
  }
});

this.router.events.subscribe((event: any) => {
  if (event.url === '/auth/list') {
    this.isInviteVisitorActive = true;
  } else {
    this.isInviteVisitorActive = false;
  }
});

this.router.events.subscribe((event: any) => {
  if (event.url === '/auth/meeting') {
    this.isMeetingActive = true;
  } else {
    this.isMeetingActive = false;
  }
});


this.router.events.subscribe((event: any) => {
  this.isReportActive = this.router.url === '/auth/reports';
  this.isBlacklistActive = this.router.url === '/auth/setting/black-visitor';
  this.ispersonTrackingActive= this.router.url === '/auth/person-tracking';
  this.SecurityDashboard = this.router.url === '/auth/security/security-dashboard';
  this.WalkinVisitor = this.router.url === '/auth/list/appoinment';
  this.PlannedVisitor = this.router.url === '/auth/security/search-visitor';
  this.VisiInsights = this.router.url === '/auth/security/out-pass';
  this.UserDashboard = this.router.url === '/auth/personal-timeline';
  this.Masters = this.router.url === '/auth/masters/mainMaster';
  this.WalkingList = this.router.url === '/auth/security/print-pass';

  this.visitorHistoryActive = this.router.url === '/auth/visitor-history'


  // this.Masters = this.router.url.startsWith('/auth/masters');
  

  //  Subscribe to visiCateStatus changes
  //  this.sharedService.visiCateStatus$.subscribe((status) => {
  //   this.visiCateStatus = status;
  //   console.log('Updated visiCateStatus:', this.visiCateStatus);
  // });

  this.sharedService.visiCateStatus$.subscribe((status) => {
    if (status === 'P') { // Only update when visiCateStatus is 'P'
      this.visiCateStatus = status;
      console.log('Updated visiCateStatus:', this.visiCateStatus);
    }
  });
  
});

// condition wise icon change
  }
  logout() {
    this.userService.doLogout();
  }
  loadPAge() {
    this.dataService.load();
  }
  getCompanyList() {
    debugger
    this.dataservice
      // .getRecordsNoFilter('Company/GetCompanyDeatils')
      .getRecordsNoFilter('Employee/GetCompanyDetails?UserID='+ this.empno)
     
      .pipe(first())
      .subscribe(
        (res) => {
          // console.log(res);
         
          this.companyList = res;
          this.user_Name
          this.newFilterData= this.companyList.filter(data=>data.user_Name == this.user_Name)
       
          const img = this.newFilterData[0]?.companyLogo;
          this.compName = this.newFilterData[0]?.compName;
          sessionStorage.setItem('compName',this.compName)
          console.log("logo img",img)
          this.image = this.sanitizer.bypassSecurityTrustResourceUrl(
            img
          );
          console.log("logo",this.image)
          // this.companyList.filter(item => {
          //         if (item.compID) {
          //                 let imgsrc = item.companyLogo
          //                 item['imgComp'] = this.sanitizer.bypassSecurityTrustResourceUrl(`data:image/jpg;base64,` + imgsrc);
          //                 return true;
          //         }
          // })
        },
        (err) => {
          // console.log(err.error.error);
          if (err.status == 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );
  }
  // getPremisesCount(){
  //   this.preCount = setInterval(() => {
  //     this.dataservice.getRecordsNoFilter('Appointment/GetVisitorCountForSecurity?Empid='+this.empno).pipe(first()).subscribe(res => {
  //       console.log("count",res)
  //       this.inPremisesCount=res[0].inPremises;
  //       this.visitorVisited=res[0].visited;
  //     });
  //   }, 5000);
  // }
  gotoInpremises(){
    this.router.navigate(['auth/security/visitor-in-premises'])
  }
  gotoInpremises1(){
    this.toastr.error('No data is available');
    this.router.navigate(['auth/un-visitor'])
    
  }
  gotoVisiDetails(){
    this.router.navigate(['auth/security/tovisited-details'])
  }
  gotoVisiDetails1(){
    this.toastr.error('No data is available');
    this.router.navigate(['auth/un-visitor'])
  }
  gotoApproval(){
    if(this.notifyCount>0){
      this.router.navigate(['auth/list/appointment-pending'])
    }
    else{
      this.toastr.error('There is no list available')
    }

  }
  getNotifyCount(){
    this.notify_Count = setInterval(() => {
    this.dataservice.getRecordsNoFilter('Appointment/GetaApprovelPenddingCountByEmpID?Empid='+this.empno).pipe(first()).subscribe(res => {
      console.log("count",res)
      this.notifyCount=res[0].data[0].count;
     
    });
  }, 2000);
}
ngOnDestroy(){
 
    clearInterval(this.preCount);
    clearInterval(this.notify_Count);
 
}


getVisitorCategoryList() {
  this.dataservice.getRecordsNoFilter('ApprovalSetting/GetApprovalSettingDetails?UserID='+this.empno).subscribe(res => {
          console.log("appoinment", res);
          this.ApprovalCategoryList = res

         this.noApproval =this.ApprovalCategoryList[0].noApproval
         this.unScheduledApproval =this.ApprovalCategoryList[0].unScheduledApproval
         this.unScheduledReq =this.ApprovalCategoryList[0].unScheduledReq
         
          // this.ApprovalCategoryList=res.length
          // this.totalRecords=this.VisitorCategoryList.length;
  }, err => {
          // console.log(err.error.error);
          if (err.status == 0) {
                  this.toastr.error('Server Side Error');
          }
  })
}


getVisitor(){
  
  this.dataservice.getRecordsNoFilter('Appointment/GetPlannedVisitorCount?Empid='+this.empno+'&BranchID='+this.SessionbranchID).pipe(first()).subscribe(res =>{
    console.log("PlannedCountListt",res);
    // this.visitorList=res.reverse();
     this.PlannedCountList=res[0].plannedVisitorCount
     console.log("PlannedCountList",this.PlannedCountList)
    // this.totalRecords=this.visitorList?.length;
    },
    err=>{
     // console.log(err.error.error);
     if(err.status==0){
       this.toastr.error('Server Side Error');
     }
   })

}

getWalkinVisitorCount(){
  
  this.dataservice.getRecordsNoFilter('Appointment/GetWaitingListCount?Empid='+this.empno+'&BranchID='+this.SessionbranchID).pipe(first()).subscribe(res =>{
    console.log("PlannedCountListt",res);
    // this.visitorList=res.reverse();
     this.WalkinCountList=res[0].waitingListCount
     console.log("WalkinCountList",this.WalkinCountList)
    // this.totalRecords=this.visitorList?.length;
    },
    err=>{
     // console.log(err.error.error);
     if(err.status==0){
       this.toastr.error('Server Side Error');
     }
   })

}



 
getAllMasterCountList() {
  debugger
        this.dataservice
                .getRecordsNoFilter('DashBoardCount/AllMasterCount?UserID='+ this.empno)
                .pipe(first())
                .subscribe(
                        (res) => {
                                console.log('appoinment', res);
                                this.MasterCountList = res
                            this.branchCount  = this.MasterCountList[0].branchCount
                            this.deptCount   = this.MasterCountList[0].deptCount
                            this.desigCount   = this.MasterCountList[0].desigCount
                            this.apprSettingCount= this.MasterCountList[0].apprSettingCount
                             
                            this.categoryCount= this.MasterCountList[0].categoryCount
                            this.employeeCount= this.MasterCountList[0].employeeCount
                            this.purposeCount= this.MasterCountList[0].purposeCount
                            

                            if (
                              this.branchCount < 0 &&
                              this.deptCount < 0 &&
                              this.desigCount < 0 &&
                              this.apprSettingCount < 0 &&
                              this.employeeCount < 0 &&
                              this.categoryCount < 0 &&
                              this.purposeCount < 0
                            ) {
                              const modalButton = document.querySelector('button[data-target="#exampleModal"]');
                              if (modalButton) {
                                (modalButton as HTMLElement).click();
                              }

                              alert("called failer")
                            }

                          },

                             err => {
                               if (err.status == 0) {
                                 this.toastr.error('Server Side Error');
                               }
                              }

                );
}


navigateToMaster() {
  // Navigate away and then back to force reload
  // this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate(['/auth/masters/mainMaster']);
  // });
}

closeModal() {
  const modalEl = document.getElementById('myModal');
  if (modalEl) {
    const modalInstance = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
    modalInstance.hide();
  }
}

// SendInvite()
// {
//   let data={
//        UserID: this.empno,
//     VisitorMail : this.UserData
//   }
//    this.dataService.createRecord("Login/CallOtherApiAsync_for_Invite",data).subscribe(res=>{
//       console.log("res",res) 
//       this.UserData=""
//    })
// }

sendInvite(form: any): void {
  if (form.invalid) {
    this.toastr.error('Please enter a valid email address.', 'Invalid Email');
    return;
  }

  let data = {
    UserID: this.empno,
    VisitorMail: this.UserData,
    BranchID: this.SessionbranchID
  };

  this.dataService.createRecord("Login/CallOtherApiAsync_for_Invite", data).subscribe(res => {
    console.log("res", res);

    if(res==1){
      this.toastr.success("Invite has been send Successfully..!")
    }
    this.UserData = "";
  }, error => {
    this.toastr.error('Failed to send invite. Please try again.', 'Error');
  });
}

isFieldInvalid(field: any): boolean {
  return field && field.invalid && (field.dirty || field.touched);
}

hasError(field: any, error: string): boolean {
  return field && field.errors && field.errors[error];
}


}
