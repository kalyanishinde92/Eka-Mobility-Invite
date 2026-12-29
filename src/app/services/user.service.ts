import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { catchError, first } from 'rxjs/operators';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { ToastrService } from 'ngx-toastr';
import { DataService } from './data.service';

import { NgxSpinnerService } from 'ngx-spinner';
import { error } from 'jquery';


declare var $: any; // Import jQuery


@Injectable()
export class UserService {
  baseUrl = environment.HostUrl;
  headers = new HttpHeaders().set('Content-Type', 'application/json');
  // currentUser ;
  roleAs: string;
  unm;
  // tslint:disable-next-line:ban-types
  // tslint:disable-next-line:variable-name
  user_Roles: any;
  vms: boolean;
  cms: boolean;
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;
  getMasterList: any;
  branchStatus: any;
  departmentStatus: any;
  designationStatus: any;
  empTypeStatus: any;
  visiCateStatus: any;
  gateStatus: any;
  selectedData: any;
  datarole: any;
  empNo: any;
  empName: any;
  menuType: any;
  passStatus: any;
  loginStatus: any;
  NewbranchName: any;
  user_Name: any;
  emp_Name: any;
  ApprovalSettStatus: any;
  tenant: any;
  employeeStatus: any;
  userId: string;
  SessionbranchID: any;
  branchNo: any;
  gateNo: any;
  Getempsrno: string;
  masterStatus: any;



  // Getempsrno: any;
  MasterCountList: any;
  branchCount: any;
  deptCount: any;
  desigCount: any;
  apprSettingCount: any;
  categoryCount: any;
  employeeCount: any;
  purposeCount: any;
  userIDNew: string;
  isSubmited: string = '';
  visitorEmail: string;
  inviteBranchID: any;
  inviteBranchName: string;
  respUserId: any










  showPopup() {
    // Create modal container
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = `
      <div class="modal fade" id="dynamicModal" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
          <div class="modal-content">
            <div class="d-flex justify-content-end mr-2">
              <img src="assets/img/fi-sr-cross-circle.png" alt="" 
                class="close" data-dismiss="modal" aria-label="Close"
                style="height: 24px; padding: 0px 5px; padding-top: 4px; cursor: pointer;">
            </div>
            <div class="modal-header justify-content-center position-relative" style="border: none; padding: 0;">
              <h5 class="modal-title" id="exampleModalLabel" style="color: black;">Reminder!</h5>
            </div>
            <div class="modal-body text-center mb-3">
              <p>The basic onboarding process is still pending with the Admin team and is mandatory, so you cannot proceed until it is completed. !!!</p>
              <button style="cursor: pointer; background-color: #0035c8; padding: 7px 20px; color: #fff; border: none;" 
                data-dismiss="modal">OK</button>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modalDiv);

    // Show the modal
    ($('#dynamicModal') as any).modal('show');

    // Cleanup modal after closing
    $('#dynamicModal').on('hidden.bs.modal', function () {
      $('#dynamicModal').remove();
    });
  }

  constructor(
    private http: HttpClient,
    public router: Router,
    public toastr: ToastrService,
    private dataservice: DataService,

    private spinner: NgxSpinnerService,
  ) {
    this.userId = sessionStorage.getItem('emp');

    // userIDNew
    // this.userIDNew = sessionStorage.getItem('userIDNew');
    //  userIDNew 
    // this.Getempsrno = sessionStorage.getItem('Getempsrno');
    // this.Getempsrno = sessionStorage.getItem('Getempsrno');
    // if(this.Getempsrno){
    //   this.getMasterStatusDetails(this.Getempsrno)
    // }

    // Getempsrno
    this.currentUserSubject = new BehaviorSubject<any>(JSON.parse(sessionStorage.getItem('currentUser')));
    this.currentUser = this.currentUserSubject.asObservable();

  }


  // Sign-up
  signUp(url: string, data: any): Observable<any> {
    // let api = `this.baseUrl+url`;
    return this.http.post(this.baseUrl + url, data)
      .pipe(
        catchError(this.handleError)
      );
  }


  storeUserId(userId) {
    debugger
    this.userIDNew = userId
  }

  // Sign-in
  // tslint:disable-next-line:typedef
  // login(url: string, data: any) {
  //   debugger
  //   return this.http.post<any>(this.baseUrl + url, data)
  //     .subscribe((res: any) => {
  //already commenteed
  //       // if(this.userIDNew){
  //       //   this.router.navigate(['auth/list/appoinment'])
  //       // }
  //       // else{
  //       //   this.router.navigate(['/auth/home']);
  //       // }
  //already commented end

  //       this.unm = res[0].username;
  //       sessionStorage.setItem('unm', this.unm );
  //       console.log(this.unm);
  //       sessionStorage.setItem('currentUser', JSON.stringify(res[0]));
  //       console.log("pratik current user",JSON.stringify(res[0]))
  //       this.currentUserSubject.next(res[0]);
  //     //    if(this.userIDNew){


  //     //     this.router.navigate(['invite-visitor']) 
  //     //     //  this.router.navigate(['pratik'])
  //     //     this.toastr.success('Welcome');

  //     //     // this.router.navigate(['auth/list/appoinment'])

  //     // }
  //       this.getAllRoles();
  //     });
  // }
  login(username: string, password: string) {
    // debugger
    const body = {
      Username: username,
      Password: password
    };
    return this.http.post<any>(this.baseUrl + 'Login/JWTToken', body).subscribe((res: any) => {
      this.unm = res[0].username;
      sessionStorage.setItem('unm', this.unm)
      sessionStorage.setItem('currentUser', JSON.stringify(res[0]));
      this.currentUserSubject.next(res[0]);
      this.getAllRoles();
    },
      (error) => {
        this.toastr.error('Login Failed')
      })
  }
  // tslint:disable-next-line:typedef
  public get currentUserValue() {
    return this.currentUserSubject.value;
  }

  // tslint:disable-next-line:typedef
  getToken() {
    return sessionStorage.getItem('currentUser');

  }

  get isLoggedIn(): boolean {
    const authToken = sessionStorage.getItem('currentUser');
    const role = sessionStorage.getItem('userRoles');
    return (authToken !== null || role !== null) ? true : false;
  }

  // tslint:disable-next-line:typedef
  doLogout() {
    const removeToken = sessionStorage.removeItem('currentUser');
    const removeRole = sessionStorage.removeItem('userRoles');
    sessionStorage.clear();
    if (removeToken == null && removeRole == null) {
      this.router.navigate(['login']);
    }
    // logout Api
    // this.unm
    this.dataservice.createRecord('Login/LogOutForWeb?User_Name=' + this.unm, {}).subscribe(res => {
      console.log("logout res", res)
      // logout Api
    })
  }



  // Error
  // tslint:disable-next-line:typedef
  handleError(error: HttpErrorResponse) {
    let msg = '';
    if (error.error instanceof ErrorEvent) {
      // client-side error
      msg = error.error.message;
    } else {
      // server-side error
      msg = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(msg);
  }
  // tslint:disable-next-line:typedef
  getAllRoles() {
    debugger

    // let menu = sessionStorage.getItem('menu');
    // let menus = menu.split(",");


    // tslint:disable-next-line:prefer-const
    let reqHeader = new HttpHeaders({ 'No-Auth': 'True' });
    // return this.http.get(this.baseUrl + 'Login/GetRoleList?User_Name=' + this.unm, { headers: reqHeader }).pipe(first()).subscribe(res => {
    return this.http.get(this.baseUrl + 'Login/GetRoleListForWeb?User_Name=' + this.unm, { headers: reqHeader }).pipe(first()).subscribe(res => {
      this.user_Roles = res;
      console.log('role', this.user_Roles);
      //  const selectedData = this.user_Roles.filter(item => item.user_Name === this.unm);
      this.selectedData = this.user_Roles.filter(item => item.user_Name === this.unm);
      this.datarole = this.selectedData[0].role_Name;
      this.empNo = this.selectedData[0].empsrno;

      // this.getAllMasterCountList()
      // 



      // 
      this.empName = this.selectedData[0].emp_Name;

      this.NewbranchName = this.selectedData[0].branchName
      sessionStorage.setItem('NewbranchName', this.NewbranchName)

      this.user_Name = this.selectedData[0].user_Name
      sessionStorage.setItem('NewUser_NameName', this.user_Name)

      this.emp_Name = this.selectedData[0].emp_Name
      sessionStorage.setItem('New_emp_Name', this.emp_Name)


      this.tenant = this.selectedData[0].tenant
      sessionStorage.setItem('tenant', this.tenant)

      this.branchNo = this.selectedData[0].branchNo
      sessionStorage.setItem('branchNo', this.branchNo)


      this.gateNo = this.selectedData[0].gateNo
      sessionStorage.setItem('gateNo', this.gateNo)




      this.SessionbranchID = this.selectedData[0].branchID;
      sessionStorage.setItem('SessionbranchID', this.SessionbranchID)


      this.menuType = this.selectedData[0].menu;
      sessionStorage.setItem('menu', this.menuType)

      this.passStatus = this.selectedData[0].passStatus;
      sessionStorage.setItem('passStatus', this.passStatus)
      //   if (this.datarole == 'SuperAdmin'){
      //   this.getActivate();
      //  // this.router.navigate(['/super-admin']);
      //  this.router.navigate(['auth/masters/company-master-list'])
      //  this.toastr.success(this.unm, 'Welcome');
      // }

      // if (this.datarole != 'SuperAdmin'){

      this.masterStatus = this.selectedData[0].masterStatus;
      this.getMasterList = this.masterStatus
      console.log("thisgffgfgfgfg getMasterList", this.getMasterList)

      // old code
      if (this.masterStatus.length > 0) {
        this.branchStatus = this.getMasterList[0].branchStatus
        console.log("thisss branchStatus", this.branchStatus)
        this.departmentStatus = this.getMasterList[0].departmentStatus
        this.designationStatus = this.getMasterList[0].designationStatus
        this.gateStatus = this.getMasterList[0].gateStatus
        this.empTypeStatus = this.getMasterList[0].empTypeStatus
        this.employeeStatus = this.getMasterList[0].employeeStatus
        this.visiCateStatus = this.getMasterList[0].purposeStatus
        this.loginStatus = this.getMasterList[0].loginStatus
        this.ApprovalSettStatus = this.getMasterList[0].ApprovalSettStatus
      }



      //  new 



      //  getting MasterList

      //  this.branchStatus=this.getMasterList[0].branchStatus
      //  this.departmentStatus=this.getMasterList[0].departmentStatus
      //  this.designationStatus=this.getMasterList[0].designationStatus
      //  this.gateStatus=this.getMasterList[0].gateStatus
      //  this.empTypeStatus=this.getMasterList[0].empTypeStatus
      //  this.visiCateStatus=this.getMasterList[0].visiCateStatus
      // getting MasterList


      if (this.datarole === 'Admin' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {
          console.log("this passStatus", this.passStatus)

          if ((this.branchStatus == undefined || this.branchStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/company-master-list']);
            console.log("branchStatus", this.branchStatus)
          }
          // else if((this.branchStatus!=undefined || this.branchStatus!='')  && (this.visiCateStatus==undefined || this.visiCateStatus=="")){
          //   this.router.navigate(['auth/masters/branch-master-list']);
          //   console.log("branchStatus",this.branchStatus) 
          // }
          else if ((this.departmentStatus == undefined || this.departmentStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/department']);
            console.log("departmentStatus", this.departmentStatus)
          }
          else if ((this.designationStatus == undefined || this.designationStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/designation']);
            console.log("designationStatus", this.designationStatus)
          }
          else if ((this.gateStatus == undefined || this.gateStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/gate-master']);
            console.log("gateStatus", this.gateStatus)
          }
          // else if ((this.empTypeStatus == undefined || this.empTypeStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
          //   this.router.navigate(['auth/masters/employee-type-master']);
          //   console.log("empTypeStatus", this.empTypeStatus)

          // }

          //   else if ((this.employeeStatus == undefined || this.employeeStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
          //   this.router.navigate(['auth/masters/employee-type-master']);
          //   console.log("empTypeStatus", this.employeeStatus)

          // }
          else if ((this.ApprovalSettStatus == undefined || this.ApprovalSettStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/approval-setting-master']);
            console.log("empTypeStatus", this.empTypeStatus)

          }
          else if ((this.visiCateStatus == undefined || this.visiCateStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/visitor-category-master']);

          }
          // else  if((this.branchStatus==undefined || this.branchStatus=='')  && (this.visiCateStatus==undefined || this.visiCateStatus=="")){
          //     this.router.navigate(['auth/masters/company-master-list']);
          //   }
          // else if((this.branchStatus!=undefined || this.branchStatus!='')  && (this.visiCateStatus==undefined || this.visiCateStatus=="")){
          //   this.router.navigate(['auth/masters/branch-master-list']);

          // }

          // else if(this.branchStatus!=''){
          //   this.router.navigate(['auth/masters/branch-master-list']);

          // }
          else if (this.userIDNew) {

            // 
            // this.router.navigate(['invite-visitor']) 
            this.router.navigate(['login/invite-visitor'])
            //  this.router.navigate(['pratik'])
            this.toastr.success('Welcome');

            // this.router.navigate(['auth/list/appoinment'])

          }
          else {
            this.router.navigate(['/auth/home']);
            this.toastr.success(this.unm, 'Welcome');
          }

        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'Admin' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          if (this.branchStatus == '' && this.visiCateStatus == "") {
            this.router.navigate(['auth/masters/company-master-list']);
          }
          else if (this.branchStatus != '' && this.visiCateStatus == "") {
            this.router.navigate(['auth/masters/branch-master-list']);

          }
          else {
            this.router.navigate(['/auth/cms-dashboard']);
            this.toastr.success(this.unm, 'Welcome');
          }

        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }


      }
      // commnted on 4-12-26
      // else if (this.datarole === 'BranchAdmin' && this.menuType.includes('vms')) {
      //   if (this.passStatus != 0) {
          
      //     this.router.navigate(['/auth/home']);
      //     // this.router.navigate(['/auth/personal-timeline']);
      //     this.toastr.success(this.unm, 'Welcome');
      //   } else {
      //     this.router.navigate(['change-password']);
      //     this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

      //   }

      // }
      else if (this.datarole === 'BranchAdmin' && this.menuType.includes('vms')) {
  if (this.passStatus != 0) {
    if (this.userIDNew) {
      this.router.navigate(['login/invite-visitor']);
      this.toastr.success('Welcome');
    } else {
      this.router.navigate(['/auth/home']);
      this.toastr.success(this.unm, 'Welcome');
    }
  } else {
    this.router.navigate(['change-password']);
    this.toastr.success('Welcome! As this is your first login, please change your password to continue.');
  }
}
      else if (this.datarole === 'BranchAdmin' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          // this.router.navigate(['/auth/cms-dashboard']);
          // this.toastr.success(this.unm, 'Welcome');
          this.router.navigate(['login/invite-visitor'])
          this.toastr.success('Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'CanteenVendor' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/home']);
          this.toastr.success(this.unm, 'Welcome');
        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'CanteenVendor' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/cms-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'User' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {
          // this.router.navigate(['/auth/personal-timeline']);
          // this.toastr.success(this.unm, 'Welcome');
          this.router.navigate(['login/invite-visitor'])
          this.toastr.success('Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }
      }
      else if (this.datarole === 'User' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/cms-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }
      }
      else if (this.datarole == 'SuperAdmin') {
        this.getActivate();
        // this.router.navigate(['/super-admin']);
        this.router.navigate(['auth/masters/company-master-list'])
        this.toastr.success(this.unm, 'Welcome');
      }

      // else if(this.userIDNew){

      //     this.router.navigate(['auth/list/appoinment'])


      // }
      // else {
      //   // this.router.navigate(['/auth/un-visitor']);
      //   // this.router.navigate(['/auth/list/appoinment']);
      //   this.router.navigate(['/auth/security/security-dashboard']);


      //   this.toastr.success(this.unm, 'Welcome');
      // }
      else {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/security/security-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }
      }
      // console.log(data);
      console.log(this.selectedData);
      sessionStorage.setItem('userRoles', this.datarole);
      sessionStorage.setItem('emp', this.empNo);
      sessionStorage.setItem('empName', this.empName);
      sessionStorage.setItem('roleID', this.selectedData[0].roleID)
      sessionStorage.setItem('user_Name', this.selectedData[0].user_Name)
      sessionStorage.setItem('printerType', this.selectedData[0].printerType)
      // alert("this.selectedData[0].printerType"+this.selectedData[0].printerType)
      console.log("this.selectedData[0].printerType" + this.selectedData[0].printerType)

      // new 

      sessionStorage.setItem('branchStatus', this.getMasterList[0].branchStatus)
      sessionStorage.setItem('departmentStatus', this.getMasterList[0].departmentStatus)
      sessionStorage.setItem('designationStatus', this.getMasterList[0].designationStatus)
      sessionStorage.setItem('gateStatus', this.getMasterList[0].gateStatus)
      sessionStorage.setItem('empTypeStatus', this.getMasterList[0].empTypeStatus)
      sessionStorage.setItem('employeeStatus', this.getMasterList[0].employeeStatus)

      sessionStorage.setItem('visiCateStatus', this.getMasterList[0].purposeStatus)
      sessionStorage.setItem('loginStatus', this.getMasterList[0].loginStatus)



      // old code 
      // this.getMasterStatusDetails(this.empNo)
      // }
      // else{
      //   debugger
      //   this.getActivate();

      //         this.router.navigate(['auth/masters/company-master-list'])

      //         this.toastr.success(this.unm, 'Welcome');
      // }


    });
  }

  // tslint:disable-next-line:typedef
  getRole() {
    this.roleAs = sessionStorage.getItem('userRoles');
    return this.roleAs;
  }
  getActivate() {
    this.dataservice.createRecord('SuperAdmin/ActivateUser', {}).subscribe(res => {
      if (res == 1) {
        console.log('activate');

      }
      else {
        console.log('not activate');
      }
    })
  }

  // GetMasterDataId(id){

  //   this.dataservice.getRecordsNoFilter('Employee/GetUserNameWiseEMPSRNO?User_Name='+ id).subscribe(res =>{
  //     if(res!=""){
  //       this.Getempsrno =res[0].empsrno

  //       //  sessionStorage.setItem('Getempsrno',this.Getempsrno)

  //        this.getMasterStatusDetails(this.Getempsrno)
  //     }

  //   },
  //   err=>{
  //     if(err.status==0){
  //       this.toastr.error('Server Side Error');
  //     }
  //   }
  //   )
  // }

  getMasterStatusDetails(id) {
    debugger
    this.http.get(this.baseUrl + 'Employee/GetMasterStatusDetails?UserID=' + id).subscribe(data => {

      console.log("masterlist", data)
      this.getMasterList = data

      // if (this.getMasterList.length > 0) {
      //   this.branchStatus = this.getMasterList[0].branchStatus
      //   this.departmentStatus = this.getMasterList[0].departmentStatus
      //   this.designationStatus = this.getMasterList[0].designationStatus
      //   this.gateStatus = this.getMasterList[0].gateStatus
      //   this.empTypeStatus = this.getMasterList[0].empTypeStatus
      //   this.employeeStatus = this.getMasterList[0].employeeStatus
      //   this.visiCateStatus = this.getMasterList[0].visiCateStatus
      //   this.loginStatus = this.getMasterList[0].loginStatus
      //   this.ApprovalSettStatus = this.getMasterList[0].ApprovalSettStatus
      // }



      //  new 



      //  getting MasterList

      //  this.branchStatus=this.getMasterList[0].branchStatus
      //  this.departmentStatus=this.getMasterList[0].departmentStatus
      //  this.designationStatus=this.getMasterList[0].designationStatus
      //  this.gateStatus=this.getMasterList[0].gateStatus
      //  this.empTypeStatus=this.getMasterList[0].empTypeStatus
      //  this.visiCateStatus=this.getMasterList[0].visiCateStatus
      // getting MasterList


      if (this.datarole === 'Admin' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {

          if ((this.branchStatus == undefined || this.branchStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/company-master-list']);
            console.log("branchStatus", this.branchStatus)
          }
          // else if((this.branchStatus!=undefined || this.branchStatus!='')  && (this.visiCateStatus==undefined || this.visiCateStatus=="")){
          //   this.router.navigate(['auth/masters/branch-master-list']);
          //   console.log("branchStatus",this.branchStatus) 
          // }
          else if ((this.departmentStatus == undefined || this.departmentStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/department']);
            console.log("departmentStatus", this.departmentStatus)
          }
          else if ((this.designationStatus == undefined || this.designationStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/designation']);
            console.log("designationStatus", this.designationStatus)
          }
          else if ((this.gateStatus == undefined || this.gateStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/gate-master']);
            console.log("gateStatus", this.gateStatus)
          }
          // else if ((this.empTypeStatus == undefined || this.empTypeStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
          //   this.router.navigate(['auth/masters/employee-type-master']);
          //   console.log("empTypeStatus", this.empTypeStatus)

          // }

          //   else if ((this.employeeStatus == undefined || this.employeeStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
          //   this.router.navigate(['auth/masters/employee-type-master']);
          //   console.log("empTypeStatus", this.employeeStatus)

          // }
          else if ((this.ApprovalSettStatus == undefined || this.ApprovalSettStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/approval-setting-master']);
            console.log("empTypeStatus", this.empTypeStatus)

          }
          else if ((this.visiCateStatus == undefined || this.visiCateStatus == '') && (this.visiCateStatus == undefined || this.visiCateStatus == "")) {
            this.router.navigate(['auth/masters/visitor-category-master']);

          }
          // else  if((this.branchStatus==undefined || this.branchStatus=='')  && (this.visiCateStatus==undefined || this.visiCateStatus=="")){
          //     this.router.navigate(['auth/masters/company-master-list']);
          //   }
          // else if((this.branchStatus!=undefined || this.branchStatus!='')  && (this.visiCateStatus==undefined || this.visiCateStatus=="")){
          //   this.router.navigate(['auth/masters/branch-master-list']);

          // }

          // else if(this.branchStatus!=''){
          //   this.router.navigate(['auth/masters/branch-master-list']);

          // }
          else {
            this.router.navigate(['/auth/home']);
            this.toastr.success(this.unm, 'Welcome');
          }

        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'Admin' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          if (this.branchStatus == '' && this.visiCateStatus == "") {
            this.router.navigate(['auth/masters/company-master-list']);
          }
          else if (this.branchStatus != '' && this.visiCateStatus == "") {
            this.router.navigate(['auth/masters/branch-master-list']);

          }
          else {
            this.router.navigate(['/auth/cms-dashboard']);
            this.toastr.success(this.unm, 'Welcome');
          }

        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }


      }
      else if (this.datarole === 'BranchAdmin' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/home']);
          this.toastr.success(this.unm, 'Welcome');
        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'BranchAdmin' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/cms-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'CanteenVendor' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/home']);
          this.toastr.success(this.unm, 'Welcome');
        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'CanteenVendor' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/cms-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        } else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }

      }
      else if (this.datarole === 'User' && this.menuType.includes('vms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/personal-timeline']);
          this.toastr.success(this.unm, 'Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }
      }
      else if (this.datarole === 'User' && this.menuType.includes('cms')) {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/cms-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }
      }
      else if (this.datarole == 'SuperAdmin') {
        this.getActivate();
        // this.router.navigate(['/super-admin']);
        this.router.navigate(['auth/masters/company-master-list'])
        this.toastr.success(this.unm, 'Welcome');
      }
      // else {
      //   // this.router.navigate(['/auth/un-visitor']);
      //   // this.router.navigate(['/auth/list/appoinment']);
      //   this.router.navigate(['/auth/security/security-dashboard']);


      //   this.toastr.success(this.unm, 'Welcome');
      // }
      else {
        if (this.passStatus != 0) {
          this.router.navigate(['/auth/security/security-dashboard']);
          this.toastr.success(this.unm, 'Welcome');
        }
        else {
          this.router.navigate(['change-password']);
          this.toastr.success('Welcome! As this is your first login, please change your password to continue.');

        }
      }
      console.log(data);
      console.log(this.selectedData);
      sessionStorage.setItem('userRoles', this.datarole);
      sessionStorage.setItem('emp', this.empNo);
      sessionStorage.setItem('empName', this.empName);
      sessionStorage.setItem('roleID', this.selectedData[0].roleID)
      sessionStorage.setItem('user_Name', this.selectedData[0].user_Name)
      // new 

      sessionStorage.setItem('branchStatus', this.getMasterList[0].branchStatus)
      sessionStorage.setItem('departmentStatus', this.getMasterList[0].departmentStatus)
      sessionStorage.setItem('designationStatus', this.getMasterList[0].designationStatus)
      sessionStorage.setItem('gateStatus', this.getMasterList[0].gateStatus)
      sessionStorage.setItem('empTypeStatus', this.getMasterList[0].empTypeStatus)
      sessionStorage.setItem('employeeStatus', this.getMasterList[0].employeeStatus)

      sessionStorage.setItem('visiCateStatus', this.getMasterList[0].purposeStatus)
      sessionStorage.setItem('loginStatus', this.getMasterList[0].loginStatus)




      // hub
      // const userId = 2; // Replace with the actual user ID
      // this.signalRService.startConnection(this.empNo);   /// later open this

      // this.signalRService.onDataReceived((data) => {
      //   console.log('Data received from server:', data);
      // });

    })
  }





  getAllMasterCountList() {
    debugger
    this.dataservice
      .getRecordsNoFilter('DashBoardCount/AllMasterCount?UserID=' + this.empNo)
      .pipe(first())
      .subscribe(
        (res) => {
          console.log('appoinment', res);
          this.MasterCountList = res
          this.branchCount = this.MasterCountList[0].branchCount
          this.deptCount = this.MasterCountList[0].deptCount
          this.desigCount = this.MasterCountList[0].desigCount
          this.apprSettingCount = this.MasterCountList[0].apprSettingCount

          this.categoryCount = this.MasterCountList[0].categoryCount
          this.employeeCount = this.MasterCountList[0].employeeCount
          this.purposeCount = this.MasterCountList[0].purposeCount


          if (
            this.branchCount === 0 ||
            this.deptCount === 0 ||
            this.desigCount === 0 ||
            this.apprSettingCount === 0 ||
            this.employeeCount === 0 ||
            this.categoryCount === 0 ||
            this.purposeCount === 0
          ) {
            alert("dashing pratik")
            this.showPopup(); // Show popup directly
          }

        },

        err => {
          if (err.status == 0) {
            this.toastr.error('Server Side Error');
          }
        }

      );
  }






}
