import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ToastrConfig, ToastrService } from 'ngx-toastr';
import { DataService } from 'src/app/services/data.service';
import { delay, first } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import * as XLSX from 'xlsx';
@Component({
  selector: 'app-bulk-appointment',
  templateUrl: './bulk-appointment.component.html',
  styleUrls: ['./bulk-appointment.component.css']
})
export class BulkAppointmentComponent implements OnInit {

  

          // Reference the file input element
    @ViewChild('fileInput') fileInput!: ElementRef;
    fileurl = 'assets/file/AppoinmentBulkUpload.xlsx';
  empID: any;
  meetingId: any;
  branchID: any; 
  from_Date: any;
  to_Date: any;
  min1: number;
  hours1: number;
  min2: number;
  hours2: number;
  allowedFood='N';
  cogender: any='';
  add_Covisitor: number;
  numExist: any;
  approvalAuthority: any;
  visiCat;
  userId: string;
  Empid: string;
  selectedBranch: any;
  Mainbranch: any;
  SessionbranchID: string;
  constructor(
    private fb: FormBuilder,
    private dataservice: DataService,
    public toastr: ToastrService,
    private router: Router,
    private datePipe: DatePipe,
    private activatedRoute: ActivatedRoute
  ) {
    this.Empid= sessionStorage.getItem('emp');
  }
  addAppointmentForm: FormGroup;
  addInternalMeeting: FormGroup;
  covisitors = [];
  visitorDetail = true;
  appoinment = false;
  departmentList = [];
  branchList = [];
  visiCatList = [];
  employeeMasterList = [];
  visiId;
  filterlist = [];
  frtime: string;
  toTm: string;
  todayDt;
  showEdit = true;
  showUpdate = false;
  cid: any;
  showtable = false;
  purposeList = [];
  searchTerm;
  appoinmentList = [];
  // tslint:disable-next-line:ban-types
  totalRecords: Number;
  // tslint:disable-next-line:ban-types
  page: Number = 1;
  showList = false;
  covisitor = false;
  daydiff: number;
  showTime = true;
  fromDate;
  toDt: string;
  // tslint:disable-next-line:variable-name
  appID: any;
  empno;
  currentTime;
  bulkUpload = false;
  confereneList = [];
  roleName;
  empName;
  nextTime;
  file_emp: any;
  filnm: any;
  arrayBuffer: any;
  excelData=[];
  approvalLevel;
  VISIId;
  status;
  sizeArr;
  autherityList=[];
  covisiID;
  editedCovisi=0;
  covisiIndex;
  covisilen;
  branch_ID;
  branchName;
  
  // tslint:disable-next-line:variable-name
  validation_messages = {
    visitorName: [
      {
        type: 'required',
        message: 'Visitor name is required.',
      },
      {
        type: 'pattern',
        message: ' Visitor name must  only String',
      },
    ],
    companyName: [
      {
        type: 'required',
        message: 'company Name name is required.',
      },
      {
        type: 'pattern',
        message: ' company Name name must  only String',
      },
    ],
    visitorEmail: [
      // {
      //   type: 'required',
      //   message: 'Email is required.',
      // },
      {
        type: 'pattern',
        message: 'Email must be a valid email address',
      },
    ],
    mobileNumber: [
      {
        type: 'required',
        message: 'Mobile Number is required.',
      },
      
      {
        type: 'minlength',
        message: 'Mobile Number must be minimum 10 digit long.',
      },
    ],
    gender: [
      {
        type: 'required',
        message: 'Gender is required.',
      },
    
    ],
  };
  // tslint:disable-next-line:typedef
  ngOnInit() {
    // tslint:disable-next-line:prefer-const
   debugger
   this.status=this.activatedRoute.snapshot.paramMap.get('status');
   this.SessionbranchID=sessionStorage.getItem('SessionbranchID')
    // let element = document.getElementById('contact-tab');
    // element.classList.add('active');
    const today = new Date();
    this.todayDt = this.datePipe.transform(today, 'yyyy-MM-dd');
    this.appID = this.activatedRoute.snapshot.paramMap.get('id');
    this.covisiID = this.activatedRoute.snapshot.paramMap.get('covisiId');

    this.userId=sessionStorage.getItem('emp');
    this.empno = sessionStorage.getItem('emp');
  
    this.roleName = sessionStorage.getItem('userRoles');
    this.empName = sessionStorage.getItem('empName');
    console.log(this.empName)
    

    this.currentTime = moment().format('HH:mm');
    //console.log(this.currentTime);
    const nextHr = this.getAddOneHour(this.currentTime );
    const nextMin = this.getMinute(this.currentTime);
    this.nextTime = nextHr + ':' + nextMin ;
        // tslint:disable-next-line:prefer-const
    let currentTime = this.currentTime + ':' + '00';
    const nextTime =  this.nextTime + ':' + '00';
    this.frtime = this.todayDt + 'T' + currentTime;
    this.toTm = this.todayDt + 'T' + nextTime;
    this.getVisiCategoryCheck();
    this.addAppointmentForm = this.fb.group({
      visitorName: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern('[a-zA-Z ]*'),
        ])
      ),
      companyName: new FormControl(
        '',
        Validators.compose([
          Validators.required,
          Validators.pattern('[a-zA-Z ]*'),
        ])
      ),
      canteenFood: new FormControl(''),
      designation: new FormControl(''),
      address: new FormControl(''),
      gender:new FormControl('',Validators.required),
      mobileNumber: new FormControl('', Validators.required),
      visitorEmail: new FormControl(
        '',
        Validators.compose([
          Validators.maxLength(40),
          Validators.minLength(1),
          //Validators.required,
          Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
        ])
      ),
      vehicleNumber: new FormControl(''),
      // CoVisitorName:new FormControl(''),
      department: new FormControl(''),
      branch: new FormControl(''),
      purpose: new FormControl(''),
      assets: new FormControl(''),
      fromDt: new FormControl(this.todayDt),
      toDt: new FormControl(this.todayDt),
      fromTime: new FormControl(this.currentTime),
      ToTime: new FormControl(this.nextTime),
      visiCatID: new FormControl(''),
      empId: new FormControl(''),
      conferenceId: new FormControl(),
      autherityPerson:new FormControl(),

      // covisitors: this.fb.array([ this.createItem() ])
    });
    
    this.getDeptList();
    this.getBranchList();
   
    this.getVisitorCategoryList();
    this.getEmployeeMasterList();
    this.getPurposeList();
    this.getAppDetails();
   
    this.getConferenceDetails();
    this.getautherityList();
    this.editVisitor(this.appID,this.covisiID);
  
    if (this.roleName === 'Admin')
    {
      this.addAppointmentForm.controls.empId.setValue(this.empno);
    }
    else{
      this.addAppointmentForm.controls.empId.setValue(this.empName);
    }
  
    this.covisitors.filter((item) => {
      if (item) {
        (item.covisiName = null), (item.covisiNumber = null),(item.gender = null) ;
      }
    });
   
  }
  // tslint:disable-next-line:typedef
  getAppDetails() {
    this.dataservice
      .getRecordsNoFilter(
        'Appointment/GetVisitorDeatilsByEmpID?UserID='+this.userId+'&Empid=' + this.empno
      )
      .pipe(first())
      .subscribe((res) => {
        //console.log('appoinment list', res);
        this.appoinmentList = res;
        this.totalRecords = this.appoinmentList?.length;
      });
  }
  // tslint:disable-next-line:typedef
  pageChanged(event) {
    this.page = event;
  }
  // tslint:disable-next-line:typedef
  getAddOneHour(data) {
    const toTime = data.split(':');
   
    const addOne = parseInt(toTime[0]) + 1;
    //console.log(addOne);
    return addOne;
  }
  // tslint:disable-next-line:typedef
  getMinute(data) {
    const toTime = data.split(':');
   
    return toTime[1];
  }
  // tslint:disable-next-line:typedef
  getDeptList() {
    this.dataservice
      .getRecordsNoFilter('Department/GetDepartmentDeatils?UserID='+this.userId
      )
      .pipe(first())
      .subscribe(
        (res) => {
          this.departmentList = res[0].data;;;
         
        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );
  }
  //////////visicate check autherity/////
  getVisiCategoryCheck(){
    // https://localhost:44365/api/Appointment/GetaVisitorCategoryStatus
    this.dataservice
    .getRecordsNoFilter('Appointment/GetaVisitorCategoryStatus')
    .pipe(first())
    .subscribe(
      (res) => {
        // this.visiCat=res;
        // console.log(this.visiCat);
        
      },(err) => {
        // //console.log(err.error.error);
        if (err.status === 0) {
          this.toastr.error('Server Side Error');
        }
        else{
          this.visiCat=err.error.text
          // console.log(err.error.text);
          
        }
      }
    );
  }
  // tslint:disable-next-line:typedef
  selectBranch(){
    this.getConferenceDetails();
  }
  getConferenceDetails() {
    this.dataservice
      .getRecordsNoFilter('Conference/GetFreeConfDetailsForMeet?Appfrom='+this.addAppointmentForm.value.fromDt+'&AppTo='+this.addAppointmentForm.value.toDt+'&AppTime='+ this.frtime+'&BranchID='+this.addAppointmentForm.value.branch)
      .pipe(first())
      .subscribe((res) => {
        //console.log('appoinment list', res);
        this.confereneList = res;
      });
  }

  // tslint:disable-next-line:typedef
  getBranchList() {
    this.dataservice
      .getRecordsNoFilter('Branch/GetBranchDeatils?UserID='+this.userId)
      .pipe(first())
      .subscribe(
        (res) => {
          this.branchList = res[0].data;
        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );
  }
  // tslint:disable-next-line:typedef
  getVisitorCategoryList() {
    debugger
    this.dataservice
      .getRecordsNoFilter('Category/GetCategoryDeatils?UserID='+this.userId)
      .pipe(first())
      .subscribe(
        (res) => {
          this.visiCatList = res[0].data;
          // console.log(this.visiCatList);
          
        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );
  }
  // tslint:disable-next-line:typedef
  getautherityList() {
    this.dataservice
      .getRecordsNoFilter('Employee/GetEmployeeDeatilsApprovAuthList?EMPSRNO='+this.empno+'&UserID='+this.userId)
      .pipe(first())
      .subscribe(
        (res) => {
          this.autherityList = res;
          // console.log(this.autherityList);
          
        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );
  }

  getEmployeeMasterList() {
    this.dataservice
      .getRecordsNoFilter('Employee/GetEmployeeDeatilsByEmpID?EMPSRNO='+this.empno+'&UserID='+this.userId)
      .pipe(first())
      .subscribe((res) => {
        //console.log('employee master list', res);
        this.employeeMasterList = res;
        const selectData = this.employeeMasterList.filter(
          (item) => item.empsrno == this.empno
        );
        //console.log(selectData);
       this.branch_ID= selectData[0]?.branchID;
       this.branchName= selectData[0]?.branchName;
        if(this.roleName==='Admin')
        {
        this.addAppointmentForm.controls.branch.setValue(this.branch_ID);

        }
        else{
          this.addAppointmentForm.controls.branch.setValue(this.branchName);
               

        }
        this.getConferenceDetails();
        const deptId = selectData[0]?.deptID;
        this.addAppointmentForm.controls.department.setValue(deptId);
      });
  }
  // tslint:disable-next-line:typedef
  getPurposeList() {
    this.dataservice
      .getRecordsNoFilter('Appointment/GetPurposeDeatils')
      .pipe(first())
      .subscribe(
        (res) => {
          //console.log('purpose list', res);
          this.purposeList = res;
        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );
  }
  // tslint:disable-next-line:typedef
  nextAdd() {
   console.log( this.addAppointmentForm.value.autherityPerson);
   
    if (
      this.addAppointmentForm.value.visitorName === '' ||
      this.addAppointmentForm.value.companyName === '' ||
      this.addAppointmentForm.value.visiCatID === '' ||
      this.addAppointmentForm.value.mobileNumber === '' ||
      this.addAppointmentForm.value.gender===''
      // this.addAppointmentForm.value.visitorEmail === ''
    ) {
      this.toastr.error('Please fill all required field');
    } 
    else if(this.visiCat==='No'){
      if(this.addAppointmentForm.value.autherityPerson===null){
        this.toastr.error('Please select approval autherity ');
      }
      else if(this.addAppointmentForm.invalid){
        this.toastr.error('Please fill valid field');
  
      }
      else {
        this.appoinment = true;
        this.visitorDetail = false;
        this.covisitor = false;
   
        const element = document.getElementById('profile-tab');
        element.classList.add('active');
      
        const element1 = document.getElementById('contact-tab');
        element1.classList.remove('active');
    
        if(this.filterlist.length!=0){
          const element2 = document.getElementById('appoinment-tab');
          element2?.classList.remove('active');
        
        }
      }
    }
    else{
      this.addAppointmentForm.value.autherityPerson=0;
      this.appoinment = true;
      this.visitorDetail = false;
      this.covisitor = false;
 
      const element = document.getElementById('profile-tab');
      element.classList.add('active');
    
      const element1 = document.getElementById('contact-tab');
      element1.classList.remove('active');
  
      if(this.filterlist.length!=0){
        const element2 = document.getElementById('appoinment-tab');
        element2?.classList.remove('active');
      
      }
    }
   
  }
  nextUpdate(){
    if (
      this.addAppointmentForm.value.visitorName === '' ||
      this.addAppointmentForm.value.companyName === '' ||
      this.addAppointmentForm.value.visiCatID === '' ||
      this.addAppointmentForm.value.mobileNumber === ''
      // this.addAppointmentForm.value.visitorEmail === ''
    ) {
      this.toastr.error('Please fill all required field');
    } else {
      this.appoinment = true;
      this.visitorDetail = false;
      this.covisitor = false;
 
      const element = document.getElementById('profile-tab');
      element.classList.add('active');
    
      const element1 = document.getElementById('contact-tab');
      element1.classList.remove('active');
    
      if(this.filterlist.length!=0){
        const element2 = document.getElementById('appoinment-tab');
        element2?.classList.remove('active');
      
      }
    }
  }
  nextAdd1() {
    // if (
    //   this.addAppointmentForm.value.visitorName === '' ||
    //   this.addAppointmentForm.value.companyName === '' ||
    //   this.addAppointmentForm.value.visiCatID === '' ||
    //   this.addAppointmentForm.value.mobileNumber === '' ||
    //   this.addAppointmentForm.value.visitorEmail === ''
    // ) {
    //   this.toastr.error('Please fill all required field');
    // } else {
      this.appoinment = true;
      this.visitorDetail = false;
      this.covisitor = false;
 
      const element = document.getElementById('profile-tab');
      element.classList.add('active');
      const element2 = document.getElementById('appoinment-tab');
      element2.classList.remove('active');
      const element1 = document.getElementById('contact-tab');
      element1.classList.remove('active');
      //       }
    // }
  }
  // tslint:disable-next-line:typedef
  addCovisitor() {
    if (
      this.addAppointmentForm.value.visitorName === '' ||
      this.addAppointmentForm.value.companyName === '' ||
      this.addAppointmentForm.value.mobileNumber === '' ||
      this.addAppointmentForm.value.visiCatID === '' ||
      this.addAppointmentForm.value.gender ===''
      // this.addAppointmentForm.value.visitorEmail === ''
    ) {
      this.toastr.error('You need to add visitor details first');
    } 
    else if(this.filterlist.length!=0){
      this.covisitors;
      this.covisitor = true;
      this.visitorDetail = false;
    }
    else {this.covisitors
      this.covisitor = true;
      this.visitorDetail = false;
    }
  }
  // tslint:disable-next-line:typedef
  back() {
    this.router.navigate(['auth/list']);
  }
  // // tslint:disable-next-line:typedef
  // selectFromDate(event) {
  //   const fromDate = event.target.value;
  //   const fromdt = new Date(fromDate);
  //   this.fromDate = this.datePipe.transform(fromdt, 'yyyy-MM-dd');
  //   this.addAppointmentForm.controls.toDt.setValue(this.fromDate);
  //   this.getConferenceDetails();
  // }
  // // tslint:disable-next-line:typedef
  // selectToDate(event) {
  //   const toDate = event.target.value;
  //   const toDt = new Date(toDate);
  //   this.toDt = this.datePipe.transform(toDt, 'yyyy-MM-dd');
  //   this.getDtDifference(
  //     this.addAppointmentForm.value.fromDt,
  //     this.addAppointmentForm.value.toDt
  //   );
  //   this.getConferenceDetails();
  // }
  // // tslint:disable-next-line:typedef
  // selecfromTime(event) {
  //   const fromTime = event.target.value;
  //   // //console.log(fromTime)
  //   // if(fromTime!=null){
  //   const strTime = fromTime + ':' + '00';
  //   this.frtime = this.todayDt + 'T' + strTime;
  //   // }
  //   // else{
  //   // this.frtime=this.todayDt+'T00:00:00';
  //   // }
  //   this.getConferenceDetails();
  // }

  // // tslint:disable-next-line:typedef
  // selecTtOTime(event) {
  //   const toTm = event.target.value;
  //   const endTime = toTm + ':' + '00';
  //   this.toTm = this.todayDt + 'T' + endTime;
  //   // this.getConferenceDetails();
  // }


  // neew pratikk
  selectFromDate(event) {
    const fromDate = new Date(event.target.value);
    const today = new Date();
  
    // Check if the selected date is in the past
    if (fromDate < today) {
      this.fromDate = this.datePipe.transform(today, 'yyyy-MM-dd');
    } else {
      this.fromDate = this.datePipe.transform(fromDate, 'yyyy-MM-dd');
    }
  
    this.addAppointmentForm.controls.toDt.setValue(this.fromDate);
    this.getConferenceDetails();
  }
  
  selectToDate(event) {
    const toDate = new Date(event.target.value);
    const today = new Date();
  
    if (toDate < today) {
      this.toDt = this.datePipe.transform(today, 'yyyy-MM-dd');
    } else {
      this.toDt = this.datePipe.transform(toDate, 'yyyy-MM-dd');
    }
  
    this.getDtDifference(this.addAppointmentForm.value.fromDt, this.addAppointmentForm.value.toDt);
    this.getConferenceDetails();
  }
  
  selecfromTime(event) {
    const fromTime = event.target.value;
    const strTime = fromTime + ':' + '00';
    const today = new Date();
  
    const selectedTime = new Date(this.todayDt + 'T' + strTime);
  
    if (selectedTime < today) {
      this.frtime = this.datePipe.transform(today, 'yyyy-MM-ddTHH:mm:ss');
    } else {
      this.frtime = this.todayDt + 'T' + strTime;
    }
  
    this.getConferenceDetails();
  }
  
  selecTtOTime(event) {
    const toTm = event.target.value;
    const endTime = toTm + ':' + '00';
    const today = new Date();
  
    const selectedTime = new Date(this.todayDt + 'T' + endTime);
  
    if (selectedTime < today) {
      this.toTm = this.datePipe.transform(today, 'yyyy-MM-ddTHH:mm:ss');
    } else {
      this.toTm = this.todayDt + 'T' + endTime;
    }
  
    // this.getConferenceDetails();
  }
  
  // neew pratikk
  // tslint:disable-next-line:typedef
  Save() {
    if (
      this.addAppointmentForm.value.department === '' ||
      this.addAppointmentForm.value.branch === '' ||
      this.addAppointmentForm.value.purpose === '' ||
      this.addAppointmentForm.value.fromDt === '' ||
      this.addAppointmentForm.value.toDt === '' ||
      this.addAppointmentForm.value.visiCatID === '' ||
      this.addAppointmentForm.value.empId === ''
    ) {
      this.toastr.error('Please fill all required field');
    }
    else{
      this.getDtDifference(
        this.addAppointmentForm.value.fromDt,
        this.addAppointmentForm.value.toDt
      );
      if ( this.daydiff === 0 &&
        this.addAppointmentForm.value.fromTime === '' &&
        this.addAppointmentForm.value.ToTime === '' ) {
        this.toastr.error('Please fill all required field')
      } 
      else if(this.daydiff === 0)
      {
        this.getTime( this.addAppointmentForm.value.fromTime)
        this.getTime2( this.addAppointmentForm.value.ToTime)
        let currentTm=this.getCurrent();

        if (this.hours1 < this.hours2){
          this.dateValidate(this.addAppointmentForm.value.fromDt,this.addAppointmentForm.value.toDt);
        }
        else if(this.hours1===this.hours2 && this.min1<this.min2)
        {
          this.dateValidate(this.addAppointmentForm.value.fromDt,this.addAppointmentForm.value.toDt);

        }
        // else if(parseInt(currentTm) > this.hours1 || parseInt(currentTm) >this.hours2 ){
        //   this.toastr.error('Invalid Time Range..!');
        // }
       else{
        this.toastr.error('Invalid Time Range..!');
        }
      }
      else{

        this.dateValidate(this.addAppointmentForm.value.fromDt,this.addAppointmentForm.value.toDt);

      }

      


    }
 
  }
  getCurrent(){
    this.currentTime = moment().format('HH:mm');
    let nowTime=this.currentTime.split(':');
    return nowTime[0];
  }
  dateValidate(dt1,dt2){
    const todaydt=new Date();
    const today=this.datePipe.transform(todaydt,'yyyy-MM-dd');
    const dt=new Date( dt1);
    const toDt=new Date( dt2);
     const date1=this.datePipe.transform(dt,'yyyy-MM-dd');
     const date2=this.datePipe.transform(toDt,'yyyy-MM-dd');
    if(date1<today){
      this.addAppointmentForm.controls['fromDt'].setValue('');
  
    this.toastr.error('Form Date is Invalid');
    }
    else if(date2<today){
      this.addAppointmentForm.controls['toDt'].setValue('');
      this.toastr.error('To date is invalid');
    }
    else if(date1>date2){
     this.addAppointmentForm.controls['fromDt'].setValue('');
     this.addAppointmentForm.controls['toDt'].setValue('');
     this.toastr.error('Invalid Date');
    }
  
    else{
      // this.dataservice.createRecord('Appointment/CheckVisitorMNo?VisiMobileNo='+this.addAppointmentForm.value.mobileNumber,{}).subscribe(res=>{
      //   this.numExist=res;
      //   if(this.numExist==1)
      //   {
      //     this.toastr.error('Mobile Number Already Exist')
      //   }
      //   else{
          this.save();
      //   }
      // })
   
   }
  }
  getTime(time1:any){

    let hr1:any=parseInt((time1.split(':'))[0]);
    let md1:any = (time1.split(':'))[1]
    this.min1=parseInt((md1.split(" "))[0])
    console.log(this.min1)
    let modifier:any=(md1.split(" "))[1];
    if (modifier === "pm") {
   this.hours1 = parseInt(hr1, 10) + 12;
      console.log(this.hours1)
    }
    else{
       this.hours1=hr1;
    }
   
   
    }
    getTime2(time2:any){
      let hr2:any=parseInt((time2.split(':'))[0]);
      let md2:any = (time2.split(':'))[1];
      this.min2=parseInt((md2.split(" "))[0])
      console.log(this.min2)
      let modifier2:any=(md2.split(" "))[1];
      if (modifier2 === "pm") {
      this.hours2 = parseInt(hr2, 10) + 12;
        console.log(this.hours2)
      }
      else{
        this.hours2=hr2;
      }
    }
  getDateDiff(date){
    let dt=new Date( date);
    const dt1=this.datePipe.transform(dt,'yyyy-MM-dd');
    return dt1;
  }
  selectVisiCatId(event){
    debugger
    const visiID=event.target.value;
    let selectdata=this.visiCatList.filter(item=>item.catid==visiID);
   let approvalAuthority=selectdata[0]?.approvalAuthority;
    if(approvalAuthority?.trim()=='Y' || approvalAuthority?.trim()=='Yes'){
      this.approvalAuthority='Y' 
    }
    else{
      this.approvalAuthority='N' 
    }
    this.approvalLevel=selectdata[0]?.approvalLevel;
    console.log(selectdata)

  }
  // tslint:disable-next-line:typedef
  save() {
    if(this.roleName == 'Admin'){
      var empID:any = this.addAppointmentForm.value.empId;
      var branchId:any=this.addAppointmentForm.value.branch;
    }  
    else{
      var empID:any = this.empno;
      var branchId:any = this.branch_ID;
      if(this.visiCat==='Yes'){
        this.addAppointmentForm.value.autherityPerson="0"
      }
    }
    let data = {
      Command: 'INSERT',
      VisiName: this.addAppointmentForm.value.visitorName,
      VisiCompany: this.addAppointmentForm.value.companyName,
      VisiAdd: this.addAppointmentForm.value.address,
      VisiMobileNo: parseInt(this.addAppointmentForm.value.mobileNumber),
      visiemailid: this.addAppointmentForm.value.visitorEmail,
      VisiDesigName: this.addAppointmentForm.value.designation,
      VehicleNo: this.addAppointmentForm.value.vehicleNumber,
      Empid: parseInt(empID),
      Visi_cat_id: parseInt(this.addAppointmentForm.value.visiCatID),
      BranchID_visit: parseInt(branchId),
      Deptid_visit: parseInt(this.addAppointmentForm.value.department),
      Purpose_id: parseInt(this.addAppointmentForm.value.purpose),
      AppDatefrom: this.addAppointmentForm.value.fromDt + 'T00:00:00',
      AppDateTo: this.addAppointmentForm.value.toDt + 'T00:00:00',
      AppTimefrom: this.frtime,
      AppTimeto: this.toTm,
      Assets: this.addAppointmentForm.value.assets,
      ConferenceId: this.addAppointmentForm.value.conferenceId == null? 0: parseInt(this.addAppointmentForm.value.conferenceId),
      AppTypeID: 1,
      Gender:this.addAppointmentForm.value.gender,
      CanteenFoodAllow:this.allowedFood,
      ApprovalRequired:this.approvalAuthority,
      ApprovPersonID:this.addAppointmentForm.value.autherityPerson
    };
    const element = document.getElementById( 'btnSave') as HTMLInputElement;
    if (element) {
      element.disabled = true;
    }
    //console.log(data);
    this.dataservice.createRecord('Appointment/InsertVisitorAppointmenntData', data).pipe(delay(1000)).subscribe(
      
      (res) => {
        if(res && res!=-1)
        {
          this.visiId = res;
       
          if(this.covisitors.length!=0){
            let len:any=this.covisitors.length;
            this.covisilen=parseInt(len)-1;
            for (let i = 0; i < this.covisitors.length; i++) {
             
              const data = {
                Command: 'BIND',
                CoVisiName: this.covisitors[i].covisiName,
                VisiID: this.visiId,
                MobileNo:this.covisitors[i].covisiNumber,
                Gender:this.covisitors[i].gender
              };
              this.covisiIndex=i;
              this.SaveCovisitor(data);
            
              }
              
          }
          else{
            if(this.visiCat==='Yes'){
              if (this.approvalLevel != 0) {
                let reqMail = {
                  AppID: parseInt(this.visiId),
                  VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
                }
                this.sendAppoveMail(reqMail);
              }
              else {
                let reqMail = {
                  AppID: parseInt(this.visiId),
                  AppTypeID: 1
                }
                this.sendMail(reqMail);
              }
  
            }
            else{
            let reqMail={
              AppID:parseInt(this.visiId),
             VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
            }
            this.sendApproval(reqMail);
            }
            
            // let reqMail={
            //   AppID:parseInt(this.visiId),
            //  VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
            // }
            // this.sendApproval(reqMail);
             this.toastr.success('Appoinment Details Saved Successfully..!')
            this.router.navigate(['auth/list'])

            
          }
        }
        else if(res==0){
          this.toastr.error('Visitor is already added in blacklist..!')
        }
        else{
          this.toastr.error('Server Side Error..!')
        }

       
      
      }
    );
  }

  SaveCovisitor(data){
    this.dataservice.createRecord('Appointment/InsertCoVisitorEntry?UserID='+this.userId, data).subscribe((res) => {
      if (res === 1) {
        
        if( this.covisilen===this.covisiIndex)
        {
          this.toastr.success('Appoinment Details Saved Successfully..!')
          this.router.navigate(['auth/list'])
          if(this.visiCat==='Yes'){
            if (this.approvalLevel != 0) {
              let reqMail = {
                AppID: parseInt(this.visiId),
                VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
              }
              this.sendAppoveMail(reqMail);
            }
            else {
              let reqMail = {
                AppID: parseInt(this.visiId),
                AppTypeID: 1
              }
              this.sendMail(reqMail);
            }

          }
          else{
          let reqMail={
            AppID:parseInt(this.visiId),
           VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
          }
          this.sendApproval(reqMail);
          }
          
        }
      
        
      } else {
        this.toastr.error('Something Went wrong in covisitor details'   );
       
      }
    });
  }
  //////////////////mail 
  sendApproval(obj){
    this.dataservice.createRecord('Email/SendApprovalEmailApprovelAuthPerson?UserID='+this.userId,obj).subscribe(res=>{
      console.log(res)
      if(res==1){
       
        console.log("success")
      }
    } ,(err) => {
      console.log(err.error.text);
      if (err.status === 0) {
        this.toastr.error('Server Side Error');
      }
    })
  }
  sendMail(data){
    this.dataservice.createRecord('Email/SendVisitorEmailSMSConfirm',data).subscribe(res=>{
      console.log(res)
      if(res>0){
        // this.router.navigate(['auth/list'])

        console.log("success");
      }
    } ,(err) => {
      //// console.log(err.error.error);
     if (err.error.text == "OK") {
      console.log(err.error.text);
      }
      else{
        console.log(err.error.text);
        
      }
    })
  }
  sendAppoveMail(data){
    this.dataservice.createRecord('Email/SendApprovalEmailFirstLevel',data).subscribe(res=>{
      console.log(res)
      if(res==1){
        // this.router.navigate(['auth/list'])
        console.log("success")
      }
    } ,(err) => {
      console.log(err.error.text);
      if (err.status === 0) {
        this.toastr.error('Server Side Error');
      }
    })
  }



  ///////
  getMaleID(event){
    this.cogender=event.target.value;
  }
  getFemaleID(event){
    this.cogender=event.target.value;
  }
  // tslint:disable-next-line:typedef
  add() {
    const element = document.getElementById('txtval') as HTMLInputElement;
    const element1 = document.getElementById('txtval2') as HTMLInputElement;
   
    if (element.value == '' && element1.value == '') {
      this.toastr.error('Please Add Covisitor Name');
    }
    else if(this.cogender== '')
    {
      this.toastr.error('Please Add Gender');
    }
     else if (element1.value.length == 10) {
       this.add_Covisitor=1;
        this.covisitors.push({
          covisiName: element.value,
          covisiNumber: element1.value,
          gender:this.cogender
        });
        element.value = '';
        element1.value = '';
        this.covisitors;
      } else {
        this.toastr.error('Mobile Number Should be in 10 digit');
      }
    
  }
  // tslint:disable-next-line:typedef
  addCovisi() {
    this.showtable = true;
    if (this.covisitors.length <= 4) {
      this.add();
    } else {
      const element = document.getElementById('txtval') as HTMLInputElement;
      const element1 = document.getElementById('txtval2') as HTMLInputElement;
      const element2 = document.getElementById('txtval3') as HTMLInputElement;
      if (element) {
        element.disabled = true;
      }
      element1.disabled = true;
      element1.value = '';
      element.value = '';
      element2.value = '';
      document.getElementById("txtval3").innerHTML = element2.value;
    }
    // //console.log(this.covisitors)
  }
  // tslint:disable-next-line:typedef
  editArr(i) {
    // //console.log(i)
    this.showEdit = false;
    this.showUpdate = true;
    const selectData = this.covisitors[i];
    this.cid = i;
    const element = document.getElementById('txtval') as HTMLInputElement;
    const element1 = document.getElementById('txtval2') as HTMLInputElement;
    const element2 = document.getElementById('gender') as HTMLInputElement;
    const element3 = document.getElementById('fgender') as HTMLInputElement;
    element.value = selectData.covisiName;
    element1.value = selectData.covisiNumber;
    if(selectData.gender.trim()=='M'){
      element2.checked = true;
    }
    else{ 
      element3.checked = true;

    
  }
    // element2.value = selectData.gender;
    // //console.log(selectData)
  
  }
  // tslint:disable-next-line:typedef
  deleteArr(i) {
    // //console.log(i)
    this.covisitors.splice(i,1);
    // tslint:disable-next-line:no-unused-expression
    this.covisitors;
  }
  // tslint:disable-next-line:typedef
  updateCovisi() {
    const filterlist = [];
    const element = document.getElementById('txtval') as HTMLInputElement;
    const element2 = document.getElementById('txtval2') as HTMLInputElement;
    const data = {
      covisiName: element.value,
    };
    const data1 = {
      covisiNumber: element2.value,
    };
    const data2 ={
      gender:this.cogender
    };
    if (data.covisiName === '' && data1.covisiNumber === '' && data2.gender === '') {
      this.toastr.error('Please Add Covisitor Name');
    } else {
      // tslint:disable-next-line:variable-name
      const filter_List = [];
      const filtergender =[];
      filterlist.push(data.covisiName);
      filter_List.push(data1.covisiNumber);
      filtergender.push(data2.gender);
      this.covisitors[this.cid].covisiName = filterlist.toString();
      this.covisitors[this.cid].covisiNumber = filter_List.toString();
      this.covisitors[this.cid].gender = filtergender.toString();
      console.log(this.covisitors);
      
      element.value = '';
      element2.value = '';
      this.showUpdate = false;
      this.showEdit = true;
    }
  }
  // tslint:disable-next-line:typedef
  gotTo() {
    this.visitorDetail = false;
    this.appoinment = false;
    this.showList = true;
    
    const element = document.getElementById('profile-tab');
    element.classList.remove('active');
    const element1 = document.getElementById('contact-tab');
    element1.classList.remove('active');

  }
  // tslint:disable-next-line:typedef
  goToDetail() {
    this.visitorDetail = true;
    this.appoinment = false;
    this.showList = false;
    this.covisitor = false;
    this.bulkUpload = false;
   
    const element1 = document.getElementById('contact-tab');
    element1.classList.add('active');
    const element2 = document.getElementById('profile-tab');
    element2.classList.remove('active');
    const element3 = document.getElementById('appoinment-tab');
    element3.classList.remove('active');

  }
  // tslint:disable-next-line:typedef
  getDtDifference(value1, value2) {
    const d1 = new Date(value1);
    const d2 = new Date(value2);

    const diff = d2.getTime() - d1.getTime();

    this.daydiff = diff / (1000 * 60 * 60 * 24);
    if (this.daydiff === 0) {
      this.showTime = true;
     
    } else {
      this.showTime = false;
      // this.getConferenceDetailsP()
    }
    //console.log(this.daydiff);
  }
  // tslint:disable-next-line:typedef
  editVisitor(visiId,covisiId) {
    debugger
    this.covisiID=covisiId;
    this.dataservice .createRecord(
      'Appointment/GetAppointmentDeatilsByAppID?AppID='+ visiId+'&CovisiID='+covisiId,
      {}
    ).subscribe(
      (res) => {
        console.log('edited Data', res);
          this.filterlist = res;
          // empId

          if (this.filterlist.length !== 0) {
            this.visitorDetail = true;
            this.showList = false;
            this.empID=this.filterlist[0]?.empid;
          // this.empID=this.filterlist[0]?.empsrno
            this.VISIId=this.filterlist[0].visiID;
            this.approvalAuthority=this.filterlist[0].approvalRequired;
            if(this.approvalAuthority==="")
            {
              this.approvalAuthority=null
            }
            this.addAppointmentForm.controls.visitorName.setValue( this.filterlist[0]?.visiName);
            this.addAppointmentForm.controls.visiCatID.setValue(this.filterlist[0]?.visi_cat_id);
            this.addAppointmentForm.controls.companyName.setValue(this.filterlist[0]?.visiCompany);
            this.addAppointmentForm.controls.mobileNumber.setValue(this.filterlist[0]?.visiMobileNo);
            this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            this.addAppointmentForm.controls.autherityPerson.setValue(this.filterlist[0]?.approvPersonID);
            if(this.filterlist[0]?.visiAdd!='null')
            this.addAppointmentForm.controls.address.setValue(this.filterlist[0]?.visiAdd);
            let branchId=this.filterlist[0]?.branchID_visit;
            this.addAppointmentForm.controls.branch.setValue(branchId);
            if(this.filterlist[0]?.vehicleNo!='null')
            this.addAppointmentForm.controls.vehicleNumber.setValue(this.filterlist[0]?.vehicleNo);
            let gender=this.filterlist[0].gender.trim()
            if(gender=='M'){
              this.addAppointmentForm.controls.gender.setValue('M')
            }
            else{
            this.addAppointmentForm.controls.gender.setValue('F')
            }
            this.getConferenceDetails();
            var confID=this.filterlist[0]?.conferenceId
            this.addAppointmentForm.controls.conferenceId.setValue(confID);
            this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);
            this.addAppointmentForm.controls.purpose.setValue( this.filterlist[0]?.purpose_id);
            this.addAppointmentForm.controls.assets.setValue( this.filterlist[0]?.assets);
            // const text = this.filterlist[0]?.appDatefrom;
            // const dt = text?.split('T');
            // this.addAppointmentForm.controls.fromDt.setValue(dt[0]);
            // const text1 = this.filterlist[0]?.appDateTo;
            // const dt1 = text1.split('T');
            // this.addAppointmentForm.controls.toDt.setValue(dt1[0]);
            // if(this.status!=1){
            //   this.addAppointmentForm.controls.fromTime.setValue(this.currentTime);
            //   this.addAppointmentForm.controls.ToTime.setValue(this.nextTime);
            // }
            // else{
            //   const strTime = moment(this.filterlist[0].appTimefrom).format('HH:mm');
            //   const endTime = moment(this.filterlist[0].appTimeto).format('HH:mm');
            //   this.addAppointmentForm.controls.fromTime.setValue(strTime);
            //   this.addAppointmentForm.controls.ToTime.setValue(endTime);
            // }
           
          
            // this.appID=this.filterlist[0]?.appID;
            // this.from_Date=this.filterlist[0]?.appDatefrom;
            // let fdt=this.from_Date.split('T');
            // this.to_Date=this.filterlist[0]?.appDateTo;
            // let tDt=this.to_Date.split('T');
            // let strDt=fdt[0];
            // let endDt=tDt[0]
            // this.getDtDifference(strDt,endDt);
            // if(strDt==endDt && this.daydiff === 0){
            //   this.showTime=true;
            // }
            // else{
            //   this.showTime=false;
            // }

            // new pratik
            const text = this.filterlist[0]?.appDatefrom;
const dt = text?.split('T');
const currentDate = new Date();

if (new Date(dt[0]) < currentDate) {
  this.addAppointmentForm.controls.fromDt.setValue(this.datePipe.transform(currentDate, 'yyyy-MM-dd'));
} else {
  this.addAppointmentForm.controls.fromDt.setValue(dt[0]);
}

const text1 = this.filterlist[0]?.appDateTo;
const dt1 = text1?.split('T');

if (new Date(dt1[0]) < currentDate) {
  this.addAppointmentForm.controls.toDt.setValue(this.datePipe.transform(currentDate, 'yyyy-MM-dd'));
} else {
  this.addAppointmentForm.controls.toDt.setValue(dt1[0]);
}

if(this.status != 1){
  this.addAppointmentForm.controls.fromTime.setValue(this.currentTime);
  this.addAppointmentForm.controls.ToTime.setValue(this.nextTime);
} else {
  const strTime = moment(this.filterlist[0].appTimefrom).format('HH:mm');
  const endTime = moment(this.filterlist[0].appTimeto).format('HH:mm');
  
  if (new Date(this.from_Date + 'T' + strTime) < currentDate) {
    this.addAppointmentForm.controls.fromTime.setValue(this.datePipe.transform(currentDate, 'HH:mm'));
  } else {
    this.addAppointmentForm.controls.fromTime.setValue(strTime);
  }

  if (new Date(this.to_Date + 'T' + endTime) < currentDate) {
    this.addAppointmentForm.controls.ToTime.setValue(this.datePipe.transform(currentDate, 'HH:mm'));
  } else {
    this.addAppointmentForm.controls.ToTime.setValue(endTime);
  }
}

this.appID = this.filterlist[0]?.appID;
this.from_Date = this.filterlist[0]?.appDatefrom;
let fdt = this.from_Date.split('T');
this.to_Date = this.filterlist[0]?.appDateTo;
let tDt = this.to_Date.split('T');
let strDt = fdt[0];
let endDt = tDt[0];

this.getDtDifference(strDt, endDt);

if(strDt == endDt && this.daydiff === 0) {
  this.showTime = true;
} else {
  this.showTime = false;
}

            // new pratik
          
            if (this.roleName === 'Admin' )
            {
              this.addAppointmentForm.controls.empId.setValue(this.empno);
              this.addAppointmentForm.controls.branch.setValue(this.branch_ID)
            }
            else{
              // this.addAppointmentForm.value.branch 
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            var canteenF=this.filterlist[0].canteenFoodAllow.trim();
            if(canteenF==='Y')
            {
              this.addAppointmentForm.controls.canteenFood.setValue(true)
            }
            else{
              this.addAppointmentForm.controls.canteenFood.setValue(false)
              
            }
         
            var selectdata=this.filterlist[0].covisitor;
            var selectData=this.filterlist.filter(item=>item.visiName==selectdata[0]?.covisiName)
            console.log(selectData);
            
            this.editedCovisi=selectdata.length;
         
            
           
          }

        

        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
        }
      );

  }
  addCovisiApi(){
    if (
      this.addAppointmentForm.value.visitorName === '' ||
      this.addAppointmentForm.value.companyName === '' ||
      this.addAppointmentForm.value.mobileNumber === '' ||
      this.addAppointmentForm.value.visiCatID === '' ||
      this.addAppointmentForm.value.gender ===''
      // this.addAppointmentForm.value.visitorEmail === ''
    ) {
      this.toastr.error('You need to add visitor details first');
    }
    else{
      this.dataservice.createRecord('Appointment/GetAppointmentCovisitorDeatilsByAppID?AppID='+this.appID+'&CovisiID='+this.covisiID,{}).subscribe(res=>{
        this.covisitors=res;
        this.covisitor = true;
        this.visitorDetail = false;
         this.covisitors.filter(item=>{
                if(item.covisiid)
                {
                  item['covisiName']=item.covisiName;
                  item['covisiNumber']=item.mobileNo;
                  return true;
                }
              })
      
  
        console.log("GJFGJFJHFJHFJH",this.covisitors);
        
      })
    } 
   
  }
  dateValidate1(dt1,dt2){
    let todaydt=new Date();
    const today=this.datePipe.transform(todaydt,'yyyy-MM-dd');
    let fromdt=new Date(dt1);
    let toDt=new Date(dt2);
    const date1=this.datePipe.transform(fromdt,'yyyy-MM-dd');
    const date2=this.datePipe.transform(toDt,'yyyy-MM-dd');
    if(dt1<today){
      this.addAppointmentForm.controls['fromDt'].setValue('');
      // this.addAppointmentForm.controls['toDt'].setValue('');
    this.toastr.error('Form Date is Invalid');
    }
    else if(dt2<today){
      this.addAppointmentForm.controls['toDt'].setValue('');
      this.toastr.error('To date is invalid');
    }
    else if(date1>date2){
      this.addAppointmentForm.controls['fromDt'].setValue('');
      this.addAppointmentForm.controls['toDt'].setValue('');
      this.toastr.error('Invalid Date');
     }
    else{
      this.getTime( this.addAppointmentForm.value.fromTime)
      this.getTime2( this.addAppointmentForm.value.ToTime)
      let currentTm=this.getCurrent();

      if (this.hours1 < this.hours2){
        this.updateData();
      }
      else if(this.hours1===this.hours2 && this.min1<this.min2)
      {
        this.updateData();

      }
      else{
        this.toastr.error('Invalid Time Range..!');
      }
     
    }
  }
  Update() {
    if (
      this.addAppointmentForm.value.department === '' ||
      this.addAppointmentForm.value.branch === '' ||
      this.addAppointmentForm.value.purpose === '' ||
      this.addAppointmentForm.value.fromDt === '' ||
      this.addAppointmentForm.value.toDt === '' ||
      this.addAppointmentForm.value.visiCatID === '' ||
      this.addAppointmentForm.value.empId === ''
    ) {
      this.toastr.error('Please fill all required field');
    }
    else{
      this.dateValidate1( this.addAppointmentForm.value.fromDt,this.addAppointmentForm.value.toDt);
   
    }
  
   
  }
  updateData()
  {
    if(this.roleName == 'Admin'){
      var empID:any = this.addAppointmentForm.value.empId;
      var branchId:any=this.addAppointmentForm.value.branch;
    }
    else{
      var empID:any = this.empno;
      var branchId:any = this.branch_ID;
    }
    const form = new FormData();
    const mobNo: any = parseInt(this.addAppointmentForm.value.mobileNumber);
    const address: string =this.addAppointmentForm.value.address === ''? null:this.addAppointmentForm.value.address;
    const designation: string =this.addAppointmentForm.value.designation === ''? null:this.addAppointmentForm.value.designation;
    const vehicleNo: string =this.addAppointmentForm.value.vehicleNumber === ''?null:this.addAppointmentForm.value.vehicleNumber;
    const Assets: string =this.addAppointmentForm.value.assets === ''? null:this.addAppointmentForm.value.assets;
    if (this.addAppointmentForm.value.fromTime != null) {
      const strTime = this.addAppointmentForm.value.fromTime + ':' + '00';
      this.frtime = this.todayDt + 'T' + strTime;
    } 
    else {
      this.frtime = this.todayDt + 'T00:00:00';
    }
    if (this.addAppointmentForm.value.ToTime != null) {
      const endTime = this.addAppointmentForm.value.ToTime + ':' + '00';
      this.toTm = this.todayDt + 'T' + endTime;
    } else {
      this.toTm = this.todayDt + 'T00:00:00';
    }
    if(this.visiCat==='Yes'){
      this.addAppointmentForm.value.autherityPerson=0
    }
    form.append('AppID', this.appID); // Visiid// Visiid
    form.append('VisiName', this.addAppointmentForm.value.visitorName); // VisiName
    form.append('VisiCompany', this.addAppointmentForm.value.companyName); // VisiCompany
    form.append('VisiAdd', address); // VisiAdd
    form.append('VisiMobileNo', mobNo); // VisiMobileNo
    form.append('VisiEmailID', this.addAppointmentForm.value.visitorEmail==''?null:this.addAppointmentForm.value.visitorEmail); // VisiEmailID
    form.append('VisiDesigName', designation); // VisiDesigName
    form.append('VehicleNo', vehicleNo); // VehicleNo
    form.append('Empid', empID); // Empid
    form.append('Visi_cat_id', this.addAppointmentForm.value.visiCatID); // Visi_cat_id
    form.append('BranchID_visit', branchId); // BranchID_visit
    form.append('Deptid_visit', this.addAppointmentForm.value.department); // Deptid_visit
    form.append('Purpose_id', this.addAppointmentForm.value.purpose); // Purpose_id
    form.append('AppDatefrom',this.addAppointmentForm.value.fromDt + 'T00:00:00'); // AppDatefrom
    form.append('AppDateTo', this.addAppointmentForm.value.toDt + 'T00:00:00'); // AppDateTo
    form.append('AppTimefrom', this.frtime); // AppTimefrom
    form.append('AppTimeto', this.toTm); // AppTimeto
    form.append('Assets',Assets); // Assets
    form.append('AppTypeID',' 1'); // AppTypeId
    form.append('Gender',this.addAppointmentForm.value.gender);
    form.append('CanteenFoodAllow',this.allowedFood);
    form.append('ConferenceId',this.addAppointmentForm.value.conferenceId);//ApprovalRequired
    form.append('ApprovalRequired',this.approvalAuthority);
    form.append('ApprovPersonID',this.addAppointmentForm.value.autherityPerson);
    // ApprovPersonID:this.addAppointmentForm.value.autherityPerson
    this.dataservice.createRecord('Appointment/UpdateVisitorDetails', form).subscribe((res) => {
          if (res === 1) {
            let reqMail={
              AppID:this.appID
            }
            this.sendMail(reqMail);
            if(this.covisitors.length>0){
              let reqMail={
                AppID:parseInt(this.appID),
               VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
              }
              this.sendApproval(reqMail);
  
              this.updateCovisitor(this.VISIId)
            }
            else{
              let reqMail={
                AppID:parseInt(this.appID),
               VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
              }
              this.sendApproval(reqMail);
              this.router.navigate(['auth/list']);
              // this.toastr.success('update data successfully');
            }
    
            this.toastr.success('Appoinment Details Saved Successfully..!');
            // if( this.add_Covisitor==1){
            //   for (let i = 0; i < this.covisitors.length; i++) {
            //     const data = {
            //       Command: 'BIND',
            //       CoVisiName: this.covisitors[i].covisiName,
            //       VisiID: this.VISIId,
            //       MobileNo:this.covisitors[i].covisiNumber,
            //       Gender:this.covisitors[i].gender
            //     };
            //     this.dataservice.createRecord('Appointment/InsertCoVisitorEntry', data).subscribe((res) => {
            //         if (res === 1) {
                    
            //           location.reload();
            //           this.toastr.success('Appoinment Details Saved Successfully..!'   );
                     
            //           //console.log('success');
                      
            //         } else {
            //           //console.log('Not success');
            //         }
            //       });
              
            //     }
            // }
            // else{
            //   this.updateCovisitor(this.VISIId)
            // }
           
          }
          else if(res==0){
            this.toastr.error('visitor already add in blacklist');
          }
           else {
            this.toastr.error('Server Side Error');
          }
        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
          }
          else if(err.status === 400){
            this.toastr.error('Please Fill All Required Fields');
          }
        }
      );
  }
 

  // tslint:disable-next-line:typedef
  goToBulkUpload() {
    this.bulkUpload = true; 
  
 
    const element = document.getElementById('appoinment-tab');
    element.classList.add('active');
    const element2 = document.getElementById('profile-tab');
    element2.classList.remove('active');
    const element1 = document.getElementById('contact-tab');
    element1.classList.remove('active');    
    // const element3 = document.getElementById('meeting-tab');
    // element3.classList.remove('active');
  }
  incomingfile(event) {
    this.file_emp = event.target.files[0];
    this.filnm = this.file_emp?.name;
    //  //console.log(this.filecadet);
    const fileReader = new FileReader();
    fileReader.onload = (e) => {
                    this.arrayBuffer = fileReader.result;
                    const data = new Uint8Array(this.arrayBuffer);
                    const arr = new Array();
                    for (let i = 0; i !== data.length; ++i) { arr[i] = String.fromCharCode(data[i]); }
                    const bstr = arr.join('');
                    const workbook = XLSX.read(bstr, {
                            type: 'binary'
                    });
                    // tslint:disable-next-line:variable-name
                    const first_sheet_name = workbook.SheetNames[0];
                    const worksheet = workbook.Sheets[first_sheet_name];
                    this.excelData = XLSX.utils.sheet_to_json(worksheet, {
                      raw: true
              });
              this.excelData.filter(m=>{
                if(m){
                  m['dates']=this.getDate(m.AppDatefrom);
                }
              })
             const obj={
               dates:[]
             }
            //  for(let i=0;i<this.excelData.length;i++){
            //    obj.dates.push(this.excelData[i].dates)
            //  }
            //   console.log(obj.dates);
            //  this.sizeArr=this.checkBackDate(obj.dates);
            //    console.log("arr size", this.sizeArr);


            for (let i = 0; i < this.excelData.length; i++) {
              // Skip the 0th index
              if (i === 0) {
                continue;
              }
              obj.dates.push(this.excelData[i].dates);
            }
            console.log(obj.dates);
            
            // Check for backdated entries
            this.sizeArr = this.checkBackDate(obj.dates);
            console.log("arr size", this.sizeArr);
            
   
              //console.log("excel data ",this.excelData)
    }
    fileReader.readAsArrayBuffer(this.file_emp);
}
// checkBackDate(arr){
//   let today=new Date();
//   let todayDt=this.datePipe.transform(today,'yyyy-MM-dd')
//   const arr1=
//   {
//     extraDates:[]
//   };
//   for(let i=0;i<arr.length;i++){
//     if(arr[i]<todayDt){
//       arr1.extraDates.push(arr[i])
//     } 
//   }
//   return arr1.extraDates.length;
// }

checkBackDate(arr) {
  debugger
  let today = new Date();
  let todayDt = this.datePipe.transform(today, 'yyyy-MM-dd'); // Standardize today’s date
  const arr1 = {
    extraDates: []
  };

  for (let i = 0; i < arr.length; i++) {
    // Parse each Excel date to the correct format
    let formattedDate = this.datePipe.transform(new Date(arr[i]), 'yyyy-MM-dd');
    if (formattedDate < todayDt) {
      arr1.extraDates.push(arr[i]);
    }
  }
  return arr1.extraDates.length;
}


// Function to convert Excel decimal time to 'YYYY-MM-DDTHH:mm:ss' format
convertExcelTimeToDateTime(excelTime: number): string {
  if (!excelTime) return ''; // Handle invalid values

  const totalSeconds = Math.round(excelTime * 24 * 60 * 60); // Convert fraction to total seconds in a day
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  // return `${date}T${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
  return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
}

// Utility function to pad single digits with leading zero
pad(num: number): string {
  return num.toString().padStart(2, '0');
}


//   uploadVisitor(){
//  debugger
//     let data = [];
//     // data = this.excelData.splice(1);
//        data = this.excelData
//      // Find index of the first occurrence of "John Smith"
//      const index = data.findIndex(item => item.VisitorName === "John Smith");
        
//      // Splice only if "John Smith" is found
//      if (index !== -1) {
//        data.splice(index, 1);
//      }
//     data.filter(item => {
//       item.Empid = parseInt(this.Empid);
//       item.AppDatefrom=this.getDate1(item.AppDatefrom);
//     })
//     console.log(data);
//     if(parseInt(this.sizeArr)>0){
//       this.toastr.error('You have entered back dates in excel');
//      }
//     else{
//       this.dataservice.createRecord('Appointment/InsertVisitorBulkUpload', data).subscribe(res => {

//       },
//         (err) => {
//           if (err.error.text == "OK") {
//             console.log(err.error.text);
//             this.toastr.success('Visitor bulk upload Sucessfully..!');
//             this.dataservice.load();
//           }
//           else if (err.status === 0) {
//             this.toastr.error('Server Side Error');
//           }
//           else if(err.status === 400){
//             this.toastr.error('Error in excel file');
//           }
//           else {
//             return null;
//           }
//         }
//       );
//     }  
  
 
//   }


UploadBulk(){

  if(this.roleName=="Admin" && (this.selectedBranch=="" || this.selectedBranch==null || this.selectedBranch==undefined)){
  this.toastr.error("Please select Branch...!")
  }




  else if(this.roleName=="BranchAdmin"){
    if( this.filnm=="" || this.filnm==null || this.filnm==undefined){
      this.toastr.error("Please Upload Excel...!")
    }
    else{
      this.uploadVisitor() 
    }
  
  }
  else{
    if( this.filnm=="" || this.filnm==null || this.filnm==undefined){
      this.toastr.error("Please Upload Excel...!")
    }
    else{
      this.uploadVisitor() 
    }
   
  }
}

uploadVisitor() {
  debugger;
  let data = [];
  data = this.excelData; // Getting Excel data

  // Remove first row if "John Smith" is present
  const index = data.findIndex(item => item.VisitorName === "John Smith");
  if (index !== -1) {
    data.splice(index, 1);
  }

  // Check if data is empty or undefined
if (!data || data.length == 0) {
  this.toastr.error("Please fill valid Excel data", "Error");
  return; // Stop further execution
}
  else{
    if(this.roleName=="Admin"){
      this.Mainbranch=this.selectedBranch
    }
    else{
      this.Mainbranch=this.SessionbranchID
    }
    // Process each record and apply necessary conversions
    data = data.map(item => {
      return {
        ...item,
        Empid: parseInt(this.Empid),  // Convert Empid to integer
        AppDatefrom: this.getDate1(item.AppDatefrom),  // Convert date
        MeetingStartTime: this.convertExcelTimeToDateTime(item.MeetingStartTime), // Convert time
        MeetingEndTime: this.convertExcelTimeToDateTime(item.MeetingEndTime), // Convert time
  
        branch: this.Mainbranch,
        // VisitorMobileNo:(item.VisitorMobileNo?item.VisitorMobileNo:null)
        VisitorMobileNo:parseInt(item.VisitorMobileNo?item.VisitorMobileNo:'0')
      };
    });
  
    console.log(data); // Check formatted data
  
    if (parseInt(this.sizeArr) > 0) {
      this.toastr.error('Backdates are not allowed when uploading appointments in bulk.');
    } else {
      this.dataservice.createRecord('Appointment/InsertVisitorBulkUpload', data).subscribe(
        res => {},
        err => {
          if (err.error.text === "OK") {
            console.log(err.error.text);
            this.toastr.success('Visitor bulk upload Successfully..!');
            this.dataservice.load();
          }
          else if(err.error.text !="OK"){
            this.toastr.error(err.error.text);
          }
          
          else if (err.status === 0) {
            this.toastr.error('Server Side Error');
          } else if (err.status === 400) {
            this.toastr.error('Error in excel file');
          } else {
            return null;
          }
        }
      );
    }
  }
 
}


//  getDate(dt){
//   var f_Date=new Date(Math.round((dt- 25569)*86400*1000));
//   let date=new Date(f_Date);
//   const dt1=this.datePipe.transform(date,'yyyy-MM-dd')
//   return dt1;
//  }


 getDate(dt: any) {
  if (!dt || isNaN(dt)) {
    console.error("Invalid date input:", dt);
    this.toastr.error("Invalid Date,Please enter AppDatefrom")
    return null;
  }

  // Convert Excel date to JavaScript date
  let f_Date = new Date(Math.round((dt - 25569) * 86400 * 1000));

  // Check if f_Date is valid
  if (isNaN(f_Date.getTime())) {
    console.error("Invalid converted date:", f_Date);
    return null;
  }

  // Format the date
  return this.datePipe.transform(f_Date, 'yyyy-MM-dd');
}


 getDate1(dt: any): string {
  // Check if the date is in Excel serial format or string format
  if (typeof dt === 'number') {
    // Excel serial date conversion
    const f_Date = new Date(Math.round((dt - 25569) * 86400 * 1000));
    const formattedDate = this.datePipe.transform(f_Date, 'yyyy-MM-dd');
    return formattedDate!;
  } else if (typeof dt === 'string') {
    // Parse the date string assuming MM-dd-yyyy format
    const [month, day, year] = dt.split('-').map((val) => parseInt(val));
    const parsedDate = new Date(year, month - 1, day);
    const formattedDate = this.datePipe.transform(parsedDate, 'yyyy-MM-dd');
    return formattedDate!;
  } else {
    throw new Error('Invalid date format');
  }
}

 Cancel(){
  this.router.navigate(['auth/list'])
}
checkClick(event){
  if(event.target.checked)
  {
    this.allowedFood='Y';
  console.log( event.target.checked);

  }
  else{
    this.allowedFood='N';
    console.log( this.allowedFood);
  }
  
}

updateCovisitor(id){
  console.log(this.covisitors);
  
  for(let i=0;this.covisitors.length;i++){
    const covisi=this.covisitors[i].covisiid===undefined?0:this.covisitors[i].covisiid;
    const form = new FormData();
    form.append('VisiID', id); 
    form.append('Covisiid', covisi); 
    form.append('CoVisiName', this.covisitors[i].covisiName); 
    form.append('Gender', this.covisitors[i].gender); 
    form.append('mobileNo', this.covisitors[i].covisiNumber); 
    this.dataservice.createRecord('Appointment/UpdateCoVisitorDetails', form).subscribe(res => {
      if(res==1){
        console.log("success");
        this.router.navigate(['auth/list']);
      }
      else{
        console.log("not success");
      }
    })
  }

}

  // console.log(formArray);
  // console.log(this.reportForm.value.deptID)

  selectMobile(event){
    let MobileNo=event.target.value;
    // this.checkMobile(MobileNo)

  }

   
  goBack() {
    this.router.navigate(['auth/list']);

  }

    // Trigger the hidden file input when the image is clicked
    triggerFileInput(): void {
      this.fileInput.nativeElement.click();
    }


    selectBranch1(event:any) {
      debugger
      this.selectedBranch=event.target.value
  
      // this.getConferenceDetails1(this.selectedBranch);
      // this.getDepartmentList1(this.selectedBranch)
      // this.getAccessPointList1(this.selectedBranch)
      
    }


}
