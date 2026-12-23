import {
  Component,
  OnInit
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators
} from '@angular/forms';
import {
  ToastrService
} from 'ngx-toastr';
import {
  DataService
} from 'src/app/services/data.service';
import {
  first
} from 'rxjs/operators';
import {
  ValidatorFn,
  AbstractControl
} from "@angular/forms";
import {
  Router
} from '@angular/router';
@Component({
  selector: 'app-list-apointment',
  templateUrl: './list-apointment.component.html',
  styleUrls: ['./list-apointment.component.css']
})
export class ListApointmentComponent implements OnInit {
  branchList = [];
  appoinmentList = [];
  totalRecords: Number;
  page: Number = 1;
  departmentListAPi = 'Department/GetDepartmentDeatils';
  visitorDetail = true;
  appoinment = false;
  searchTerm;
  empno;
  userId: string;
        VisitorApprovalSettingList: any;
        SessionbranchID: string;
        SecurityCheckData: any;
        roleName: string;

  constructor(private fb: FormBuilder, private dataservice: DataService, public toastr: ToastrService, private router: Router) {}
  ngOnInit(): void {
    this.empno = sessionStorage.getItem('emp');
    this.userId=sessionStorage.getItem('emp');
    this.roleName = sessionStorage.getItem('userRoles');
    this.SessionbranchID=sessionStorage.getItem('SessionbranchID');

    debugger
//     this.SecurityCheck()
          this.getAppDetails();
          this.getVisitorCategoryList() 
  }
  pageChanged(event) {
          this.page = event;
  }
  getAppDetails() {
          this.dataservice.getRecordsNoFilter('Appointment/GetAppointmentDeatilsByEmpID?Empid='+this.empno+'&UserID='+this.userId).pipe(first()).subscribe(res => {
                  console.log("app list", res);
                  res?.reverse();
                  this.appoinmentList = res[0].data;
                  this.totalRecords = this.appoinmentList?.length;
                  this.appoinmentList.filter(item=>{
                          if(item.appID){
                               item['daydiff']=this.getDtDifference(item.appDatefrom,item.appDateTo)
                               return true;
                          }
                  })
          }, err => {
                  // console.log(err.error.error);
                  if (err.status == 0) {
                          this.toastr.error('No internet connection');
                  }
          })
  }
  getDtDifference(value1, value2) {
        const d1 = new Date(value1);
        const d2 = new Date(value2);
    
        const diff = d2.getTime() - d1.getTime();
    
       let daydiff = diff / (1000 * 60 * 60 * 24);
       return daydiff;
      
      }



      getVisitorCategoryList() {
        debugger
              this.dataservice
                      .getRecordsNoFilter('ApprovalSetting/GetApprovalSettingDetails?UserID='+this.userId)
                      .pipe(first())
                      .subscribe(
                              (res) => {
                                      console.log('appoinment', res);
                                 
                                      this.VisitorApprovalSettingList = res
                                    
                                       
                                     },
                                     
                                   
                                     
                                   err => {
                                     if (err.status == 0) {
                                       this.toastr.error('Server Side Error');
                                     }
                                    }
    
                                      // new edit data 
                                      
                                  //     if( this.approvalLength > 0 && (this.cat_id==null || this.cat_id==undefined  || this.cat_id=='') ){
                                  //       this.router.navigate(['auth/masters/approval-setting-master-list'])
                                  // }
                                  // else{
                                  //       this.router.navigate(['auth/masters/approval-setting-master'])
                                  // }
                                      // this.totalRecords=this.VisitorCategoryList.length;
                              
                              // (err) => {
                              //         // console.log(err.error.error);
                              //         if (err.status == 0) {
                              //                 this.toastr.error('Server Side Error');
                              //         }
                              // }
                      );
      }


  add() {

        this.dataservice
        .getRecordsNoFilter('Employee/SecurityCheck?UserID='+this.userId+'&BranchID='+ this.SessionbranchID)
        .pipe(first())
        .subscribe(
                (res) => {
                        console.log('appoinment', res);                    
                        this.SecurityCheckData = res
                        if(this.SecurityCheckData==1){
                                if( this.VisitorApprovalSettingList.length>0){
                                        this.router.navigate(['auth/list/appoinment'])
                                      }
                                      else{
                                        this.toastr.error('Approval Setting is Mandatory before Proceeding.. ');
                                      }
                        }
                        else{
                                this.toastr.error('Please create the "Security" first before scheduling the appointment. ');      
                        }
                              
                       },
                          
                     err => {
                       if (err.status == 0) {
                         this.toastr.error('Server Side Error');
                       }
                      }

                 
        );

     
     
          // alert();
        
  }

  ViewVisitor(empid,covisiId) {
        this.router.navigate(['auth/list/appoinment', {id: empid,covisiId:covisiId,status:1,view:2}])
}

  edit(empid,covisiId) {
        this.router.navigate(['auth/list/appoinment', {id: empid,covisiId:covisiId,status:1}])
}
  delete(empid) {
          console.log("delete testing", empid);
          this.dataservice.deleteRecord('Appointment/RemoveAppointment?AppID=' + empid, {}).subscribe(res => {
                  // console.log("delete testing",res);
                  if (res == 1) {
                          this.toastr.success('Appoinment Details Deleted Successfully..!');
                          this.getAppDetails();
                  } else {
                          this.toastr.error('Reference already exist..!');
                  }
          });
  }


  gotoBulkUpload() {
        this.router.navigate(['auth/list/appointment-bulk'])
}


SecurityCheck() {
        debugger
              this.dataservice
                      .getRecordsNoFilter('Employee/SecurityCheck?UserID='+this.userId+'&BranchID='+ this.SessionbranchID)
                      .pipe(first())
                      .subscribe(
                              (res) => {
                                      console.log('appoinment', res);                    
                                      this.SecurityCheckData = res
                                                                          
                                     },
                                        
                                   err => {
                                     if (err.status == 0) {
                                       this.toastr.error('Server Side Error');
                                     }
                                    }
    
                               
                      );
      }

}