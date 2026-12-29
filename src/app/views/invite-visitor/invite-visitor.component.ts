  import { Component, DebugElement, ElementRef, OnInit, OnDestroy, Renderer2, ViewChild } from '@angular/core';
  import html2canvas from 'html2canvas';
  import {
    FormArray,
    FormBuilder,
    FormControl,
    FormGroup,
    Validators,
  } from '@angular/forms';
  import { ToastrConfig, ToastrService } from 'ngx-toastr';
  import { DataService } from 'src/app/services/data.service';
  import { delay, first, finalize } from 'rxjs/operators';
  import { ActivatedRoute, Router } from '@angular/router';
  import { DatePipe } from '@angular/common';
  import * as moment from 'moment';
  import * as XLSX from 'xlsx';
  import { Observable, Subject } from 'rxjs';
  import { NgxSpinnerService } from 'ngx-spinner';
  import { event } from 'jquery';
  // import { ImageService } from '../firebaseto64.service';
  import * as forge from 'node-forge';
  import { UserService } from 'src/app/services/user.service';
  declare var bootstrap: any; // declare Bootstrap for TypeScript
  import { WebcamImage, WebcamInitError, WebcamComponent } from 'ngx-webcam';
  import * as faceapi from 'face-api.js';

  @Component({
    selector: 'app-invite-visitor',
    templateUrl: './invite-visitor.component.html',
    styleUrls: ['./invite-visitor.component.css']
  })
  export class InviteVisitorComponent implements OnInit, OnDestroy {

    @ViewChild('fileInput') fileInput!: ElementRef;
    @ViewChild('branch') branch!: ElementRef;
    @ViewChild('CovisifileInput') CovisifileInput!: ElementRef;
    @ViewChild(WebcamComponent) webcamComponentRef?: WebcamComponent;


    validationMessage: string = '';
    empID: any;
    meetingId: any;
    branchID: any;
    from_Date: any;
    to_Date: any;
    min1: number;
    hours1: number;
    min2: number;
    hours2: number;
    allowedFood = 'N';
    cogender: any = 'M';
    add_Covisitor: number;
    numExist: any;
    approvalAuthority: any;
    visiCat;
    userId: string;
    image1: any;
    IDproff: any;
    covisifile_emp: any;
    covisifilnm: any;
    Gatelist: any;
    AccessList: any;
    Co_IDProofImage: string;
    getIdproofvalue: any;
    uploadImage: string;
    uploadImage1: any;
    getWhatsupImage: string;
    VisiName: any;
    selectedEmployeeName: any;
    compName: string;
    fromTime: string;
    toTime: string;
    getfromDate: string;
    getfromTime: string;
    gettoTime: string;
    getToDate: any;
    formattedDate: any;
    formattedYear: any;
    daySuffix: string;
    formattedFromTime: string;
    formattedToTime: string;
    selectedEmployeeName1: any;
    getHostNameData: any;
    getAppTypeId: number;
    unScheduledApproval: any;
    Covisiresult: any;
    ApprovalSettingList: any;
    noApproval: any;
    employeeApproval: any;
    categoryApproval: any;
    DonstShow: boolean = false
    HostMasterList: any;
    FileName: any;
    Content: any;
    ApprovalSend: any;
    unScheduledApproval1: any;
    tenant: string;
    isButtonDisabled: boolean = false;
    selectedIDProof: any;
    covisiNewImage: any;
    StoreDeptid: any;
    idProofInput: HTMLInputElement;
    idProofInputValue: any;
    BlackUserData: any;
    deptName: any;
    SessionbranchID: string;
    deptID: any;
    CovisiBlack: boolean = false;
    getHostIdUpdate: any;
    idProofImage: any;
    validationMessage1: string;
    showcovisiImage: boolean = false;
    selectedBranch: any;
    CovisiNumber: any;
    ApprovalAutherityselectedValue: string;
    filterlist1: any;
    createdFromBulk: any;
    filterInDate: any;
    autherityList1: any;
    idProofNumberValue: any;
    view: any;
    idProofName: string;
    userIdAsHost: any;
    isChecked: boolean = false;
    consentAccepted: boolean = false;
    newuserId: any;
    visitorPhoto: string = '';          // base64 data URL sent to API
    cameraError: string = '';
    dateError: string = '';
    timeError: string = '';
    isSubmitting: boolean = false;
    // with your other fields
    isDetecting = false;
    private modelsLoaded = false;
    private faceDetectionReady = false;     // true once face-api models load successfully
    private faceDetectionTimer: any = null;
    multipleFacesDetected = false;          // more than one face currently in frame
    noFaceDetected = false;                 // no face currently in frame
    private readonly FACE_MODEL_URL = 'assets/models';   // relative path: works under any deployed base href
    public videoOptions: MediaTrackConstraints = {
      width: { ideal: 640 },
      height: { ideal: 480 },
      facingMode: 'user'                // front camera on mobile
    };
    constructor(
      private fb: FormBuilder,
      private dataservice: DataService,
      public toastr: ToastrService,
      private router: Router,
      private datePipe: DatePipe,
      private renderer: Renderer2,
      private activatedRoute: ActivatedRoute,
      private spinner: NgxSpinnerService,
      public userService: UserService,
      // private imageService: ImageService
    ) {

      // new get params

      // this.activatedRoute.queryParams.subscribe((params) => {
      //   const userId = params['UserID'];
      //   console.log('✅ UserID:', userId);
      // });
      debugger
      this.activatedRoute.queryParams.subscribe(params => {
        const userId = params['UserID'];
        console.log('UserID:', userId);
        this.userIdAsHost = userId;

        if (userId) {
          // Do something with the userId, like fetch data or redirect
          // Example: Redirect to a user details page
          this.router.navigate(['/auth/list'], { queryParams: { UserID: userId } });
        }
      });



      // new get params

      this.userId = sessionStorage.getItem('emp');
      this.tenant = sessionStorage.getItem('tenant');

      console.log("this JJJJJJJJ tenant", this.tenant)
      this.getVisiCategoryCheck();
      this.getApprovalSettingList()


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
    excelData = [];
    approvalLevel;
    VISIId;
    status;
    sizeArr;
    autherityList = [];
    covisiID;
    editedCovisi = 0;
    covisiIndex;
    covisilen;
    branch_ID;
    branchName;
    strCam = true;
    capturePic = false;
    onCamera = false;
    web_Image = false;

    img2: Blob;


    // encrypt key

    publicKey: string = `-----BEGIN PUBLIC KEY-----
    MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAskgPKBcNpz71mi4NSYa5
    mazJrO0WZim7T2yy7qPxk2NqQE7OmWWakLJcaeUYnI0kO3yC57vck66RPCjKxWuW
    SGZ7dHXe0bWb5IXjcT4mNdnUIalR+lV8czsoH/wDUvkQdG1SJ+IxzW64WvoaCRZ+
    /4wBF2cSUh9oLwGEXiodUJ9oJXFZVPKGCEjPcBI0vC2ADBRmVQ1sKsZg8zbHN+gu
    U9rPLFzN4YNrCnEsSezVw/W1FKVS8J/Xx4HSSg7AyVwniz8eHi0e3a8VzFg+H09I
    5wK+w39sjDYfAdnJUkr6PjtSbN4/Sg/NMkKB2Ngn8oj7LCfe/7RNqIdiS+dQuSFg
    eQIDAQAB
    -----END PUBLIC KEY-----`
    // encrypt key


    // decrypted value

    privateKey: string = ` -----BEGIN RSA PRIVATE KEY-----
  MIIEpAIBAAKCAQEAskgPKBcNpz71mi4NSYa5mazJrO0WZim7T2yy7qPxk2NqQE7O
  mWWakLJcaeUYnI0kO3yC57vck66RPCjKxWuWSGZ7dHXe0bWb5IXjcT4mNdnUIalR
  +lV8czsoH/wDUvkQdG1SJ+IxzW64WvoaCRZ+/4wBF2cSUh9oLwGEXiodUJ9oJXFZ
  VPKGCEjPcBI0vC2ADBRmVQ1sKsZg8zbHN+guU9rPLFzN4YNrCnEsSezVw/W1FKVS
  8J/Xx4HSSg7AyVwniz8eHi0e3a8VzFg+H09I5wK+w39sjDYfAdnJUkr6PjtSbN4/
  Sg/NMkKB2Ngn8oj7LCfe/7RNqIdiS+dQuSFgeQIDAQABAoIBAQCtAyEyVqz5UTAn
  n+llIUmcyQIuvyatnnIYcfRzgsY9soy6O8BjPSbypSTp31ozEwXGdN7U5Ir7Br4L
  E8s0K2R8fnfwXTMPcJ8I9qXyj82lFO+4ewkDV1KewRn/cCIJs4s0caL48ZpDMt/V
  6kC58QruFIA6pdwxtij09RPwDg7E3U1MrL9PqgGXXQcAwtboP7gHs2ac+0b6CwV0
  Cyev09Xpni3ID0iKX8yKsxi6wOh+2O4Mz8B3R2gIXq7Gzw8oeho0nSBD19B7fWs+
  w4vFlHIl57zbeISQK10cvvJ8BB4byy/bn5V2O2lESgU10d48csD5IUcjdV4/yuFx
  vI8S9vfBAoGBAOqbw03WXnhZQu8O7Gos8P7lrBi3eYdF45hHAfWbK5ub6O7fC0kQ
  FYZqO0AR7oEAzuApWP0uGxQFALZ0QPyFZbpnKinE9T9a4M5AaP1Ex8WmeWbto96b
  md6jVRXKXz24x5GDk+UdF7PJF91DufpUB5ZaO/AXpB9/3R9BDu7JHTjzAoGBAMKJ
  grfZmyH3B9Cslnb8HUSlbXZQ/tnLoc3DpXnaENpYKWz/FMjqxTHuVRRqH86tYL33
  /ow3UCaN3EYgIguoVC+DTbzk3/I9IXXeDXrocH1qCUy+x6dohzPoKZMoILLs+VeF
  eAJfIptgVIfcD5teKdEY4lYPbV0m47Q2ET8pgNvjAoGADWgDPBJw6Y2oPoLqzZJt
  3xL+x5bMcgdzXwNHwGIylrzNDcFfIrixkjHF2v5rU6HZMIQMWsNktrsmdEamZAe3
  bXRxu1tO7GTkDcUuerKQe+HsdA5GW/UmUMuilBExahSCCvWq4N/Nt+9Y1sMFAKIG
  oPfdDvY64bXry9pq4QhLDDMCgYAGs9ovH24641n/lJKyksknXlPBKdU+B8gRYNZI
  tnyyKSt0N+2tZnlY2Q9RXr6tzkdxBCRfDGDUkzqtp9nEcQ5FfM6m3XPh0r1eZEIu
  o+eMSqT7Ye9bEzzlSvBzw4Qs5gFJRK331vNISy9eZvSas8nZDHRv5qQr+3UI9nvt
  oy5vZQKBgQCK5z2IeL1NFd5OuJaR07Y+xwO7IOiZ+nn+fXWYkZ4bD08Dg0ACnd/w
  OcS+2fU2/IIuXnhT/f5M5r0AJI1lG/V8TBo4gxN2dm7yBLgczbK3u+tex+pEnfEZ
  qxAE0159q3iGvU5nmtX6VC0Z/IJIUCVgiEMwoKct0T5eOV2iQf5PaQ==
  -----END RSA PRIVATE KEY-----`

    DecryptedValue: any;
    // decrypted value

    // tslint:disable-next-line:variable-name
    validation_messages = {
      visitorName: [
        {
          type: 'required',
          message: 'Visitor name is required.',
        },
        {
          type: 'pattern',
          message: 'Visitor name must  only String',
        },
      ],
      companyName: [
        {
          type: 'required',
          message: 'company Name is required.',
        },
        {
          type: 'pattern',
          message: ' company Name must only String',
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
        {
          type: 'pattern',
          message: 'Please enter Valid Contact No.',
        },
      ],
      gender: [
        {
          type: 'required',
          message: 'Gender is required.',
        },

      ],
      visiCatID: [
        {
          type: 'required',
          message: 'Category is required.',
        },
      ],
      purpose: [
        {
          type: 'required',
          message: 'Purpose of visit is required.',
        },
      ],
      department: [
        {
          type: 'required',
          message: 'Department of visit is required.',
        },
      ],
      branch: [
        {
          type: 'required',
          message: 'Branch of visit is required.',
        },
      ],
      empId: [
        {
          type: 'required',
          message: 'HostName of visit is required.',
        },
      ],
      idProof: [
        {
          type: 'required',
          message: 'ID Proof Type is required.',
        },
      ],
      //   vehicleNumber: [
      //   { type: 'pattern', message: 'Invalid format! Use MH12GH1234 (2 letters, 2 numbers, 2 letters, 4 numbers).' }
      // ]


    };
    // tslint:disable-next-line:typedef
    ngOnInit() {

      // new get params

      // this.activatedRoute.queryParams.subscribe((params) => {
      //   const userId = params['UserID'];
      //   console.log('✅ UserID:', userId);
      // });

      this.activatedRoute.queryParams.subscribe(params => {
        const userId = params['UserID'];
        console.log('UserID:', userId);

        if (userId) {
          // Do something with the userId, like fetch data or redirect
          // Example: Redirect to a user details page
          this.router.navigate(['/auth/list'], { queryParams: { UserID: userId } });
        }
      });

      // new get params

      // load face-api models in the background so the camera's multi-face check
      // is ready by the time the visitor opens the camera; failures are non-fatal.
      this.loadFaceModels();

      // tslint:disable-next-line:prefer-const
      debugger
      this.status = this.activatedRoute.snapshot.paramMap.get('status');
      this.view = this.activatedRoute.snapshot.paramMap.get('view');

      let element = document.getElementById('contact-tab');
      element.classList.add('active');
      const today = new Date();
      this.todayDt = this.datePipe.transform(today, 'yyyy-MM-dd');
      this.appID = this.activatedRoute.snapshot.paramMap.get('id');
      this.covisiID = this.activatedRoute.snapshot.paramMap.get('covisiId');


      this.empno = sessionStorage.getItem('emp');
      this.SessionbranchID = sessionStorage.getItem('SessionbranchID')


      this.roleName = sessionStorage.getItem('userRoles');
      this.empName = sessionStorage.getItem('empName');
      this.compName = sessionStorage.getItem('compName');

      // sessionStorage.setItem('compName',this.compName)
      console.log(this.empName)


      this.currentTime = moment().format('HH:mm');
      //console.log(this.currentTime);
      const nextHr = this.getAddOneHour(this.currentTime);
      const nextMin = this.getMinute(this.currentTime);
      this.nextTime = nextHr + ':' + nextMin;
      // tslint:disable-next-line:prefer-const
      let currentTime = this.currentTime + ':' + '00';
      const nextTime = this.nextTime + ':' + '00';
      this.frtime = this.todayDt + 'T' + currentTime;
      this.toTm = this.todayDt + 'T' + nextTime;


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
        gender: new FormControl('M', Validators.required),
        mobileNumber: new FormControl('', [Validators.required, Validators.pattern(/^(?!0{10}$).*$/)]),
        visitorEmail: new FormControl(
          '',
          Validators.compose([
            Validators.maxLength(40),
            Validators.minLength(1),
            //Validators.required,
            // Validators.pattern('[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$'),
            // Validators.pattern('^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$')
            Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$')
          ])
        ),
        // vehicleNumber: new FormControl(''),
        // vehicleNumber: new FormControl('', [
        //   Validators.pattern(/^[A-Z]{2}\d{2}[A-Z]{2}\d{4}$/i) // Pattern for MH12GH1234
        // ]),

        vehicleNumber: new FormControl('', [
          // Validators.pattern(/^[A-Z]{2}\s?\d{2}\s?[A-Z]{2}\s?\d{4}$/i) // Allows spaces in the input
          Validators.pattern(/^[A-Za-z0-9]*$/) // Pattern without spaces
          // Validators.pattern('^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4,7}$')
        ]),


        // CoVisitorName:new FormControl(''),
        department: new FormControl('', Validators.required),
        branch: new FormControl('0', Validators.required),
        empId: new FormControl('', Validators.required),
        purpose: new FormControl('', Validators.required),
        assets: new FormControl(''),
        fromDt: new FormControl(this.todayDt),
        toDt: new FormControl(this.todayDt),
        fromTime: new FormControl(this.currentTime),
        ToTime: new FormControl(this.nextTime),
        visiCatID: new FormControl(''),

        conferenceId: new FormControl(''),
        autherityPerson: new FormControl(),
        IDProofImage: new FormControl(),
        idProof: new FormControl(),
        IDProofNumber: new FormControl(),
        AccessPointID: new FormControl(''),
        GateId: new FormControl(''),
        IsITAssetApprovalRequired: new FormControl(false),
        IsMobileHandsetAllowed: new FormControl(false),   // NEW
        IsSecurityLevelRequired: new FormControl(false),
        // ITAssets: new FormControl(''),
        ITAssetList: this.fb.array([]),
        // covisitors: this.fb.array([ this.createItem() ])
        VehicleDetail: new FormControl('', [Validators.maxLength(200)]),   // NEW

      });


      // 
      this.GetUnScheduledApprovalCheck()
      // 
      this.unScheduledApproval = sessionStorage.getItem('unScheduledApproval');
      this.getDeptList();
      this.getBranchList();

      // this.getAccessPointList()
      this.getApprovalSettingList()
      this.getVisitorCategoryList();
      // this.getHostNameList()
      this.getEmployeeMasterList();
      this.getPurposeList();
      this.getAppDetails();

      // this.getDepartmentList()

      // this.getConferenceDetails();
      this.getautherityList();
      if (this.view == 2) {
        this.ViewVisitor(this.appID, this.covisiID);
      }
      else {
        this.editVisitor(this.appID, this.covisiID);

      }

      debugger

      if (this.roleName === 'Admin') {
        // this.addAppointmentForm.controls.empId.setValue(this.empno);
      }

      else if (this.roleName === 'Security') {
        // this.addAppointmentForm.controls.empId.setValue(this.empno);
      }
      else {
        this.addAppointmentForm.controls.empId.setValue(this.empName);
      }

      this.covisitors.filter((item) => {
        if (item) {
          (item.covisiName = null), (item.covisiNumber = null), (item.gender = null);
        }
      });


      this.addAppointmentForm.get('idProof')?.valueChanges.subscribe(() => {
        this.updateIDProofValidation();
      });


      if (this.roleName == 'User' || this.roleName == 'Security' || this.roleName == 'BranchAdmin') {
        this.getConferenceDetails1(this.SessionbranchID);
        this.getDepartmentList1(this.SessionbranchID)
        this.getAccessPointList1(this.SessionbranchID)
      }

      this.addAppointmentForm.get('visitorEmail')?.setValue(this.userService.visitorEmail);
      this.addAppointmentForm.updateValueAndValidity();

      console.log('Form value:', this.addAppointmentForm.value.visitorEmail); // ✅ will now show correct
      this.addAppointmentForm.get('visitorEmail')?.disable();

      // Branch comes from the invite link (GetUserNameandPassByUserID)
      if (this.userService.inviteBranchID) {
        const inviteBranch = this.userService.inviteBranchID;
        this.addAppointmentForm.get('branch')?.setValue(inviteBranch);
        this.selectedBranch = inviteBranch;
        this.branch_ID = inviteBranch;
        this.getConferenceDetails1(inviteBranch);
        this.getDepartmentList1(inviteBranch);
        this.getAccessPointList1(inviteBranch);
      }

      this.addAppointmentForm.get('IsITAssetApprovalRequired')?.valueChanges.subscribe((checked: boolean) => {
        if (checked) {
          if (this.itAssetList.length === 0) this.itAssetList.push(this.createAssetRow());
        } else {
          this.itAssetList.clear();
        }
      });
      // this.addAppointmentForm.value.visitorEmail 
      this.addAppointmentForm.get('IsSecurityLevelRequired')?.valueChanges.subscribe((checked: boolean) => {
        const veh = this.addAppointmentForm.get('vehicleNumber');
        const det = this.addAppointmentForm.get('VehicleDetail');
        if (checked) {
          veh?.setValidators([Validators.required, Validators.maxLength(15), Validators.pattern(/^[A-Za-z0-9]*$/)]);
          det?.setValidators([Validators.required, Validators.maxLength(200)]);
        } else {
          veh?.setValidators([Validators.maxLength(15), Validators.pattern(/^[A-Za-z0-9]*$/)]);
          det?.setValidators([Validators.maxLength(200)]);
          veh?.setValue('');
          det?.setValue('');
        }
        veh?.updateValueAndValidity();
        det?.updateValueAndValidity();
      });
    }
    get vehicleNumber() {
      return this.addAppointmentForm.get('vehicleNumber');
    }
    get VehicleDetail() {
      return this.addAppointmentForm.get('VehicleDetail');
    }

    private toBool(v: any): boolean {
      return v === true || v === 'true' || v === 'True' || v === 'Yes' || v === 'Y' || v === 1 || v === '1';
    }
    readonly MAX_IT_ASSETS = 5;

    get itAssetList(): FormArray {
      return this.addAppointmentForm.get('ITAssetList') as FormArray;
    }

    private createAssetRow(name = '', id = ''): FormGroup {
      return this.fb.group({
        AssetName: [name, [Validators.required, Validators.maxLength(50)]],
        AssetID: [id, [Validators.pattern(/^\d{1,4}$/)]],   // optional, 1-4 digits
      });
    }

    addITAsset() {
      if (this.itAssetList.length >= this.MAX_IT_ASSETS) {
        this.toastr.error(`You can add up to ${this.MAX_IT_ASSETS} IT assets only`);
        return;
      }
      this.itAssetList.push(this.createAssetRow());
    }

    removeITAsset(i: number) {
      if (this.itAssetList.length > 1) this.itAssetList.removeAt(i);
    }

    onAssetIdInput(event: Event, i: number) {
      const input = event.target as HTMLInputElement;
      const clean = input.value.replace(/\D/g, '').substring(0, 4);
      if (input.value !== clean) input.value = clean;
      this.itAssetList.at(i).get('AssetID')?.setValue(clean, { emitEvent: false });
    }

    // Returns an error message, or null if valid
    private validateITAssets(): string | null {
      const rows = this.itAssetList.value || [];
      if (!rows.some(r => (r.AssetName || '').trim()))
        return 'Please enter at least one IT asset name';
      if (rows.some(r => (r.AssetID || '').trim() && !(r.AssetName || '').trim()))
        return 'Asset name is required when an Asset ID is entered';
      if (rows.some(r => (r.AssetID || '').trim() && !/^\d{1,4}$/.test(r.AssetID.trim())))
        return 'Asset ID must be up to 4 digits';
      return null;
    }

    // Builds the API payload: { AssetName, AssetID? }, max 5, blank rows dropped
    private buildITAssetList(): { AssetName: string; AssetID?: string }[] {
      if (!this.addAppointmentForm.value.IsITAssetApprovalRequired) return [];
      return (this.addAppointmentForm.value.ITAssetList || [])
        .map(a => ({ name: (a.AssetName || '').trim(), id: (a.AssetID || '').trim() }))
        .filter(a => a.name)
        .slice(0, this.MAX_IT_ASSETS)
        .map(a => (a.id ? { AssetName: a.name, AssetID: a.id } : { AssetName: a.name }));
    }
    // tslint:disable-next-line:typedef
    getAppDetails() {
      debugger
      this.dataservice
        .getRecordsNoFilter(
          'Appointment/GetVisitorDeatilsByEmpID?UserID=' + this.userId + '&Empid=' + this.empno
        )
        .pipe(first())
        .subscribe((res) => {
          //console.log('appoinment list', res);
          this.appoinmentList = res[0].data;
          console.log("this.appoinmentList", this.appoinmentList)
          // this.totalRecords = this.appoinmentList.length;
        });
      this.newuserId = this.userService.respUserId;
      console.log("this.newuserId", this.newuserId)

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
        .getRecordsNoFilter('Department/GetDepartmentDeatils?UserID=' + this.userId
        )
        .pipe(first())
        .subscribe(
          (res) => {
            this.departmentList = res[0].data;
            this.deptID = this.departmentList[0].deptID;
            this.deptName = this.departmentList[0].deptName;

            if (this.roleName == "User") {
              this.addAppointmentForm.controls.department.setValue(this.deptName);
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

    getApprovalSettingList() {
      debugger
      this.spinner.show();
      this.dataservice.getRecordsNoFilter('ApprovalSetting/GetApprovalSettingDetails?UserID=' + this.userId).subscribe(res => {
        console.log("appoinment", res);
        this.ApprovalSettingList = res

        this.noApproval = this.ApprovalSettingList[0].noApproval
        this.employeeApproval = this.ApprovalSettingList[0].employeeApproval
        this.categoryApproval = this.ApprovalSettingList[0].categoryApproval
        this.unScheduledApproval1 = this.ApprovalSettingList[0].unScheduledApproval

        if (this.roleName != 'Security') {
          debugger
          if (this.noApproval == 'Yes' && this.employeeApproval == 'No' && this.categoryApproval == 'No' && this.visiCat == 'No') {
            this.DonstShow = false
            console.log("1", this.DonstShow)
          }
          else if (this.noApproval == 'No' && this.employeeApproval == 'Yes' && this.categoryApproval == 'No' && this.visiCat == 'No') {
            this.DonstShow = true
            console.log("2", this.DonstShow)
          }

          else if (this.noApproval == 'No' && this.employeeApproval == 'No' && this.categoryApproval == 'Yes' && this.visiCat == 'No') {
            this.DonstShow = false
            console.log("3", this.DonstShow)
          }
        }
        else {
          this.DonstShow = false
        }


        // this.approvalLength=res.length
        // this.totalRecords=this.VisitorCategoryList.length;
      }, err => {
        // console.log(err.error.error);
        if (err.status == 0) {
          this.toastr.error('Server Side Error');
        }
      })
      this.spinner.hide();
    }



    //////////visicate check autherity/////
    getVisiCategoryCheck() {
      // https://localhost:44365/api/Appointment/GetaVisitorCategoryStatus
      console.log("userId===", this.newuserId)
      this.dataservice
        .getRecordsNoFilter('Appointment/GetaVisitorCategoryStatus?UserID=' + this.newuserId)
        .pipe(first())
        .subscribe(
          (res) => {
            // this.visiCat=res;
            // console.log(this.visiCat);

          }, (err) => {
            // //console.log(err.error.error);
            if (err.status === 0) {
              this.toastr.error('Server Side Error');
            }
            else {
              this.visiCat = err.error.text
              // console.log(err.error.text);

            }
          }
        );
    }
    // tslint:disable-next-line:typedef
    selectBranch(event: any) {
      debugger
      this.selectedBranch = event.target.value
      this.branch_ID = this.selectedBranch
      this.addAppointmentForm.patchValue({ conferenceId: '', AccessPointID: '' })

      this.getConferenceDetails1(this.selectedBranch);
      this.getDepartmentList1(this.selectedBranch)
      this.getAccessPointList1(this.selectedBranch)

    }
    selectDept() {
      debugger
      if (this.filterlist.length !== 0) {
        let Branch = this.filterlist[0]?.branchID_visit;
        this.getConferenceDetails1(Branch);
      }
      else {
        this.getConferenceDetails1(this.selectedBranch);
      }


    }
    getConferenceDetails() {
      debugger
      if (this.roleName == 'Admin') {
        // var empID:any = this.addAppointmentForm.value.empId;
        var branchId: any = this.addAppointmentForm.value.branch;
        // var branchId: any = id
        // alert("branchId"+branchId)
        // var branchId: any= this.selectedBranch
      }
      else if (this.roleName == 'Security' && this.tenant == "true") {
        // var empID:any = this.addAppointmentForm.value.empId;
        // var branchId: any = this.addAppointmentForm.value.branch;
        var branchId: any = this.addAppointmentForm.value.branch;
        //  var branchId: any = id
        // var branchId: any= this.selectedBranch
      }
      else if (this.roleName == 'Security' && this.tenant != "true") {

        var branchId: any = this.branch_ID;
      }
      else {
        // var empID:any = this.empno;
        var branchId: any = this.branch_ID;
        // if(this.visiCat==='Yes'){
        //   this.addAppointmentForm.value.autherityPerson="0"
        // }
      }
      this.dataservice
        .getRecordsNoFilter('Conference/GetFreeConfDetailsForMeet?Appfrom=' + this.addAppointmentForm.value.fromDt + '&AppTo=' + this.addAppointmentForm.value.toDt + '&AppTime=' + this.frtime + '&BranchID=' + branchId + '&UserID=' + this.userId)
        .pipe(first())
        .subscribe((res) => {
          //console.log('appoinment list', res);
          this.confereneList = res;
        });

      this.getHostNameList(this.empno, branchId, parseInt(this.addAppointmentForm.value.department))





    }

    getConferenceDetails1(id) {
      debugger
      if (this.roleName == 'Admin') {
        // var empID:any = this.addAppointmentForm.value.empId;
        // var branchId: any = this.addAppointmentForm.value.branch;
        var branchId: any = id
        // alert("branchId"+branchId)
        // var branchId: any= this.selectedBranch
      }
      else if (this.roleName == 'Security' && this.tenant == "true") {
        // var empID:any = this.addAppointmentForm.value.empId;
        // var branchId: any = this.addAppointmentForm.value.branch;
        // var branchId: any = this.addAppointmentForm.value.branch;
        var branchId: any = id
        // var branchId: any= this.selectedBranch
      }
      else if (this.roleName == 'Security' && this.tenant != "true") {

        var branchId: any = this.branch_ID;
      }
      else if (this.roleName == 'User') {
        var branchId: any = this.selectedBranch || this.SessionbranchID;
      }
      else if (this.roleName == 'BranchAdmin') {
        var branchId: any = this.selectedBranch || this.SessionbranchID;
      }
      else {
        // var empID:any = this.empno;
        var branchId: any = this.branch_ID;
        // if(this.visiCat==='Yes'){
        //   this.addAppointmentForm.value.autherityPerson="0"
        // }
      }
      this.dataservice
        .getRecordsNoFilter('Conference/GetFreeConfDetailsForMeet?Appfrom=' + this.addAppointmentForm.value.fromDt + '&AppTo=' + this.addAppointmentForm.value.toDt + '&AppTime=' + this.frtime + '&BranchID=' + branchId + '&UserID=' + this.userId)
        .pipe(first())
        .subscribe((res) => {
          //console.log('appoinment list', res);
          this.confereneList = res;
        });

      this.getHostNameList(this.empno, branchId, parseInt(this.addAppointmentForm.value.department))





    }

    // tslint:disable-next-line:typedef
    getBranchList() {
      this.dataservice
        .getRecordsNoFilter('Branch/GetBranchDeatils?UserID=' + this.userId)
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
        .getRecordsNoFilter('Category/GetCategoryDeatils?UserID=' + this.userId)
        .pipe(first())
        .subscribe(
          (res) => {
            this.visiCatList = res[0].data;
            // console.log(this.visiCatList);
            // this.visiCatList.approvalAuthority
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
      debugger
      // alert("method autherity called ")
      this.spinner.show();
      this.dataservice
        .getRecordsNoFilter('Employee/GetEmployeeDeatilsApprovAuthList?EMPSRNO=' + this.empno + '&UserID=' + this.userId)
        .pipe(first())
        .subscribe(
          (res) => {
            this.autherityList1 = res;
            // this.autherityList = res;

            this.autherityList = this.autherityList1.filter(item => item.empsrno != this.empno)
            // console.log(this.autherityList);
            this.spinner.hide();
            // alert("autherity called")
          },
          (err) => {
            // //console.log(err.error.error);
            if (err.status === 0) {
              this.toastr.error('Server Side Error');
            }
            this.spinner.hide();
          }
        );
    }

    getHostNameList(id, id1, id2) {
      console.log("userid", id)
      console.log("BranchID", id1)
      this.dataservice
        .getRecordsNoFilter('Employee/GetHostDetails?UserID=' + id + '&BranchID=' + id1 + '&DeptID=' + id2).subscribe((res) => {
          console.log('employee host master list', res);


          if (this.noApproval == 'No' && this.employeeApproval == 'Yes' && this.categoryApproval == 'No' && this.visiCat === 'No' && this.roleName != "Security") {


            let HostMasterList1 = res[0].data;
            this.HostMasterList = HostMasterList1.filter(item => item.empsrno != this.ApprovalAutherityselectedValue)


          }
          else {
            this.HostMasterList = res[0].data;
          }

          // const selectData = this.HostMasterList.filter(
          //   (item) => item.empsrno == this.empno
          // );

          //   this.branch_ID = selectData[0]?.branchID;
          //     this.branchName = selectData[0]?.branchName;
          //     if (this.roleName === 'Admin') {
          //       this.addAppointmentForm.controls.branch.setValue(this.branch_ID);

          //     }
          //     else if (this.roleName === 'Security') {
          //       this.addAppointmentForm.controls.branch.setValue(this.branch_ID);

          //     }
          //     else {
          //       this.addAppointmentForm.controls.branch.setValue(this.branchName);

          //     }
          //     this.getConferenceDetails();
          //     const deptId = selectData[0]?.deptID;
          //     this.addAppointmentForm.controls.department.setValue(deptId);
        });
    }


    getEmployeeMasterList() {
      this.dataservice
        .getRecordsNoFilter('Employee/GetEmployeeDeatilsByEmpID?EMPSRNO=' + this.empno + '&UserID=' + this.userId)
        .pipe(first())
        .subscribe((res) => {
          //console.log('employee master list', res);
          this.employeeMasterList = res;
          const selectData = this.employeeMasterList.filter(
            (item) => item.empsrno == this.empno
          );
          //console.log(selectData);
          this.branch_ID = selectData[0]?.branchID;
          this.branchName = selectData[0]?.branchName;
          const chosenBranch = this.selectedBranch || this.userService.inviteBranchID;
          if (chosenBranch) {
            this.branch_ID = chosenBranch;
            this.addAppointmentForm.controls.branch.setValue(chosenBranch);
          }
          else if (this.roleName === 'Admin') {
            // this.addAppointmentForm.controls.branch.setValue(this.branch_ID);

          }
          else if (this.roleName === 'Security') {
            this.addAppointmentForm.controls.branch.setValue(this.branch_ID);

          }
          else {
            this.addAppointmentForm.controls.branch.setValue(this.branchName);

          }
          // this.getConferenceDetails();
          const deptId = selectData[0]?.deptID;
          // this.addAppointmentForm.controls.department.setValue(deptId);
        });
    }
    // tslint:disable-next-line:typedef
    getPurposeList() {
      this.dataservice
        .getRecordsNoFilter('Appointment/GetPurposeDeatils?UserID=' + this.userId)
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


    validateIDProof1() {
      const idProof = this.addAppointmentForm.value.idProof;
      const idProofNumber = this.addAppointmentForm.value.IDProofNumber;

      // If ID Proof is selected but IDProofNumber is empty
      if (idProof && (!idProofNumber || idProofNumber.trim() === '')) {
        this.toastr.error('Please enter ID Proof No..!');
        return;
      }

      // If ID Proof Number has validation errors
      const idProofControl = this.addAppointmentForm.get('IDProofNumber');
      if (idProofControl?.invalid) {
        this.toastr.error('Please enter a valid ID Proof No..!');
      }
    }

    preventNonNumeric(event: KeyboardEvent) {
      const charCode = event.which ? event.which : event.keyCode;
      if (charCode > 31 && (charCode < 48 || charCode > 57)) {
        event.preventDefault();
      }
    }

    // tslint:disable-next-line:typedef
    nextAdd() {

      debugger
      const idProofControl = this.addAppointmentForm.get('IDProofNumber')
      console.log(this.addAppointmentForm.value.autherityPerson);

      if (
        this.addAppointmentForm.value.visitorName === '' ||
        this.addAppointmentForm.value.companyName === '' ||
        this.addAppointmentForm.value.visiCatID === '' ||
        this.addAppointmentForm.value.mobileNumber === '' ||
        this.addAppointmentForm.value.gender === '' ||
        this.addAppointmentForm.value.purpose === ""
        // this.addAppointmentForm.value.visitorEmail === ''

      ) {
        this.toastr.error('Please fill in the visitor details first');
      }
      else if (this.addAppointmentForm.value.idProof && (this.addAppointmentForm.value.IDProofNumber == "" || this.addAppointmentForm.value.IDProofNumber == null)) {
        this.toastr.error('Please enter ID Proof No..!');

      }
      // else if(this.addAppointmentForm.value.IDProofNumber && (this.addAppointmentForm.value.idProof=="" || this.addAppointmentForm.value.idProof==null)){
      //   this.toastr.error('Select ID Proof is Mandatory...!');
      //   }


      else if (idProofControl?.invalid) {
        this.toastr.error('Please enter a valid ID Proof No..!');
      }
      else if (this.addAppointmentForm.get('visitorEmail')?.invalid) {
        this.toastr.error('Please enter Valid Email Address');
      }

      else if (this.addAppointmentForm.value.mobileNumber.length < 10) {
        this.toastr.error('Please enter a valid Contact number');
      }


      // else if (this.noApproval == 'No' && this.employeeApproval == 'Yes' && this.categoryApproval == 'No' && this.visiCat === 'No' && this.roleName!="Security") {
      //   // if (this.addAppointmentForm.value.autherityPerson === null || this.addAppointmentForm.value.autherityPerson == '') {
      //   //   this.toastr.error('Please select Approval Authority..!! ');
      //   // }
      //   // else if (this.addAppointmentForm.invalid) {
      //   //   this.toastr.error('Please fill valid field');

      //   // }
      //   else {
      //     this.appoinment = true;
      //     this.visitorDetail = false;
      //     this.covisitor = false;

      //     const element = document.getElementById('profile-tab');
      //     element.classList.add('active');

      //     const element1 = document.getElementById('contact-tab');
      //     element1.classList.remove('active');

      //     if (this.filterlist.length != 0) {
      //       const element2 = document.getElementById('appoinment-tab');
      //       element2?.classList.remove('active');

      //     }
      //   }
      // }
      else {
        this.addAppointmentForm.value.autherityPerson = 0;
        this.appoinment = true;
        this.visitorDetail = false;
        this.covisitor = false;

        const element = document.getElementById('profile-tab');
        element.classList.add('active');

        const element1 = document.getElementById('contact-tab');
        element1.classList.remove('active');

        if (this.filterlist.length != 0) {
          const element2 = document.getElementById('appoinment-tab');
          element2?.classList.remove('active');

        }
      }

    }
    nextUpdate() {
      debugger
      const idProofControl = this.addAppointmentForm.get('IDProofNumber')
      console.log(this.addAppointmentForm.value.autherityPerson);

      if (
        this.addAppointmentForm.value.visitorName === '' ||
        this.addAppointmentForm.value.companyName === '' ||
        this.addAppointmentForm.value.visiCatID === '' ||
        this.addAppointmentForm.value.mobileNumber === ''
        // this.addAppointmentForm.value.visitorEmail === ''
      ) {
        this.toastr.error('Please fill all required field');
      }
      else if (this.addAppointmentForm.value.idProof && (this.addAppointmentForm.value.IDProofNumber == "" || this.addAppointmentForm.value.IDProofNumber == null)) {
        this.toastr.error('Please enter ID Proof No..!');
      }
      // else if(this.addAppointmentForm.value.IDProofNumber && (this.addAppointmentForm.value.idProof=="" || this.addAppointmentForm.value.idProof==null)){
      //   this.toastr.error('Select ID Proof is Mandatory...!');
      //   }

      else if (idProofControl?.invalid) {
        this.toastr.error('Please enter a valid ID Proof No..!');
      }
      else if (this.addAppointmentForm.get('visitorEmail')?.invalid) {
        this.toastr.error('Please enter Valid Email Address');
      }
      else if (this.noApproval == 'No' && this.employeeApproval == 'Yes' && this.categoryApproval == 'No' && this.visiCat === 'No' && this.roleName != "Security") {

        if (this.createdFromBulk == "Bulk") {
          this.appoinment = true;
          this.visitorDetail = false;
          this.covisitor = false;

          const element = document.getElementById('profile-tab');
          element.classList.add('active');

          const element1 = document.getElementById('contact-tab');
          element1.classList.remove('active');

          if (this.filterlist.length != 0) {
            const element2 = document.getElementById('appoinment-tab');
            element2?.classList.remove('active');

          }
        }
        else {
          if (this.addAppointmentForm.value.autherityPerson === null || this.addAppointmentForm.value.autherityPerson == '') {
            this.toastr.error('Please select approval autherity ');
          }
          // else if (this.addAppointmentForm.invalid) {
          //   this.toastr.error('Please fill valid field');

          // }
          else {
            this.appoinment = true;
            this.visitorDetail = false;
            this.covisitor = false;

            const element = document.getElementById('profile-tab');
            element.classList.add('active');

            const element1 = document.getElementById('contact-tab');
            element1.classList.remove('active');

            if (this.filterlist.length != 0) {
              const element2 = document.getElementById('appoinment-tab');
              element2?.classList.remove('active');

            }
          }
        }
      }






      else {
        this.appoinment = true;
        this.visitorDetail = false;
        this.covisitor = false;

        const element = document.getElementById('profile-tab');
        element.classList.add('active');

        const element1 = document.getElementById('contact-tab');
        element1.classList.remove('active');

        if (this.filterlist.length != 0) {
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
      debugger
      if (
        this.addAppointmentForm.value.visitorName === '' ||
        this.addAppointmentForm.value.companyName === '' ||
        this.addAppointmentForm.value.mobileNumber === '' ||
        this.addAppointmentForm.value.visiCatID === '' ||
        this.addAppointmentForm.value.gender === '' ||
        this.addAppointmentForm.value.gender === '' ||
        this.addAppointmentForm.value.purpose === ''
        // this.addAppointmentForm.value.visitorEmail === ''
      ) {
        // this.toastr.error('You need to add visitor details first');
        this.toastr.error('Please fill in the visitor details first')
      }

      else if (this.filterlist.length != 0) {
        this.covisitors;
        this.covisitor = true;
        this.visitorDetail = false;
      }
      else {
        this.covisitors
        this.covisitor = true;
        this.visitorDetail = false;
      }
    }
    // tslint:disable-next-line:typedef
    back() {
      if (this.visitorDetail == false) {
        this.visitorDetail = true
        this.appoinment = false;
        this.covisitor = false;


      }
      else {
        this.router.navigate(['auth/list']);
      }
    }
    back1() {
      if (this.visitorDetail == false) {
        this.visitorDetail = true
        this.appoinment = false;
        this.covisitor = false;


      }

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
      const value: string = event.target.value;
      this.dateError = '';
      this.timeError = '';

      // "min" is ignored by some mobile browsers, so check here as well
      if (value && value < this.getTodayString()) {
        this.dateError = 'Past date cannot be selected.';
        this.toastr.error(this.dateError);
        this.addAppointmentForm.patchValue({ fromDt: '', toDt: '' });
        return;
      }

      this.fromDate = value;
      this.addAppointmentForm.controls.toDt.setValue(value);
      this.validateMeetingTime();
      // this.getConferenceDetails();
    }

    private getTodayString(): string {
      return this.datePipe.transform(new Date(), 'yyyy-MM-dd');
    }

    // Clears the time and shows an error if it has already passed today
    private validateMeetingTime(): boolean {
      this.timeError = '';
      const { fromDt, fromTime } = this.addAppointmentForm.value;
      if (fromDt === this.getTodayString() && fromTime && fromTime < moment().format('HH:mm')) {
        this.timeError = 'Past time cannot be selected.';
        this.toastr.error(this.timeError);
        this.addAppointmentForm.patchValue({ fromTime: '', ToTime: '' });
        return false;
      }
      return true;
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
      // this.getConferenceDetails();
    }

    selecfromTime(event) {
      const fromTime = event.target.value;
      if (!this.validateMeetingTime()) { return; }

      //set toTime as +1 hr of fromTime
      if (fromTime) {
        const [hours, minutes] = fromTime.split(':').map(Number);
        // Create a date object to handle time calculation
        const fromDate = new Date();
        fromDate.setHours(hours, minutes);
        // Add 1 hour
        fromDate.setHours(fromDate.getHours() + 1);
        // Format back to HH:mm
        const toTime = fromDate.toTimeString().slice(0, 5);
        // Set value to ToTime control
        this.addAppointmentForm.get('ToTime')?.setValue(toTime);
        this.addAppointmentForm.patchValue({
          toTime: toTime
        });
      }


      this.frtime = this.todayDt + 'T' + fromTime + ':00';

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
    // commnted on 3-12-26
    // Save() {
    //   debugger
    //   if (this.isSubmitting) { return; } debugger
    //   if (this.userId) {
    //     this.addAppointmentForm.get('empId')?.setValue(parseInt(this.userId));
    //   } else {
    //     this.toastr.error('User ID is required');
    //   }

    //   this.addAppointmentForm.patchValue({
    //     visitorEmail: this.userService.visitorEmail
    //   });

    //   console.log(this.addAppointmentForm.getRawValue());
    //   if (this.addAppointmentForm.value.IsITAssetApprovalRequired) {
    //     const msg = this.validateITAssets();
    //     if (msg) {
    //       this.toastr.error(msg);
    //       return;
    //     }
    //   }

    //   if (this.addAppointmentForm.value.visitorName === '' || this.addAppointmentForm.value.visitorName === undefined) {
    //     this.toastr.error('Your Name is required');
    //   }
    //   if (this.addAppointmentForm.value.IsSecurityLevelRequired) {
    //     if (!(this.addAppointmentForm.value.vehicleNumber || '').trim()) {
    //       this.toastr.error('Please enter vehicle number');
    //       return;
    //     }
    //     if (this.vehicleNumber?.invalid) {
    //       this.toastr.error('Invalid vehicle number format');
    //       return;
    //     }
    //     if (!(this.addAppointmentForm.value.VehicleDetail || '').trim()) {
    //       this.toastr.error('Please enter vehicle details');
    //       return;
    //     }
    //   }
    //   else
    //     if (this.addAppointmentForm.value.companyName === '' || this.addAppointmentForm.value.companyName === undefined) {
    //       this.toastr.error('Company Name is required');
    //     } else
    //       // if (this.addAppointmentForm.value.visitorEmail === '' || this.addAppointmentForm.value.visitorEmail === undefined) {
    //       //   this.toastr.error('Email is required');
    //       // } else
    //       if (this.addAppointmentForm.value.gender === '' || this.addAppointmentForm.value.gender === undefined) {
    //         this.toastr.error('Gender is required');
    //       } else
    //         if (this.addAppointmentForm.value.purpose === '' || this.addAppointmentForm.value.purpose === undefined) {
    //           this.toastr.error('Purpose is required');
    //         } else
    //           if (this.addAppointmentForm.value.idProof === '' || this.addAppointmentForm.value.idProof === undefined || this.addAppointmentForm.value.idProof == null) {
    //             this.toastr.error('ID Proof Type is required');
    //           } else
    //             if (this.addAppointmentForm.value.IDProofNumber === '' || this.addAppointmentForm.value.IDProofNumber === undefined || this.addAppointmentForm.value.IDProofNumber == null) {
    //               this.toastr.error(this.idProofName + ' No is required');
    //             } else
    //               if (this.addAppointmentForm.value.fromDt === '' || this.addAppointmentForm.value.fromDt === undefined) {
    //                 this.toastr.error('From Date is required');
    //               } else if (this.addAppointmentForm.value.toDt === '' || this.addAppointmentForm.value.toDt === undefined) {
    //                 this.toastr.error('To Date is required');
    //               } else
    //                 if (this.addAppointmentForm.value.visiCatID === '' || this.addAppointmentForm.value.visiCatID === undefined) {
    //                   this.toastr.error('Category is required');
    //                 } else
    //                   // if (this.addAppointmentForm.value.IDProofImage == '' || this.addAppointmentForm.value.IDProofImage == undefined) {
    //                   //   this.toastr.error('ID Proof Image is required');
    //                   //   return
    //                   // } 
    //                   // else
    //                   if (!this.visitorPhoto) {
    //                     this.toastr.error('Visitor photo is required');
    //                     return
    //                   }
    //                   else
    //                     // } else if (this.addAppointmentForm.value.empId === '' || this.addAppointmentForm.value.empId === undefined) {
    //                     //   this.toastr.error('Host Name is required');
    //                     // }
    //                     // else
    //                     if (this.addAppointmentForm.value.mobileNumber.length < 10) {
    //                       this.toastr.error('Please enter Valid Contact No...!');
    //                     }


    //                     // else if (   this.roleName =='Security' &&  this.addAppointmentForm.value.empId == this.empID) {
    //                     //   this.toastr.error('Host Name is required');
    //                     // }

    //                     else {
    //                       this.getDtDifference(
    //                         this.addAppointmentForm.value.fromDt,
    //                         this.addAppointmentForm.value.toDt
    //                       );
    //                       if (this.daydiff === 0 &&
    //                         this.addAppointmentForm.value.fromTime === '' &&
    //                         this.addAppointmentForm.value.ToTime === '') {
    //                         this.toastr.error('Please fill all required field')
    //                       }
    //                       else if (this.daydiff === 0) {
    //                         this.getTime(this.addAppointmentForm.value.fromTime)
    //                         this.getTime2(this.addAppointmentForm.value.ToTime)
    //                         let currentTm = this.getCurrent();

    //                         if (this.hours1 < this.hours2) {
    //                           this.dateValidate(this.addAppointmentForm.value.fromDt, this.addAppointmentForm.value.toDt);
    //                         }
    //                         else if (this.hours1 === this.hours2 && this.min1 < this.min2) {
    //                           this.dateValidate(this.addAppointmentForm.value.fromDt, this.addAppointmentForm.value.toDt);

    //                         }
    //                         // else if(parseInt(currentTm) > this.hours1 || parseInt(currentTm) >this.hours2 ){
    //                         //   this.toastr.error('Invalid Time Range..!');
    //                         // }
    //                         else {
    //                           this.toastr.error('Invalid Time Range..!');
    //                         }
    //                       }
    //                       else {

    //                         this.dateValidate(this.addAppointmentForm.value.fromDt, this.addAppointmentForm.value.toDt);

    //                       }
    //                     }

    // }
    Save() {
      if (this.isSubmitting) { return; }

      if (this.userId) {
        this.addAppointmentForm.get('empId')?.setValue(parseInt(this.userId));
      } else {
        this.toastr.error('User ID is required');
        return;
      }

      this.addAppointmentForm.patchValue({ visitorEmail: this.userService.visitorEmail });

      const f = this.addAppointmentForm.value;
      const isEmpty = (v: any) => v === '' || v === undefined || v === null;

      // IT assets
      if (f.IsITAssetApprovalRequired) {
        const msg = this.validateITAssets();
        if (msg) { this.toastr.error(msg); return; }
      }

      // Vehicle
      if (f.IsSecurityLevelRequired) {
        if (!(f.vehicleNumber || '').trim()) { this.toastr.error('Please enter vehicle number'); return; }
        if (this.vehicleNumber?.invalid) { this.toastr.error('Invalid vehicle number format'); return; }
        if (!(f.VehicleDetail || '').trim()) { this.toastr.error('Please enter vehicle details'); return; }
      }

      // Basic fields
      if (isEmpty(f.branch) || f.branch == 0) { this.toastr.error('Branch is required'); return; }
      if (isEmpty(f.visitorName)) { this.toastr.error('Your Name is required'); return; }
      if (isEmpty(f.companyName)) { this.toastr.error('Company Name is required'); return; }
      if (isEmpty(f.gender)) { this.toastr.error('Gender is required'); return; }
      if (isEmpty(f.purpose)) { this.toastr.error('Purpose is required'); return; }
      if (isEmpty(f.idProof)) { this.toastr.error('ID Proof Type is required'); return; }
      if (isEmpty(f.IDProofNumber)) { this.toastr.error((this.idProofName || 'ID Proof') + ' No is required'); return; }
      if (isEmpty(f.fromDt)) { this.toastr.error('From Date is required'); return; }
      if (isEmpty(f.toDt)) { this.toastr.error('To Date is required'); return; }
      if (isEmpty(f.visiCatID)) { this.toastr.error('Category is required'); return; }
      // if (!this.visitorPhoto) { this.toastr.error('Visitor photo is required'); return; }
      if (!this.visitorPhoto) { this.toastr.error('Visitor photo is required'); return; }
      if (!f.mobileNumber || f.mobileNumber.length < 10 || /^0+$/.test(f.mobileNumber)) {
        this.toastr.error('Please enter Valid Contact No...!'); return;
      }

      // Past date / time are not allowed
      if (this.roleName != 'Security') {
        if (f.fromDt < this.getTodayString()) {
          this.dateError = 'Past date cannot be selected.';
          this.toastr.error(this.dateError);
          return;
        }
        // time left at its default: move it up to now, the visitor never picked it
        if (this.addAppointmentForm.get('fromTime')?.pristine && f.fromDt === this.getTodayString()) {
          f.fromTime = moment().format('HH:mm');
          f.ToTime = moment().add(1, 'hour').format('HH:mm');
          this.addAppointmentForm.patchValue({ fromTime: f.fromTime, ToTime: f.ToTime });
          this.frtime = this.todayDt + 'T' + f.fromTime + ':00';
        }
        if (isEmpty(f.fromTime)) { this.toastr.error('Meeting Time is required'); return; }
        if (!this.validateMeetingTime()) { return; }
      }

      // Date / time checks, then save()
      this.getDtDifference(f.fromDt, f.toDt);

      if (this.daydiff === 0) {
        if (isEmpty(f.fromTime) && isEmpty(f.ToTime)) {
          this.toastr.error('Please fill all required field'); return;
        }
        this.getTime(f.fromTime);
        this.getTime2(f.ToTime);
        const ok = this.hours1 < this.hours2 ||
          (this.hours1 === this.hours2 && this.min1 < this.min2);
        if (!ok) { this.toastr.error('Invalid Time Range..!'); return; }
      }

      this.dateValidate(f.fromDt, f.toDt);   // calls this.save() when dates are valid
    }
    getCurrent() {
      this.currentTime = moment().format('HH:mm');
      let nowTime = this.currentTime.split(':');
      return nowTime[0];
    }
    dateValidate(dt1, dt2) {
      debugger
      const todaydt = new Date();
      const today = this.datePipe.transform(todaydt, 'yyyy-MM-dd');
      const dt = new Date(dt1);
      const toDt = new Date(dt2);
      const date1 = this.datePipe.transform(dt, 'yyyy-MM-dd');
      const date2 = this.datePipe.transform(toDt, 'yyyy-MM-dd');
      if (date1 < today) {
        this.addAppointmentForm.controls['fromDt'].setValue('');
        // this.toastr.error('Form Date is Invalid');
        this.toastr.error('The start date  must be grater than the end date.');
      }
      else if (date2 < today) {
        this.addAppointmentForm.controls['toDt'].setValue('');
        // this.toastr.error('To date is invalid');
        this.toastr.error('The meeting end date must be grater than the start date.');
      }
      else if (date1 > date2) {
        this.addAppointmentForm.controls['fromDt'].setValue('');
        this.addAppointmentForm.controls['toDt'].setValue('');
        this.toastr.error('Invalid Date');
      }

      else {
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
    getTime(time1: any) {

      let hr1: any = parseInt((time1.split(':'))[0]);
      let md1: any = (time1.split(':'))[1]
      this.min1 = parseInt((md1.split(" "))[0])
      console.log(this.min1)
      let modifier: any = (md1.split(" "))[1];
      if (modifier === "pm") {
        this.hours1 = parseInt(hr1, 10) + 12;
        console.log(this.hours1)
      }
      else {
        this.hours1 = hr1;
      }


    }
    getTime2(time2: any) {
      let hr2: any = parseInt((time2.split(':'))[0]);
      let md2: any = (time2.split(':'))[1];
      this.min2 = parseInt((md2.split(" "))[0])
      console.log(this.min2)
      let modifier2: any = (md2.split(" "))[1];
      if (modifier2 === "pm") {
        this.hours2 = parseInt(hr2, 10) + 12;
        console.log(this.hours2)
      }
      else {
        this.hours2 = hr2;
      }
    }
    getDateDiff(date) {
      let dt = new Date(date);
      const dt1 = this.datePipe.transform(dt, 'yyyy-MM-dd');
      return dt1;
    }
    selectVisiCatId(event) {
      debugger
      const visiID = event.target.value;
      let selectdata = this.visiCatList.filter(item => item.catid == visiID);
      let approvalAuthority = selectdata[0]?.approvalAuthority;
      if (approvalAuthority?.trim() == 'Y' || approvalAuthority?.trim() == 'Yes') {
        this.approvalAuthority = 'Y'
      }
      else {
        this.approvalAuthority = 'N'
      }
      this.approvalLevel = selectdata[0]?.approvalLevel;
      console.log(selectdata)

    }

    getIDproff(event) {
      debugger
      this.IDproff = event.target.value;


    }

    // onEmployeeChange1(event: any) {
    //   debugger
    //  let data=event.target.value
    //  console.log("hdhsjdhjshdsdsdsdsds host name",data)
    //   // Find the selected employee by matching the empsrno
    //   const selectedEmp = this.employeeMasterList.find(
    //     (item) => item.empsrno === data
    //   );
    //   if (selectedEmp) {
    //     this.selectedEmployeeName = selectedEmp.emp_Name;  // Store the name in the global variable
    //     console.log("hdhsjdhjshdsdsdsdsds host name",this.selectedEmployeeName)
    //   }
    // }

    onEmployeeChange1(event: any) {
      debugger
      let data = event.target.value; // The selected empId
      console.log("Selected empId:", data);

      // Find the selected employee by matching the empsrno
      const selectedEmp = this.employeeMasterList.find(
        (item) => item.empsrno === data // Ensure this comparison is correct
      );

      if (selectedEmp) {
        this.selectedEmployeeName = selectedEmp.emp_Name;  // Store the name
        console.log("Selected employee name:", this.selectedEmployeeName);
      } else {
        console.log("Employee not found");
      }
    }


    // formatDateAndTime() {
    //   const fromDate = new Date(`${this.getfromDate}T${this.getfromTime}`);
    //   const toDate = new Date(`${this.getfromDate}T${this.gettoTime}`);

    //   // Format the date as '4th Oct, 2024'
    //   this.formattedDate = this.datePipe.transform(fromDate, 'd');
    //   this.formattedYear = this.datePipe.transform(fromDate, 'yyyy');

    //   // Add suffix (st, nd, rd, th) for the date
    //   this.daySuffix = this.getDaySuffix(this.formattedDate);

    //   // Format the time as '10:00 AM'
    //   this.formattedFromTime = this.datePipe.transform(fromDate, 'hh:mm a');
    //   this.formattedToTime = this.datePipe.transform(toDate, 'hh:mm a');
    // }


    formatDateAndTime() {
      debugger
      const fromDate = new Date(`${this.getfromDate}T${this.getfromTime}`);
      const toDate = new Date(`${this.getfromDate}T${this.gettoTime}`);

      if (isNaN(fromDate.getTime()) || isNaN(toDate.getTime())) {
        console.error('Invalid date:', { fromDate, toDate });
        return; // Handle invalid date
      }

      // Proceed with formatting if valid
      this.formattedDate = this.datePipe.transform(fromDate, 'd');
      this.formattedYear = this.datePipe.transform(fromDate, 'yyyy');
      this.daySuffix = this.getDaySuffix(this.formattedDate);

      this.formattedFromTime = this.datePipe.transform(fromDate, 'hh:mm a');
      this.formattedToTime = this.datePipe.transform(toDate, 'hh:mm a');
    }



    // Function to get the day suffix (st, nd, rd, th)
    getDaySuffix(day: number): string {
      if (day > 3 && day < 21) return 'th';
      switch (day % 10) {
        case 1: return 'st';
        case 2: return 'nd';
        case 3: return 'rd';
        default: return 'th';
      }
    }


    getWhatsupImageAPP(image: any, visiId: any) {

      const form = new FormData();

      form.append('UserID', this.userId)
      form.append('AppointmentImage', image)
      form.append('AppID', visiId)

      this.dataservice.createRecord1('Appointment/WhatsAppAppointmentImageUpload', form).subscribe(res => {
        console.log(res)
        if (res == 1) {

          console.log("success")
        }
      }, (err) => {
        console.log(err.error.text);
        if (err.status === 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }


    // tslint:disable-next-line:typedef
    save() {
      this.spinner.show()
      debugger
      if (this.roleName == 'Admin') {
        var empID: any = this.addAppointmentForm.value.empId;
        this.selectedEmployeeName1 = empID
        var branchId: any = this.addAppointmentForm.value.branch;
      }
      else if (this.roleName == 'Security') {
        var empID: any = this.addAppointmentForm.value.empId;
        this.selectedEmployeeName1 = empID
        var branchId: any = this.addAppointmentForm.value.branch;
      }
      else if (this.roleName != 'Admin' && this.roleName != 'Security') {
        var empID: any = this.empno;
        this.selectedEmployeeName1 = empID
        var branchId: any = this.addAppointmentForm.value.branch;
        this.addAppointmentForm.value.department = this.deptID
        if (this.visiCat === 'Yes') {
          this.addAppointmentForm.value.autherityPerson = "0"
        }
      }


      this.dataservice
        .getRecordsNoFilter('Employee/GetHostIdforWhatsApp?UserID=' + this.userId + '&EMPSRNO=' + this.selectedEmployeeName1)
        .pipe(first())
        .subscribe(
          (res) => {
            //console.log('purpose list', res);
            this.getHostNameData = res[0].emp_Name;
          },
          (err) => {
            // //console.log(err.error.error);
            if (err.status === 0) {
              this.toastr.error('Server Side Error');

            }
          }
        );

      this.selectedEmployeeName1


      this.VisiName = this.addAppointmentForm.value.visitorName
      //    this.getfromDate= this.addAppointmentForm.value.fromDt 
      //    this.getToDate= this.addAppointmentForm.value.toDt
      //  this.getfromTime =this.frtime,
      //  this.gettoTime= this.toTm


      this.getfromDate = this.addAppointmentForm.value.fromDt == "" ? this.todayDt : this.addAppointmentForm.value.fromDt
      this.getToDate = this.addAppointmentForm.value.toDt == "" ? this.todayDt : this.addAppointmentForm.value.toDt
      this.getfromTime = this.frtime == "" ? this.currentTime : this.frtime
      this.gettoTime = this.toTm == "" ? this.nextTime : this.toTm

      //  fromDt: new FormControl(this.todayDt),
      //  toDt: new FormControl(this.todayDt),
      //  fromTime: new FormControl(this.currentTime),
      //  ToTime: new FormControl(this.nextTime),


      if (this.roleName == 'Security') {
        this.getAppTypeId = 2
      }
      else {
        this.getAppTypeId = 1
      }




      // new pratik
      // const coVisiDatas = this.covisitors.map((covisitor) => ({
      //   CoVisiName: covisitor.covisiName,
      //   Gender: covisitor.gender,
      //   MobileNo: covisitor.covisiNumber,
      //   Co_IDProofID: covisitor.Co_IDProofID ?? "",
      //   Co_IDProofNumber: covisitor.Co_IDProofNumber ?? "",
      //   Co_IDProofImage: covisitor.Co_IDProofImage ?? "",
      //   FileName: covisitor.FileName || null,  // Use the name of the uploaded file
      //   Content: covisitor.Content || null,
      // }));

      const coVisiDatas = this.covisitors.map((covisitor) => {
        let encryptedIDProofNumber = covisitor.Co_IDProofNumber ?? "";

        if (covisitor.Co_IDProofNumber) {
          var rsa = forge.pki.publicKeyFromPem(this.publicKey);
          encryptedIDProofNumber = window.btoa(rsa.encrypt(covisitor.Co_IDProofNumber));
        }

        return {
          CoVisiName: covisitor.covisiName,
          Gender: covisitor.gender,
          MobileNo: covisitor.covisiNumber,
          Co_IDProofID: covisitor.Co_IDProofID ?? "",
          Co_IDProofNumber: encryptedIDProofNumber,  // Encrypted value
          Co_IDProofImage: covisitor.Co_IDProofImage ?? "",
          FileName: covisitor.FileName || null,
          Content: covisitor.Content || null,
        };
      });



      // const requestData = {
      //   Command: 'BIND',
      //   VisiID: this.visiId,
      //   Co_VisiDatas: coVisiDatas
      // };

      // Call the API with the requestData object
      // this.SaveCovisitor(requestData);

      // new pratik covisi

      // this.formatDateAndTime()

      if (this.roleName != 'Security') {
        if (this.noApproval == 'Yes' && this.employeeApproval == 'No' && this.categoryApproval == 'No') {
          this.ApprovalSend = ''
        }
        else if (this.noApproval == 'No' && this.employeeApproval == 'No' && this.categoryApproval == 'Yes') {
          this.ApprovalSend = 'categoryApproval'
        }
        else if (this.noApproval == 'No' && this.employeeApproval == 'Yes' && this.categoryApproval == 'No') {
          this.ApprovalSend = 'employeeApproval'
        }
      }



      else if (this.unScheduledApproval1 == 'Yes') {
        this.ApprovalSend = 'hostApproval'
      }

      if (this.addAppointmentForm.get('vehicleNumber')?.value) {
        let cleanedVehicleNumber = this.addAppointmentForm.get('vehicleNumber')?.value.replace(/\s/g, '');

        // Update the form value properly
        this.addAppointmentForm.patchValue({ vehicleNumber: cleanedVehicleNumber });
      }

      // if (formData.vehicleNumber) {
      //   formData.vehicleNumber = formData.vehicleNumber.replace(/\s/g, '');
      // }

      if (this.addAppointmentForm.value.IDProofNumber) {

        var rsa = forge.pki.publicKeyFromPem(this.publicKey);
        var encryptedPassword = window.btoa(rsa.encrypt(this.addAppointmentForm.value.IDProofNumber));

      }
      debugger
      console.log("FR Time:", this.frtime);
      console.log("TO Time Before:", this.toTm);

      const fromTime = new Date(this.frtime);

      // add 1 hour
      fromTime.setHours(fromTime.getHours() + 1);

      // format back to local "YYYY-MM-DDTHH:mm:ss"
      function pad(n: number) { return String(n).padStart(2, '0'); }

      const year = fromTime.getFullYear();
      const month = pad(fromTime.getMonth() + 1);
      const day = pad(fromTime.getDate());
      const hour = pad(fromTime.getHours());
      const minute = pad(fromTime.getMinutes());
      const second = pad(fromTime.getSeconds());

      const updatedToTime = `${year}-${month}-${day}T${hour}:${minute}:${second}`;



      const approvalAutority = this.visiCatList.find((item: any) => item.catid == parseInt(this.addAppointmentForm.value.visiCatID))?.approvalAuthority
      if (approvalAutority == 'Yes') {
        this.approvalAuthority = 'Y'
      }
      else {
        this.approvalAuthority = 'N'
      }

      let data = {
        Command: 'INSERT',
        VisiName: this.addAppointmentForm.value.visitorName,
        VisiCompany: this.addAppointmentForm.value.companyName,
        VisiAdd: this.addAppointmentForm.value.address,
        VisiMobileNo: parseInt(this.addAppointmentForm.value.mobileNumber),
        // visiemailid: this.addAppointmentForm.value.visitorEmail,
        visiemailid: this.userService.visitorEmail,
        VisiDesigName: this.addAppointmentForm.value.designation,
        VehicleNo: this.addAppointmentForm.value.IsSecurityLevelRequired
          ? (this.addAppointmentForm.value.vehicleNumber || '') : '',
        VehicleDetail: this.addAppointmentForm.value.IsSecurityLevelRequired
          ? (this.addAppointmentForm.value.VehicleDetail || '').trim() : '', Empid: parseInt(empID),
        Visi_cat_id: parseInt(this.addAppointmentForm.value.visiCatID),
        // Visi_cat_id: 11, // hardcoded
        BranchID_visit: parseInt(branchId),
        Deptid_visit: parseInt(this.addAppointmentForm.value.department),
        Purpose_id: parseInt(this.addAppointmentForm.value.purpose),
        AppDatefrom: this.addAppointmentForm.value.fromDt + 'T00:00:00',
        AppDateTo: this.addAppointmentForm.value.toDt + 'T00:00:00',
        AppTimefrom: this.frtime,
        // AppTimeto: this.toTm,
        AppTimeto: updatedToTime,
        Assets: this.addAppointmentForm.value.assets,
        ConferenceId: this.addAppointmentForm.value.conferenceId == '' ? 0 : parseInt(this.addAppointmentForm.value.conferenceId),
        // AppTypeID: this.getAppTypeId,
        AppTypeID: 1,  // hardcoded
        Gender: this.addAppointmentForm.value.gender,
        CanteenFoodAllow: this.allowedFood,
        // ApprovalRequired: this.approvalAuthority,
        // ApprovalRequired: "Y", // hardcoded
        ApprovalRequired: this.approvalAuthority,
        // ApprovPersonID: this.addAppointmentForm.value.autherityPerson,
        ApprovPersonID: String(empID),
        IDProofImage: null,

        UserID: parseInt(this.userId),

        // 
        // FileName:"abc.jpeg",
        // Content:"image/jpeg",
        // Dynamically set FileName and Content based on uploaded file
        FileName: this.file_emp?.name || null,  // Use the name of the uploaded file
        Content: this.file_emp?.type || null,  // Use the MIME type of the uploaded file

        // ApprovalSend: this.ApprovalSend,
        // ApprovalSend: 'hostApproval',
        ApprovalSend: 'employeeApproval',
        // 

        idProof: this.addAppointmentForm.value.idProof,
        // IDProofNumber: this.addAppointmentForm.value.IDProofNumber,
        IDProofNumber: encryptedPassword,
        AccessPointID: this.addAppointmentForm.value.AccessPointID ? this.addAppointmentForm.value.AccessPointID : 0,
        GateId: this.addAppointmentForm.value.GateId ? this.addAppointmentForm.value.GateId : 0,
        IsITAssetApprovalRequired: this.addAppointmentForm.value.IsITAssetApprovalRequired ? 1 : 0,
        IsSecurityLevelRequired: this.addAppointmentForm.value.IsSecurityLevelRequired ? 1 : 0,
        IsMobileHandsetAllowed: this.addAppointmentForm.value.IsMobileHandsetAllowed ? 1 : 0,   // NEW
        ITAssetList: this.buildITAssetList(),
        co_VisiDatas: coVisiDatas,
        createdFrom: "Invite",

        //hardcoded values
        GroupID: "",
      };
      // const element = document.getElementById('btnSave') as HTMLInputElement;
      // if (element) {
      //   element.disabled = true;
      // }
      //console.log(data);
      this.spinner.show();
      console.log("Updated End Time:", data.AppTimeto);

      this.isSubmitting = true;
      this.dataservice.createRecord('Appointment/InsertVisitorAppointmenntData', data).pipe(
        delay(1000),
        finalize(() => { this.isSubmitting = false; })
      ).subscribe(

        (res) => {
          debugger
          if (res > 0) {
            debugger
            this.visiId = res;
            this.uploadVisitorPhoto(res, this.image1);   // add this line

            this.spinner.hide()



            // whasupt



            const formattedDate = this.datePipe.transform(this.getfromDate, 'd');
            const formattedMonth = this.datePipe.transform(this.getfromDate, 'MMM');
            const formattedYear = this.datePipe.transform(this.getfromDate, 'yyyy');
            const formattedFromTime = this.datePipe.transform(this.getfromTime, 'h:mm a');
            const formattedToTime = this.datePipe.transform(this.gettoTime, 'h:mm a');

            const daySuffix = this.getDaySuffix(parseInt(this.formattedDate, 10));


            const htmlContent = `
  <div style="background-color: #fff; max-width: 600px; padding: 20px; border: 2px solid #007bff; border-radius: 10px;">
  <img src="assets/img/_2782890149008.png" alt="SmartGate Logo" style="width: 90px; margin-top: 20px;">

  <div class="appointment-details" style="text-align: left; margin-top: 20px;">
  //   <p>Dear ${this.VisiName}, <br> scheduled meeting details are:<br><br> Meeting with ${this.getHostNameData} from ${this.compName}</p>
  
  //   <p><span style="font-weight: bold; color: #000;">Date:
  //     ${formattedDate}<sup>${daySuffix}</sup> ${formattedMonth}, ${formattedYear}  ${formattedFromTime} to ${formattedToTime}
  //     </span>
  //   </p>
  //   <p>Your appointment No: ${this.visiId}</p>

  //      <p >Thank You! <br>  Best regards, <br>${this.compName}</p>
        
  // </div>
  // <div style="text-align: right;">
  //   <img src="assets/img/girl-ill.png" alt="Illustration" style="width: 100%; max-width: 300px;">
  // </div>
  // </div>
  // `;
            //             // Create a container div and inject the HTML content
            //             const container = document.createElement('div');
            //             container.innerHTML = htmlContent;
            //             container.style.position = 'absolute';
            //             container.style.top = '-9999px'; // Position off-screen so it is not visible

            //             // Append to the body (temporary for capturing)
            //             document.body.appendChild(container);


            //             // const element = document.getElementById('appointmentDetails');


            //             if (container) {
            //               html2canvas(container).then((canvas) => {
            //                 // Convert the canvas to a data URL (base64)
            //                 const base64Image = canvas.toDataURL('image/png');
            //                 console.log("export image for whatsup", base64Image)
            //                 // this.getWhatsupImage=base64Image
            //                 if(this.noApproval=="Yes"){
            //                   this.getWhatsupImageAPP(base64Image, this.visiId)
            //                 }


            //               });
            //             }




            // whasupt


            // this.toastr.success('Appoinment Details Saved Successfully..!')
            const modalElement = document.getElementById('exampleModal');
            if (modalElement) {
              const modal = new bootstrap.Modal(modalElement);
              modal.show();
            }

            this.spinner.hide();
            if (this.roleName == "Security" && this.unScheduledApproval == "Yes") {
              this.router.navigate(['auth/security/print-pass'])
            }
            else if (this.roleName == "Security" && this.unScheduledApproval == "No") {
              this.router.navigate(['/auth/un-visitor', { id: this.visiId, covisiId: 0 }])

            }
            else {
              // this.router.navigate(['auth/list'])
              this.addAppointmentForm.reset();
              this.itAssetList.clear();                       // add this

              this.resetCameraState();
              this.visitorDetail = true
              this.appoinment = false;
              this.covisitor = false;
              // this.router.navigate(['login'])

            }




            // this.toastr.success('Appoinment Details Saved Successfully..!')
            // if (this.covisitors.length != 0) {

            // this.router.navigate(['auth/list'])
            // }

            // Add this whats api with covisitor
          }
          else if (res == -2) {
            this.toastr.error('You cannot able to create the appointment for Blacklisted visitors..!')
            this.spinner.hide();
          }
          else if (res == 0) {
            this.toastr.error('You cannot able to create the appointment for Blacklisted visitors..!')
            this.spinner.hide();
          }
          else if (res == -4) {
            this.toastr.error('The host is currently unavailable. Kindly choose another time slot..!')
            this.spinner.hide();
          }
          else {
            this.toastr.error('Server Side Error..!')
            this.spinner.hide();
          }

        },
        (err) => {
          this.spinner.hide();
          this.toastr.error('Server Side Error..!');
        }
      );
    }

  uploadVisitorPhoto(appId: number, photo: Blob) {
    if (!photo) { return; }
    const form = new FormData();
    form.append('Filedata', photo, 'visitor_photo.jpg');
    form.append('Covisiid', '0');
    form.append('AppID', String(appId));
    this.dataservice
      .createRecord1('Appointment/InsertVisitorImg?UserID=' + this.userId, form)
      .subscribe(
        (r) => console.log('Visitor photo uploaded', r),
        () => this.toastr.error('Visitor photo upload failed')
      );
  }

    GetUnScheduledApprovalCheck() {
      this.dataservice.getRecordsNoFilter('ApprovalSetting/GetUnScheduledApprovalCheck?UserID=' + this.userId).subscribe(res => {
        console.log(res)
        this.unScheduledApproval = res[0].unScheduledApproval
        sessionStorage.setItem("unScheduledApproval", this.unScheduledApproval)
        // if(res>0){
        // this.router.navigate(['auth/security/print-pass'])
        // let obj1={
        //     Command: "HOSTAPPROVE",
        //     AppID: parseInt(visiId)

        // }
        // this.sendHostSMS(obj1)
        // let obj={

        //   Command:"INSERT",
        //   AppID:parseInt(this.appId)
        // }
        // this.sendSms(obj);
        console.log("success");
        // }
      }, (err) => {
        //// console.log(err.error.error);
        if (err.error.text == "OK") {
          console.log(err.error.text);
        }
        else {
          console.log(err.error.text);

        }
      })
    }


    sendUnscheduleMail(data) {
      this.dataservice.createRecord('Email/SendUnscheduleHostEmail', data).subscribe(res => {
        console.log(res)
        if (res > 0) {
          this.router.navigate(['auth/security/print-pass'])
          // let obj1={
          //     Command: "HOSTAPPROVE",
          //     AppID: parseInt(visiId)

          // }
          // this.sendHostSMS(obj1)
          // let obj={

          //   Command:"INSERT",
          //   AppID:parseInt(this.appId)
          // }
          // this.sendSms(obj);
          console.log("success");
        }
      }, (err) => {
        //// console.log(err.error.error);
        if (err.error.text == "OK") {
          console.log(err.error.text);
        }
        else {
          console.log(err.error.text);

        }
      })
    }
    onVehicleInput(event: Event) {
      const input = event.target as HTMLInputElement;
      const clean = input.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().substring(0, 15);
      if (input.value !== clean) input.value = clean;
      this.addAppointmentForm.get('vehicleNumber')?.setValue(clean, { emitEvent: false });
    }
    // getWhatsupImageAPP(image: any, visiId: any) {

    //   const form = new FormData();

    //   form.append('UserID', this.userId)
    //   form.append('AppointmentImage', image)
    //   form.append('AppID', visiId)

    //   this.dataservice.createRecord1('Appointment/WhatsAppAppointmentImageUpload', form).subscribe(res => {
    //     console.log(res)
    //     if (res == 1) {

    //       console.log("success")
    //     }
    //   }, (err) => {
    //     console.log(err.error.text);
    //     if (err.status === 0) {
    //       this.toastr.error('Server Side Error');
    //     }
    //   })
    // }

    SaveCovisitor(data) {
      debugger
      this.dataservice.createRecord('Appointment/InsertCoVisitorEntry?UserID=' + this.userId, data).subscribe((res) => {

        console.log("covisi res data", data)
        console.log("covisi res", res)
        if (res > 0) {


          this.Covisiresult = res


          if (this.Covisiresult > 1) {
            debugger
            if (this.roleName == 'Security') {
              var empID: any = this.addAppointmentForm.value.empId;
              if (this.roleName == 'Security' && this.unScheduledApproval == "true") {

                let obj2 = {
                  HostID: parseInt(empID),
                  AppID: parseInt(this.visiId),
                }
                this.sendUnscheduleMail(obj2);

              }
              else {
                this.router.navigate(['/auth/un-visitor', { id: this.visiId, covisiId: 0 }])
              }
            }
            else {
              if (this.visiCat === 'Yes') {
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
              else {
                let reqMail = {
                  AppID: parseInt(this.visiId),
                  VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
                }
                this.sendApproval(reqMail);
              }
            }


          }

        } else {
          this.toastr.error('Something Went wrong in covisitor details');

        }
      });

    }
    //////////////////mail 
    sendApproval(obj) {
      this.dataservice.createRecord('Email/SendApprovalEmailApprovelAuthPerson?UserID=' + this.userId, obj).subscribe(res => {
        console.log(res)
        if (res == 1) {

          console.log("success")
        }
      }, (err) => {
        console.log(err.error.text);
        if (err.status === 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }
    sendMail(data) {
      this.dataservice.createRecord('Email/SendVisitorEmailSMSConfirm', data).subscribe(res => {
        console.log(res)
        if (res > 0) {
          // this.router.navigate(['auth/list'])

          console.log("success");
        }
      }, (err) => {
        //// console.log(err.error.error);
        if (err.error.text == "OK") {
          console.log(err.error.text);
        }
        else {
          console.log(err.error.text);

        }
      })
    }
    sendAppoveMail(data) {
      this.dataservice.createRecord('Email/SendApprovalEmailFirstLevel', data).subscribe(res => {
        console.log(res)
        if (res == 1) {
          // this.router.navigate(['auth/list'])
          console.log("success")
        }
      }, (err) => {
        console.log(err.error.text);
        if (err.status === 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }



    ///////
    getMaleID(event) {
      this.cogender = event.target.value;
    }
    getFemaleID(event) {
      this.cogender = event.target.value;
    }
    getOtherID(event) {
      this.cogender = event.target.value;
    }
    // tslint:disable-next-line:typedef
    add() {
      debugger
      const element = document.getElementById('txtval') as HTMLInputElement;
      const element1 = document.getElementById('txtval2') as HTMLInputElement;
      // const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;

      const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;
      const element6 = document.getElementById('getIdproof') as HTMLInputElement;

      const maleRadio = document.getElementById('gender') as HTMLInputElement;
      const femaleRadio = document.getElementById('fgender') as HTMLInputElement;
      const otherRadio = document.getElementById('other') as HTMLInputElement;


      // if (element.value == '' && element1.value == '') {

      if (element.value == '') {
        this.toastr.error('Please Add Covisitor Name');
      }



      else if (element1.value == "") {
        this.toastr.error('Please enter CoVisitor Contact No.');
      }
      else if (/^0+$/.test(element1.value)) {
        this.toastr.error('Please enter Valid CoVisitor Contact No.');
      }
      else if (this.CovisiBlack == true) {
        this.toastr.error('The existing visitor has already been added to the blacklist...!');
      }
      // else if( this.getIdproofvalue!="" &&  this.idProofInputValue.value=="" ){
      //   this.toastr.error('If you select the ID proof then ID Proof No. is Mandatory.....!')
      // }
      else if ((element6.value) && (element5.value == '' || element5.value == undefined)) {
        this.toastr.error('If you select the ID proof then ID Proof No. is Mandatory.....!')
      }
      else if ((element6.value == '' || element5.value == undefined) && (element5.value)) {
        this.toastr.error('Select ID Proof is Mandatory........!')
      }




      // else if (maleRadio.value == '' && femaleRadio.value == ''  && otherRadio.value == '') {
      //   this.toastr.error('Please select Gender...!');
      // }
      // else if (this.cogender == '') {
      //   this.toastr.error('Please Add Gender');
      // }
      else if (element1.value.length == 10) {
        this.add_Covisitor = 1;
        this.covisitors.push({
          covisiName: element.value,
          covisiNumber: element1.value,
          gender: this.cogender,
          Co_IDProofID: this.getIdproofvalue,
          Co_IDProofNumber: element5.value,
          Co_IDProofImage: this.Co_IDProofImage || null,
          FileName: this.covisifile_emp?.name || null,  // Use the name of the uploaded file
          Content: this.covisifile_emp?.type || null,

        });
        element.value = '';
        element1.value = '';
        element5.value = '';

        element6.value = '';
        this.covisifilnm = '';




        maleRadio.checked = true;
        femaleRadio.checked = false;
        otherRadio.checked = false;
        // this.getIdproofvalue=''
        // this.Co_IDProofImage=''
        this.covisitors;
      } else {
        this.toastr.error('Mobile Number Should be in 10 digit');
      }

    }
    // tslint:disable-next-line:typedef
    addCovisi() {
      debugger



      this.showtable = true;

      // pp
      // Validate ID proof before saving
      //  const idProofInput = document.getElementById('txtvalIDProof') as HTMLInputElement;
      //  if (idProofInput && !this.validateIDProof(idProofInput.value)) {
      //    alert(this.validationMessage); // Show validation message
      //    return; // Stop execution if invalid
      //  }

      // pp

      //  if(this.getIdproofvalue!="" &&  this.idProofInputValue.value=="" ){
      //   this.toastr.error('If you select the ID proof then ID Proof No. is Mandatory.....!')
      // }

      if (this.CovisiNumber == this.addAppointmentForm.value.mobileNumber) {
        this.toastr.error("Visitor & Co-visitor Mobile No. should not be Same..")
      }

      else if (this.covisitors.length <= 4) {
        this.add();
      } else {

        this.toastr.error("You cannot add more than 5 co-visitors..")
        const element = document.getElementById('txtval') as HTMLInputElement;
        const element1 = document.getElementById('txtval2') as HTMLInputElement;
        const element2 = document.getElementById('txtval3') as HTMLInputElement;
        const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;

        if (element) {
          element.disabled = true;
        }
        element1.disabled = true;
        element1.value = '';
        element.value = '';
        element2.value = '';
        element5.value = '';
        this.getIdproofvalue = ''
        this.Co_IDProofImage = ''
        document.getElementById("txtval3").innerHTML = element2.value;
      }
      // //console.log(this.covisitors)
    }


    // validateIDProof1(inputValue: string): boolean {
    //   const patterns = {
    //     AadhaarCard: /^[0-9]{12}$/, // Aadhaar: 12 digits
    //     PanCard: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, // PAN: ABCDE1234F
    //     DrivingLicence: /^[A-Z0-9-]{5,20}$/, // License: Alphanumeric with optional dashes
    //     VoterId: /^[A-Z]{3}[0-9]{7}$/, // Voter ID: ABC1234567
    //   };

    //   // Get the selected pattern
    //   const pattern = patterns[this.selectedIDProof];

    //   if (!pattern) {
    //     this.validationMessage = 'Please select an ID proof type.';
    //     return false; // Validation failed
    //   }

    //   if (!pattern.test(inputValue)) {
    //     this.validationMessage = `Invalid format for ${this.selectedIDProof}.`;
    //     return false; // Validation failed
    //   }

    //   this.validationMessage = ''; // Clear error if valid
    //   return true; // Validation successful
    // }


    // tslint:disable-next-line:typedef


    editArr(i) {
      debugger
      console.log("Govardhan", i);

      debugger
      // //console.log(i)
      this.showEdit = false;
      this.showUpdate = true;
      const selectData = this.covisitors[i];
      console.log("selectData", selectData.co_IDProofImage);
      if (selectData.co_IDProofImage != "") {
        this.covisiNewImage = selectData.co_IDProofImage
        this.showcovisiImage = true
      }


      this.cid = i;
      const element = document.getElementById('txtval') as HTMLInputElement;
      const element1 = document.getElementById('txtval2') as HTMLInputElement;
      const element2 = document.getElementById('gender') as HTMLInputElement;
      const element3 = document.getElementById('fgender') as HTMLInputElement;
      const element4 = document.getElementById('other') as HTMLInputElement;
      const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;
      const element6 = document.getElementById('getIdproof') as HTMLInputElement;
      const element7 = document.getElementById('downImg') as HTMLInputElement
      element.value = selectData.covisiName;
      element1.value = selectData.covisiNumber;
      // element5.value = selectData.Co_IDProofNumber;
      // element6.value = selectData.Co_IDProofID;

      // new pp
      if (selectData.co_IDProofNumber) {
        try {
          // Trim and replace incorrect characters
          const encryptedValue = selectData.co_IDProofNumber.trim().replace(/ /g, "+");

          console.log("Processed Encrypted Value:", encryptedValue);

          // Decode Base64 encrypted value
          const encryptedBytes = forge.util.decode64(encryptedValue);

          console.log("Encrypted Bytes Length:", encryptedBytes.length);

          // Load RSA Private Key
          const rsaPrivateKey = forge.pki.privateKeyFromPem(this.privateKey);

          console.log("Private Key Loaded");

          // Validate the encrypted message length
          const keySize = rsaPrivateKey.n.bitLength() / 8;
          console.log("Expected Encrypted Message Length:", keySize);

          if (encryptedBytes.length !== keySize) {
            throw new Error(`Invalid encrypted message length! Expected: ${keySize}, Got: ${encryptedBytes.length}`);
          }

          // Decrypt the data
          this.DecryptedValue = rsaPrivateKey.decrypt(encryptedBytes, "RSAES-PKCS1-V1_5");

          // Assign decrypted value to selectData
          selectData.co_IDProofNumber = this.DecryptedValue;

          console.log("Decrypted Value:", this.DecryptedValue);
        } catch (error) {
          console.error("Error decrypting:", error);
        }
      }

      // new pp



      // new
      if (selectData.co_IDProofNumber && selectData.co_IDProofNumber !== 'undefined') {
        element5.value = selectData.co_IDProofNumber;
      }
      // new

      if (selectData.Co_IDProofNumber == "" || selectData.Co_IDProofNumber == undefined) {
        // element5.value = selectData.co_IDProofNumber;
        if (selectData.Co_IDProofNumber && selectData.Co_IDProofNumbe !== 'undefined') {
          element5.value = selectData.co_IDProofNumber;
        }


        element6.value = selectData.co_IDProofID;

        if (selectData.co_IDProofImage != "") {
          element7.value = this.covisiNewImage
        }

        console.log("hhh", element7.value);

      }
      else {
        element5.value = selectData.Co_IDProofNumber;
        element6.value = selectData.Co_IDProofID;
      }

      if (selectData.gender.trim() == 'M') {
        element2.checked = true;
      }
      else if (selectData.gender.trim() == 'F') {
        element3.checked = true;

      }
      else {
        element4.checked = true;
      }
      selectData.co_IDProofID
      selectData.co_IDProofImage

      // this.uploadImage1 = selectData.Co_IDProofImage

      if (selectData.co_IDProofImage != "") {

        this.uploadImage1 = selectData.co_IDProofImage
      }


      this.covisifilnm = selectData.fileName
      this.cogender = selectData.gender

      // element2.value = selectData.gender;
      // //console.log(selectData)

    }

    // editArr(i) {
    //   debugger;
    //   console.log("Govardhan", i);

    //   this.showEdit = false;
    //   this.showUpdate = true;
    //   const selectData = this.covisitors[i];
    //   console.log("selectData", selectData.co_IDProofImage);

    //   if (selectData.co_IDProofImage !== "") {
    //       this.covisiNewImage = selectData.co_IDProofImage;
    //       this.showcovisiImage = true;
    //   }

    //   this.cid = i;
    //   const element = document.getElementById('txtval') as HTMLInputElement;
    //   const element1 = document.getElementById('txtval2') as HTMLInputElement;
    //   const element2 = document.getElementById('gender') as HTMLInputElement;
    //   const element3 = document.getElementById('fgender') as HTMLInputElement;
    //   const element4 = document.getElementById('other') as HTMLInputElement;
    //   const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;
    //   const element6 = document.getElementById('getIdproof') as HTMLInputElement;
    //   const element7 = document.getElementById('downImg') as HTMLInputElement;

    //   element.value = selectData.covisiName;
    //   element1.value = selectData.covisiNumber;


    // if (selectData.co_IDProofNumber) {
    //   try {
    //     // Trim and replace incorrect characters
    //     const encryptedValue = selectData.co_IDProofNumber.trim().replace(/ /g, "+");

    //     console.log("Processed Encrypted Value:", encryptedValue);

    //     // Decode Base64 encrypted value
    //     const encryptedBytes = forge.util.decode64(encryptedValue);

    //     console.log("Encrypted Bytes Length:", encryptedBytes.length);

    //     // Load RSA Private Key
    //     const rsaPrivateKey = forge.pki.privateKeyFromPem(this.privateKey);

    //     console.log("Private Key Loaded");

    //     // Validate the encrypted message length
    //     const keySize = rsaPrivateKey.n.bitLength() / 8;
    //     console.log("Expected Encrypted Message Length:", keySize);

    //     if (encryptedBytes.length !== keySize) {
    //       throw new Error(`Invalid encrypted message length! Expected: ${keySize}, Got: ${encryptedBytes.length}`);
    //     }

    //     // Decrypt the data
    //     this.DecryptedValue = rsaPrivateKey.decrypt(encryptedBytes, "RSAES-PKCS1-V1_5");

    //     // Assign decrypted value to selectData
    //     selectData.co_IDProofNumber = this.DecryptedValue;

    //     console.log("Decrypted Value:", this.DecryptedValue);
    //   } catch (error) {
    //     console.error("Error decrypting:", error);
    //   }
    // }




    //   // **Assign decrypted or original value to input**
    //   element5.value = selectData.co_IDProofNumber || "";

    //   if (selectData.Co_IDProofID) {
    //       element6.value = selectData.Co_IDProofID;
    //   }

    //   if (selectData.co_IDProofImage !== "") {
    //       element7.value = this.covisiNewImage;
    //   }

    //   console.log("Final ID Proof Value:", element5.value);

    //   if (selectData.gender.trim() === 'M') {
    //       element2.checked = true;
    //   } else if (selectData.gender.trim() === 'F') {
    //       element3.checked = true;
    //   } else {
    //       element4.checked = true;
    //   }

    //   if (selectData.co_IDProofImage !== "") {
    //       this.uploadImage1 = selectData.co_IDProofImage;
    //   }

    //   this.covisifilnm = selectData.fileName;
    //   this.cogender = selectData.gender;
    // }




    downloadImage1New() {
      debugger
      if (!this.covisiNewImage) {
        console.error("No image available for download.");
        return;
      }

      // Open the image in a new window/tab
      const newWindow = window.open(this.covisiNewImage, '_blank');

      // Make sure the window opened and has content loaded before triggering download
      if (newWindow) {
        // Wait for the new window to fully load (optional)
        newWindow.onload = () => {
          // Create an anchor element to download the image
          const link = document.createElement('a');
          link.href = this.covisiNewImage;
          link.download = 'ID_Proof_Image.jpg'; // Set the filename for download

          // Trigger the download
          link.click();

          // Close the new window after download (optional)
          newWindow.close();
        };
      } else {
        console.error("Failed to open new window.");
      }
    }



    // afterUpdateedit(i){

    // }
    // tslint:disable-next-line:typedef
    deleteArr(i, covisiid) {
      debugger
      // //console.log(i)
      this.covisitors.splice(i, 1);
      // tslint:disable-next-line:no-unused-expression
      this.covisitors;
      if (this.covisitors.length < 5) {
        const element = document.getElementById('txtval') as HTMLInputElement;
        const element1 = document.getElementById('txtval2') as HTMLInputElement;
        const element2 = document.getElementById('txtval3') as HTMLInputElement;
        const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;

        if (element) {
          element.disabled = false;
        }

        if (element1) {
          element1.disabled = false;
        }

        if (element2) {
          element2.disabled = false;
        }

        if (element5) {
          element5.disabled = false;
        }

      }

      this.dataservice.createRecord('Appointment/RemoveCovisitor?AppID=' + this.appID + '&Covisiid=' + covisiid, {}).subscribe(res => {
        if (res == 1) {
          this.toastr.success("Co-visitor deleted Successfully..!")
        }
      })
    }
    // tslint:disable-next-line:typedef
    // updateCovisi() {
    //   debugger
    //   const filterlist = [];
    //   const element = document.getElementById('txtval') as HTMLInputElement;
    //   const element2 = document.getElementById('txtval2') as HTMLInputElement;
    //   const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;
    //   const element6 = document.getElementById('getIdproof') as HTMLInputElement;

    //    // Retrieve the gender radio buttons
    // const maleRadio = document.getElementById('gender') as HTMLInputElement;
    // const femaleRadio = document.getElementById('fgender') as HTMLInputElement;

    //   const data = {
    //     covisiName: element.value,
    //   };
    //   const data1 = {
    //     covisiNumber: element2.value,
    //   };
    //   const data2 ={
    //     gender:this.cogender
    //   };
    //   const data3 ={
    //     Co_IDProofNumber:element5.value
    //   };
    //   const data4 ={
    //     Co_IDProofID:element6.value
    //   };
    //   if (data.covisiName === '' && data1.covisiNumber === '' && data2.gender === '') {
    //     this.toastr.error('Please Add Covisitor Name');
    //   } else {
    //     // tslint:disable-next-line:variable-name
    //     const filter_List = [];
    //     const filtergender =[];
    //     const filter_IDProofNumber = [];
    //     const Co_IDProofID = [];
    //     filterlist.push(data.covisiName);
    //     filter_List.push(data1.covisiNumber);
    //     filtergender.push(data2.gender);

    //     filter_IDProofNumber.push(data3.Co_IDProofNumber);

    //     Co_IDProofID.push(data4.Co_IDProofID);

    //     this.covisitors[this.cid].covisiName = filterlist.toString();
    //     this.covisitors[this.cid].covisiNumber = filter_List.toString();
    //     this.covisitors[this.cid].gender = filtergender.toString();
    //     this.covisitors[this.cid].co_IDProofNumber = filter_IDProofNumber.toString();
    //     this.covisitors[this.cid].co_IDProofID = Co_IDProofID.toString();
    //     console.log(this.covisitors);

    //     element.value = '';
    //     element2.value = '';
    //     this.showUpdate = false;
    //     this.showEdit = true;
    //  // Uncheck radio buttons
    //  element.checked = false;
    //  element2.checked = false;

    //     // Uncheck the radio buttons
    //     maleRadio.checked = false;
    //     femaleRadio.checked = false;


    //     element5.value = '';
    //     element6.value = '';


    //   }
    // }

    removeNonAlphabets(event: any) {
      let input = event.target.value;
      event.target.value = input.replace(/[^a-zA-Z\s]/g, ''); // Remove everything except letters & spaces
    }


    // NEW COVISI CODE UPDATE
    updateCovisi() {
      debugger;

      if (this.covisitors.length <= 4) {
        if (this.CovisiBlack == true) {
          this.toastr.error('The existing visitor has already been added to the blacklist...!');
        }

        else {

          const filterlist = [];
          const element = document.getElementById('txtval') as HTMLInputElement;
          const element2 = document.getElementById('txtval2') as HTMLInputElement;
          const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;
          const element6 = document.getElementById('getIdproof') as HTMLInputElement;

          const maleRadio = document.getElementById('gender') as HTMLInputElement;
          const femaleRadio = document.getElementById('fgender') as HTMLInputElement;
          const otherRadio = document.getElementById('other') as HTMLInputElement;

          if (/^0+$/.test(element2?.value.trim())) {
            this.toastr.error('Please enter Valid CoVisitor Contact No.');
            return;
          }

          // Retrieve form data
          const data = {
            covisiName: element?.value.trim(),
            covisiNumber: element2?.value.trim(),
            gender: this.cogender?.trim(),
            Co_IDProofNumber: element5?.value.trim(),
            Co_IDProofID: element6?.value.trim(),
          };

          // Validation for empty fields
          if (!data.covisiName) {
            this.toastr.error('Please enter Co-visitor Name');
            return;
          }



          if (!data.covisiNumber) {
            this.toastr.error('Please enter Co-visitor Number');
            return;
          }

          if (data.covisiNumber.length != 10) {
            this.toastr.error('Mobile Number Should be in 10 digit');
            return;
          }
          // if(this.getIdproofvalue!="" &&  element5.value=="" && element6.value!=""){
          //   this.toastr.error('If you select the ID proof then ID Proof No. is Mandatory.....!')
          // }

          if ((element6.value) && (element5.value == '' || element5.value == undefined)) {
            this.toastr.error('If you select the ID proof then ID Proof No. is Mandatory.....!')
          }
          else if ((element6.value == '' || element5.value == undefined) && (element5.value)) {
            this.toastr.error('Select ID Proof is Mandatory........!')
          }

          else {
            const filter_List = [];
            const filtergender = [];
            const filter_IDProofNumber = [];
            const Co_IDProofID = [];

            filterlist.push(data.covisiName);
            filter_List.push(data.covisiNumber);
            filtergender.push(data.gender);
            filter_IDProofNumber.push(data.Co_IDProofNumber);
            Co_IDProofID.push(data.Co_IDProofID);

            this.covisitors[this.cid].co_IDProofImage = this.Co_IDProofImage;
            this.covisitors[this.cid].Content = this.Content;
            this.covisitors[this.cid].FileName = this.FileName;

            this.covisitors[this.cid].covisiName = filterlist.toString();
            this.covisitors[this.cid].covisiNumber = filter_List.toString();
            this.covisitors[this.cid].gender = filtergender.toString();
            this.covisitors[this.cid].Co_IDProofNumber = filter_IDProofNumber.toString();
            this.covisitors[this.cid].Co_IDProofID = Co_IDProofID.toString();

            console.log(this.covisitors);
            element.value = '';
            element2.value = '';
            element5.value = '';
            element6.value = '';
            this.covisifilnm = '';
            maleRadio.checked = true;
            femaleRadio.checked = false;
            otherRadio.checked = false;

            this.showUpdate = false;
            this.showEdit = true;
          }
        }
      } else {

        this.toastr.error("You cannot add more than 5 co-visitors..")



      }

      // Proceed with update if all validations pass

    }

    // OLD UPDATE COVISI CODE
    // updateCovisi() {
    //   debugger;
    //   const filterlist = [];
    //   const element = document.getElementById('txtval') as HTMLInputElement;
    //   const element2 = document.getElementById('txtval2') as HTMLInputElement;
    //   const element5 = document.getElementById('txtvalIDProof') as HTMLInputElement;
    //   const element6 = document.getElementById('getIdproof') as HTMLInputElement;

    //   const maleRadio = document.getElementById('gender') as HTMLInputElement;
    //   const femaleRadio = document.getElementById('fgender') as HTMLInputElement;
    //   const otherRadio = document.getElementById('other') as HTMLInputElement;

    //   const data = {
    //     covisiName: element.value,
    //   };
    //   const data1 = {
    //     covisiNumber: element2.value,
    //   };
    //   const data2 = {
    //     gender: this.cogender
    //   };
    //   const data3 = {
    //     Co_IDProofNumber: element5.value
    //   };
    //   const data4 = {
    //     Co_IDProofID: element6.value
    //   };

    //   if (data.covisiName === '' && data1.covisiNumber === '' && data2.gender === '') {
    //     this.toastr.error('Please Add Covisitor Name');
    //   } else {
    //     const filter_List = [];
    //     const filtergender = [];
    //     const filter_IDProofNumber = [];
    //     const Co_IDProofID = [];

    //     filterlist.push(data.covisiName);
    //     filter_List.push(data1.covisiNumber);
    //     filtergender.push(data2.gender);
    //     filter_IDProofNumber.push(data3.Co_IDProofNumber);
    //     Co_IDProofID.push(data4.Co_IDProofID);
    //     this.covisitors[this.cid].co_IDProofImage = this.Co_IDProofImage;

    //     this.covisitors[this.cid].Content = this.Content;

    //     this.covisitors[this.cid].FileName = this.FileName;

    //     Co_IDProofImage: this.Co_IDProofImage || null,

    //     this.covisitors[this.cid].covisiName = filterlist.toString();
    //     this.covisitors[this.cid].covisiNumber = filter_List.toString();
    //     this.covisitors[this.cid].gender = filtergender.toString();

    //     this.covisitors[this.cid].Co_IDProofNumber = filter_IDProofNumber.toString();
    //     this.covisitors[this.cid].Co_IDProofID = Co_IDProofID.toString();


    //     console.log(this.covisitors);

    //     element.value = '';
    //     element2.value = '';
    //     element5.value = '';
    //     element6.value = '';
    //     this.covisifilnm = ''
    //     maleRadio.checked = false;
    //     femaleRadio.checked = false;
    //     otherRadio.checked = false;

    //     this.showUpdate = false;
    //     this.showEdit = true;
    //   }
    // }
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
    editVisitor(visiId, covisiId) {
      debugger
      // this.spinner.show();
      this.covisiID = covisiId;
      this.dataservice.createRecord(
        'Appointment/GetAppointmentDeatilsByAppID?AppID=' + visiId + '&CovisiID=' + covisiId,
        {}
      ).subscribe(
        (res) => {
          //  this.spinner.show();
          console.log('edited Data', res);
          this.filterlist = res;
          // empId

          if (this.filterlist.length !== 0) {
            this.visitorDetail = true;
            this.showList = false;
            // this.empID = this.filterlist[0]?.empid;
            this.empID = this.filterlist[0]?.hostName;


            this.filterInDate = this.filterlist[0]?.inDate;
            if (this.filterlist[0]?.inDate == "" || this.filterlist[0]?.inDate == null) {
              this.filterInDate = 'null'
              // alert("called conditioin")
            }

            // alert("this.filterInDate"+this.filterInDate)
            console.log("this.filterInDate", this.filterInDate)



            // this.empID=this.filterlist[0]?.empsrno
            this.VISIId = this.filterlist[0].visiID;
            this.approvalAuthority = this.filterlist[0].approvalRequired;
            if (this.approvalAuthority === "") {
              this.approvalAuthority = null
            }

            this.createdFromBulk = (this.filterlist[0]?.createdFrom);
            this.addAppointmentForm.controls.visitorName.setValue(this.filterlist[0]?.visiName);
            this.addAppointmentForm.controls.visiCatID.setValue(this.filterlist[0]?.visi_cat_id);
            this.addAppointmentForm.controls.companyName.setValue(this.filterlist[0]?.visiCompany);
            this.addAppointmentForm.controls.mobileNumber.setValue(this.filterlist[0]?.visiMobileNo);
            if (this.filterlist[0]?.visiEmailID != 'null') {
              this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            }
            // this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            this.addAppointmentForm.controls.autherityPerson.setValue(this.filterlist[0]?.approvPersonID);
            if (this.filterlist[0]?.visiAdd != 'null')
              this.addAppointmentForm.controls.address.setValue(this.filterlist[0]?.visiAdd);
            if (this.roleName != "Admin") {
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
            }
            //  if(this.roleName == 'User'  || this.roleName == 'Security'  || this.roleName == 'BranchAdmin' ){
            //   this.getConferenceDetails1(this.SessionbranchID);
            //   this.getDepartmentList1( this.SessionbranchID)
            //   this.getAccessPointList1(this.SessionbranchID)
            // }



            else {
              let branchId = this.filterlist[0]?.branchID_visit;




              this.addAppointmentForm.controls.branch.setValue(branchId);


              this.getDepartmentList1(branchId)
              this.getAccessPointList1(branchId)
            }
            if (this.roleName == "Security") {
              this.getDepartmentList1(this.SessionbranchID)
              this.getAccessPointList1(this.SessionbranchID)
            }

            if (this.roleName == "Admin" || this.roleName == "BranchAdmin") {
              this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);
            }

            // else{   
            //    let branchId = this.filterlist[0]?.branchID_visit;
            //   this.addAppointmentForm.controls.branch.setValue(branchId);
            // }

            const vd = this.filterlist[0]?.vehicleDetail;
            const hasVehicle = this.toBool(this.filterlist[0]?.isSecurityLevelRequired) || (!!vd && vd !== 'null');
            this.addAppointmentForm.controls.IsSecurityLevelRequired.setValue(hasVehicle);
            this.addAppointmentForm.controls.VehicleDetail.setValue(vd && vd !== 'null' ? vd : '');
            this.addAppointmentForm.controls.IsMobileHandsetAllowed
              .setValue(this.toBool(this.filterlist[0]?.isMobileHandsetAllowed));
            //this.getHostNameList(this.empno,branchId)
            if (this.filterlist[0]?.vehicleNo != 'null')
              this.addAppointmentForm.controls.vehicleNumber.setValue(this.filterlist[0]?.vehicleNo);
            let gender = this.filterlist[0].gender.trim()
            if (gender == 'M') {
              this.addAppointmentForm.controls.gender.setValue('M')
            }
            else if (gender == 'F') {
              this.addAppointmentForm.controls.gender.setValue('F')
            }
            else {
              this.addAppointmentForm.controls.gender.setValue('O')
            }
            // this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);

            var confID = this.filterlist[0]?.conferenceId
            this.addAppointmentForm.controls.conferenceId.setValue(confID);
            setTimeout(() => {
              if (this.roleName != "User") {
                // this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);
              }
              if (this.roleName == "User") {
                this.addAppointmentForm.controls.department.setValue(this.deptName);
              }
              // let branchId = this.filterlist[0]?.branchID_visit;
              // this.addAppointmentForm.controls.branch.setValue(branchId);
              if (this.StoreDeptid != 0) {
                this.getConferenceDetails1(this.filterlist[0]?.branchID_visit);
                // alert("not called")
              }

            }, 1000);

            this.StoreDeptid = this.filterlist[0]?.deptid_visit
            // alert(' this.StoreDeptid'+this.StoreDeptid)

            this.addAppointmentForm.controls.purpose.setValue(this.filterlist[0]?.purpose_id);
            this.addAppointmentForm.controls.empId.setValue(this.empID)
            if (this.filterlist[0]?.assets != 'null') {
              this.addAppointmentForm.controls.assets.setValue(this.filterlist[0]?.assets);
            }


            // new bind 
            this.filnm = this.filterlist[0]?.fileName
            this.idProofImage = this.filterlist[0]?.idProofImage
            console.log(" this.idProofImage", this.idProofImage)
            this.addAppointmentForm.controls.idProof.setValue(this.filterlist[0]?.idProof);

            if (this.filterlist[0]?.gateId == 0) {
              this.addAppointmentForm.controls.GateId.setValue("");
            }
            else {
              this.addAppointmentForm.controls.GateId.setValue(this.filterlist[0]?.gateId);
            }

            if (this.filterlist[0]?.accessPointID == 0) {
              this.addAppointmentForm.controls.AccessPointID.setValue("");
            }
            else {
              this.addAppointmentForm.controls.AccessPointID.setValue(this.filterlist[0]?.accessPointID);
            }


            if (this.filterlist[0]?.conferenceId == 0) {
              this.addAppointmentForm.controls.conferenceId.setValue("");
            }
            else {
              this.addAppointmentForm.controls.conferenceId.setValue(this.filterlist[0]?.conferenceId);
            }


            if (this.filterlist[0]?.visiDesigName != 'null') {
              this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);
            }
            // this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);

            // decrypt
            if (this.filterlist[0]?.idProofNumber) {
              // Replace spaces with `+` to handle incorrectly converted characters
              this.idProofNumberValue = this.filterlist[0]?.idProofNumber.replace(/ /g, '+');
              console.log('Processed User Name:', this.idProofNumberValue);

              try {
                // Load RSA private key
                const rsaPrivateKey = forge.pki.privateKeyFromPem(this.privateKey);

                console.log('Private Key Loaded');

                // Decode the encrypted Base64 message
                console.log('Encrypted Base64 Message:', this.idProofNumberValue);
                const encryptedMessageBytes = forge.util.decode64(this.idProofNumberValue);

                console.log('Encrypted Message Bytes Length:', encryptedMessageBytes.length);

                // Decrypt the message
                const decryptedMessage = rsaPrivateKey.decrypt(
                  encryptedMessageBytes,
                  'RSAES-PKCS1-V1_5'
                );

                this.DecryptedValue = decryptedMessage
                console.log('Decrypted UserName:', decryptedMessage);

                // Call forgotPassword API with the decrypted username
                // this.forgotPassword(decryptedMessage);
                // this.ForgotPass(decryptedMessage);
              } catch (error) {
                console.error('Error decrypting:', error);
              }
            }

            // decrypt


            if (this.filterlist[0]?.idProofNumber != 'null') {
              this.addAppointmentForm.controls.IDProofNumber.setValue(this.DecryptedValue)
              // this.addAppointmentForm.controls.IDProofNumber.setValue(this.filterlist[0]?.idProofNumber);

            }



            this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);


            //  let dataImage=this.filterlist[0]?.idProofImage
            // this.convertAllInE(dataImage)
            //  image for edit
            this.uploadImage = this.filterlist[0]?.idProofImage
            // this.addAppointmentForm.value.IDProofImage = this.uploadImage

            // image

            // image firebase


            // const firebaseUrl = this.filterlist[0]?.idProofImage

            // this.imageService.fetchImageAsBase64(firebaseUrl).then(
            //   base64 => {
            //     console.log('Base64 string:', base64);
            //     this.addAppointmentForm.value.IDProofImage = base64
            //   },
            //   error => {
            //     console.error('Error fetching image:', error);
            //   }
            // );



            // Get the image URL
            // const firebaseUrl = this.filterlist[0]?.idProofImage;

            // Fetch the image as Base64 and update the form value
            // if (firebaseUrl) {
            //   this.imageService.fetchImageAsBase64(firebaseUrl).then(
            //     (base64) => {
            //       console.log('Base64 string:', base64);
            //       this.addAppointmentForm.patchValue({ IDProofImage: base64 });  // Bind Base64 string to form field
            //     },
            //     (error) => {
            //       console.error('Error fetching image:', error);
            //     }
            //   );
            // }
            // const base64Url = btoa(firebaseUrl);

            // // Patch the Base64 string directly to the form value
            // this.addAppointmentForm.patchValue({
            //   IDProofImage: base64Url,  // Directly bind the Base64-encoded URL
            // });


            // this.addAppointmentForm.value.IDProofImage = base64

            // image firebase


            // new bind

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

            if (this.status != 1) {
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

            if (strDt == endDt && this.daydiff === 0) {
              this.showTime = true;
            } else {
              this.showTime = false;
            }

            // new pratik

            // this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);

            if (this.roleName == 'Admin') {
              // this.addAppointmentForm.controls.empId.setValue(this.empno);
              // this.addAppointmentForm.controls.branch.setValue(this.branch_ID)
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);

            }
            else if (this.roleName == 'BranchAdmin') {
              // this.addAppointmentForm.value.branch 
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);
              // this.addAppointmentForm.controls.empId.setValue(this.empName);
              // this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            else {
              // this.addAppointmentForm.value.branch 
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            var canteenF = this.filterlist[0].canteenFoodAllow.trim();
            if (canteenF === 'Y') {
              this.addAppointmentForm.controls.canteenFood.setValue(true)
            }
            else {
              this.addAppointmentForm.controls.canteenFood.setValue(false)

            }

            if (this.roleName == "Admin" || this.roleName == "BranchAdmin") {
              this.getHostNameList(this.userId, this.filterlist[0]?.branchID_visit, this.filterlist[0].deptid_visit)
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);

            }

            var selectdata = this.filterlist[0].covisitor;
            var selectData = this.filterlist.filter(item => item.visiName == selectdata[0]?.covisiName)
            console.log('selectData1111', selectData);

            this.editedCovisi = selectdata.length;

            this.spinner.hide();

          }



        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
            this.spinner.hide();
          }
        }
      );

    }
    ViewVisitor(visiId, covisiId) {
      debugger
      // this.spinner.show();
      this.covisiID = covisiId;
      this.dataservice.createRecord(
        'Appointment/GetAppointmentDeatilsByAppID?AppID=' + visiId + '&CovisiID=' + covisiId,
        {}
      ).subscribe(
        (res) => {
          //  this.spinner.show();
          console.log('edited Data', res);
          this.filterlist = res;
          // empId

          if (this.filterlist.length !== 0) {
            this.visitorDetail = true;
            this.showList = false;
            // this.empID = this.filterlist[0]?.empid;
            this.empID = this.filterlist[0]?.hostName;


            this.filterInDate = this.filterlist[0]?.inDate;
            if (this.filterlist[0]?.inDate == "" || this.filterlist[0]?.inDate == null) {
              this.filterInDate = 'null'
              // alert("called conditioin")
            }

            // alert("this.filterInDate"+this.filterInDate)
            console.log("this.filterInDate", this.filterInDate)



            // this.empID=this.filterlist[0]?.empsrno
            this.VISIId = this.filterlist[0].visiID;
            this.approvalAuthority = this.filterlist[0].approvalRequired;
            if (this.approvalAuthority === "") {
              this.approvalAuthority = null
            }

            this.createdFromBulk = (this.filterlist[0]?.createdFrom);
            this.addAppointmentForm.controls.visitorName.setValue(this.filterlist[0]?.visiName);
            this.addAppointmentForm.controls.visiCatID.setValue(this.filterlist[0]?.visi_cat_id);
            this.addAppointmentForm.controls.companyName.setValue(this.filterlist[0]?.visiCompany);
            this.addAppointmentForm.controls.mobileNumber.setValue(this.filterlist[0]?.visiMobileNo);
            if (this.filterlist[0]?.visiEmailID != 'null') {
              this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            }
            // this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            this.addAppointmentForm.controls.autherityPerson.setValue(this.filterlist[0]?.approvPersonID);
            if (this.filterlist[0]?.visiAdd != 'null')
              this.addAppointmentForm.controls.address.setValue(this.filterlist[0]?.visiAdd);
            if (this.roleName != "Admin") {
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
            }
            //  if(this.roleName == 'User'  || this.roleName == 'Security'  || this.roleName == 'BranchAdmin' ){
            //   this.getConferenceDetails1(this.SessionbranchID);
            //   this.getDepartmentList1( this.SessionbranchID)
            //   this.getAccessPointList1(this.SessionbranchID)
            // }



            else {
              let branchId = this.filterlist[0]?.branchID_visit;




              this.addAppointmentForm.controls.branch.setValue(branchId);


              this.getDepartmentList1(branchId)
              this.getAccessPointList1(branchId)
            }
            if (this.roleName == "Security") {
              this.getDepartmentList1(this.SessionbranchID)
              this.getAccessPointList1(this.SessionbranchID)
            }

            if (this.roleName == "Admin" || this.roleName == "BranchAdmin") {
              this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);
            }

            // else{   
            //    let branchId = this.filterlist[0]?.branchID_visit;
            //   this.addAppointmentForm.controls.branch.setValue(branchId);
            // }

            const vd = this.filterlist[0]?.vehicleDetail;
            const hasVehicle = this.toBool(this.filterlist[0]?.isSecurityLevelRequired) || (!!vd && vd !== 'null');
            this.addAppointmentForm.controls.IsSecurityLevelRequired.setValue(hasVehicle);
            this.addAppointmentForm.controls.VehicleDetail.setValue(vd && vd !== 'null' ? vd : '');
            //this.getHostNameList(this.empno,branchId)
            this.addAppointmentForm.controls.IsMobileHandsetAllowed
    .setValue(this.toBool(this.filterlist[0]?.isMobileHandsetAllowed));
            if (this.filterlist[0]?.vehicleNo != 'null')
              this.addAppointmentForm.controls.vehicleNumber.setValue(this.filterlist[0]?.vehicleNo);
            
            let gender = this.filterlist[0].gender.trim()
            if (gender == 'M') {
              this.addAppointmentForm.controls.gender.setValue('M')
            }
            else if (gender == 'F') {
              this.addAppointmentForm.controls.gender.setValue('F')
            }
            else {
              this.addAppointmentForm.controls.gender.setValue('O')
            }
            // this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);

            var confID = this.filterlist[0]?.conferenceId
            this.addAppointmentForm.controls.conferenceId.setValue(confID);
            setTimeout(() => {
              if (this.roleName != "User") {
                // this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);
              }
              if (this.roleName == "User") {
                this.addAppointmentForm.controls.department.setValue(this.deptName);
              }
              // let branchId = this.filterlist[0]?.branchID_visit;
              // this.addAppointmentForm.controls.branch.setValue(branchId);
              if (this.StoreDeptid != 0) {
                this.getConferenceDetails1(this.filterlist[0]?.branchID_visit);
                // alert("not called")
              }

            }, 1000);

            this.StoreDeptid = this.filterlist[0]?.deptid_visit
            // alert(' this.StoreDeptid'+this.StoreDeptid)

            this.addAppointmentForm.controls.purpose.setValue(this.filterlist[0]?.purpose_id);
            this.addAppointmentForm.controls.empId.setValue(this.empID)
            if (this.filterlist[0]?.assets != 'null') {
              this.addAppointmentForm.controls.assets.setValue(this.filterlist[0]?.assets);
            }


            // new bind 
            this.filnm = this.filterlist[0]?.fileName
            this.idProofImage = this.filterlist[0]?.idProofImage
            console.log(" this.idProofImage", this.idProofImage)
            this.addAppointmentForm.controls.idProof.setValue(this.filterlist[0]?.idProof);

            if (this.filterlist[0]?.gateId == 0) {
              this.addAppointmentForm.controls.GateId.setValue("");
            }
            else {
              this.addAppointmentForm.controls.GateId.setValue(this.filterlist[0]?.gateId);
            }

            if (this.filterlist[0]?.accessPointID == 0) {
              this.addAppointmentForm.controls.AccessPointID.setValue("");
            }
            else {
              this.addAppointmentForm.controls.AccessPointID.setValue(this.filterlist[0]?.accessPointID);
            }


            if (this.filterlist[0]?.conferenceId == 0) {
              this.addAppointmentForm.controls.conferenceId.setValue("");
            }
            else {
              this.addAppointmentForm.controls.conferenceId.setValue(this.filterlist[0]?.conferenceId);
            }


            if (this.filterlist[0]?.visiDesigName != 'null') {
              this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);
            }
            // this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);

            // decrypt
            if (this.filterlist[0]?.idProofNumber) {
              // Replace spaces with `+` to handle incorrectly converted characters
              this.idProofNumberValue = this.filterlist[0]?.idProofNumber.replace(/ /g, '+');
              console.log('Processed User Name:', this.idProofNumberValue);

              try {
                // Load RSA private key
                const rsaPrivateKey = forge.pki.privateKeyFromPem(this.privateKey);

                console.log('Private Key Loaded');

                // Decode the encrypted Base64 message
                console.log('Encrypted Base64 Message:', this.idProofNumberValue);
                const encryptedMessageBytes = forge.util.decode64(this.idProofNumberValue);

                console.log('Encrypted Message Bytes Length:', encryptedMessageBytes.length);

                // Decrypt the message
                const decryptedMessage = rsaPrivateKey.decrypt(
                  encryptedMessageBytes,
                  'RSAES-PKCS1-V1_5'
                );

                this.DecryptedValue = decryptedMessage
                console.log('Decrypted UserName:', decryptedMessage);

                // Call forgotPassword API with the decrypted username
                // this.forgotPassword(decryptedMessage);
                // this.ForgotPass(decryptedMessage);
              } catch (error) {
                console.error('Error decrypting:', error);
              }
            }

            // decrypt


            if (this.filterlist[0]?.idProofNumber != 'null') {
              this.addAppointmentForm.controls.IDProofNumber.setValue(this.DecryptedValue)
              // this.addAppointmentForm.controls.IDProofNumber.setValue(this.filterlist[0]?.idProofNumber);

            }



            this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);


            //  let dataImage=this.filterlist[0]?.idProofImage
            // this.convertAllInE(dataImage)
            //  image for edit
            this.uploadImage = this.filterlist[0]?.idProofImage
            // this.addAppointmentForm.value.IDProofImage = this.uploadImage

            // image

            // image firebase


            // const firebaseUrl = this.filterlist[0]?.idProofImage

            // this.imageService.fetchImageAsBase64(firebaseUrl).then(
            //   base64 => {
            //     console.log('Base64 string:', base64);
            //     this.addAppointmentForm.value.IDProofImage = base64
            //   },
            //   error => {
            //     console.error('Error fetching image:', error);
            //   }
            // );



            // Get the image URL
            // const firebaseUrl = this.filterlist[0]?.idProofImage;

            // Fetch the image as Base64 and update the form value
            // if (firebaseUrl) {
            //   this.imageService.fetchImageAsBase64(firebaseUrl).then(
            //     (base64) => {
            //       console.log('Base64 string:', base64);
            //       this.addAppointmentForm.patchValue({ IDProofImage: base64 });  // Bind Base64 string to form field
            //     },
            //     (error) => {
            //       console.error('Error fetching image:', error);
            //     }
            //   );
            // }
            // const base64Url = btoa(firebaseUrl);

            // // Patch the Base64 string directly to the form value
            // this.addAppointmentForm.patchValue({
            //   IDProofImage: base64Url,  // Directly bind the Base64-encoded URL
            // });


            // this.addAppointmentForm.value.IDProofImage = base64

            // image firebase


            // new bind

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

            if (this.status != 1) {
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

            if (strDt == endDt && this.daydiff === 0) {
              this.showTime = true;
            } else {
              this.showTime = false;
            }

            // new pratik

            // this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);

            if (this.roleName == 'Admin') {
              // this.addAppointmentForm.controls.empId.setValue(this.empno);
              // this.addAppointmentForm.controls.branch.setValue(this.branch_ID)
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);

            }
            else if (this.roleName == 'BranchAdmin') {
              // this.addAppointmentForm.value.branch 
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);
              // this.addAppointmentForm.controls.empId.setValue(this.empName);
              // this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            else {
              // this.addAppointmentForm.value.branch 
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            var canteenF = this.filterlist[0].canteenFoodAllow.trim();
            if (canteenF === 'Y') {
              this.addAppointmentForm.controls.canteenFood.setValue(true)
            }
            else {
              this.addAppointmentForm.controls.canteenFood.setValue(false)

            }

            if (this.roleName == "Admin" || this.roleName == "BranchAdmin") {
              this.getHostNameList(this.userId, this.filterlist[0]?.branchID_visit, this.filterlist[0].deptid_visit)
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);

            }

            var selectdata = this.filterlist[0].covisitor;
            var selectData = this.filterlist.filter(item => item.visiName == selectdata[0]?.covisiName)
            console.log('selectData1111', selectData);

            this.editedCovisi = selectdata.length;

            // const idsToDisable = ['txtval', 'getIdproof', 'txtval2', 'txtvalIDProof', 'gender', 'fgender', 'other'];

            // const disableElements = () => {
            //   let allDisabled = true;

            //   idsToDisable.forEach(id => {
            //     const element = document.getElementById(id) as HTMLInputElement;
            //     if (element) {
            //       element.disabled = true;
            //     } else {
            //       console.warn(`Element with id "${id}" not found. Retrying...`);
            //       allDisabled = false; // Not all elements are disabled yet
            //     }
            //   });

            //   // If any element is still missing, retry after 500ms
            //   if (!allDisabled) {
            //     setTimeout(disableElements, 500);
            //   }
            // };




            this.addAppointmentForm.disable();


            this.spinner.hide();




          }



        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
            this.spinner.hide();
          }
        }
      );

    }



    // pick from
    editVisitor1(visiId, covisiId) {
      debugger
      // this.spinner.show();
      this.covisiID = covisiId;
      this.dataservice.createRecord(
        'Appointment/GetAppointmentDeatilsByAppID?AppID=' + visiId + '&CovisiID=' + covisiId,
        {}
      ).subscribe(
        (res) => {
          //  this.spinner.show();
          console.log('edited Data pick from exiating', res);
          this.filterlist = res;
          // empId

          if (this.filterlist.length !== 0) {
            this.visitorDetail = true;
            this.showList = false;
            this.empID = this.filterlist[0]?.empid;
            // this.empID=this.filterlist[0]?.empsrno
            this.VISIId = this.filterlist[0].visiID;
            this.approvalAuthority = this.filterlist[0].approvalRequired;
            if (this.approvalAuthority === "") {
              this.approvalAuthority = null
            }

            this.addAppointmentForm.controls.visitorName.setValue(this.filterlist[0]?.visiName);
            this.addAppointmentForm.controls.visiCatID.setValue(this.filterlist[0]?.visi_cat_id);
            this.addAppointmentForm.controls.companyName.setValue(this.filterlist[0]?.visiCompany);
            this.addAppointmentForm.controls.mobileNumber.setValue(this.filterlist[0]?.visiMobileNo);
            if (this.filterlist[0]?.visiEmailID != 'null') {
              this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            }
            // this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
            this.addAppointmentForm.controls.autherityPerson.setValue(this.filterlist[0]?.approvPersonID);
            if (this.filterlist[0]?.visiAdd != 'null')
              this.addAppointmentForm.controls.address.setValue(this.filterlist[0]?.visiAdd);
            if (this.roleName != "Admin") {
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
            }
            else {
              let branchId = this.filterlist[0]?.branchID_visit;
              this.addAppointmentForm.controls.branch.setValue(branchId);
            }

            if (this.roleName == "Security") {
              this.addAppointmentForm.controls.branch.setValue(this.SessionbranchID);
            }

            //this.getHostNameList(this.empno,branchId)
            if (this.filterlist[0]?.vehicleNo != 'null')
              this.addAppointmentForm.controls.vehicleNumber.setValue(this.filterlist[0]?.vehicleNo);
            let gender = this.filterlist[0].gender.trim()
            if (gender == 'M') {
              this.addAppointmentForm.controls.gender.setValue('M')
            }
            else if (gender == 'F') {
              this.addAppointmentForm.controls.gender.setValue('F')
            }
            else {
              this.addAppointmentForm.controls.gender.setValue('O')
            }


            var confID = this.filterlist[0]?.conferenceId
            this.addAppointmentForm.controls.conferenceId.setValue(confID);
            setTimeout(() => {
              if (this.roleName != "User") {
                this.addAppointmentForm.controls.department.setValue(this.filterlist[0]?.deptid_visit);
              }
              if (this.roleName == "User") {
                this.addAppointmentForm.controls.department.setValue(this.deptName);
              }
              // let branchId = this.filterlist[0]?.branchID_visit;
              // this.addAppointmentForm.controls.branch.setValue(branchId);
              if (this.StoreDeptid != 0) {
                this.getConferenceDetails();
                // alert("not called")
              }

            }, 1000);

            this.StoreDeptid = this.filterlist[0]?.deptid_visit
            // alert(' this.StoreDeptid'+this.StoreDeptid)

            this.addAppointmentForm.controls.purpose.setValue(this.filterlist[0]?.purpose_id);
            this.addAppointmentForm.controls.empId.setValue(this.empID)
            if (this.filterlist[0]?.assets != 'null') {
              this.addAppointmentForm.controls.assets.setValue(this.filterlist[0]?.assets);
            }


            // new bind 
            this.addAppointmentForm.controls.idProof.setValue(this.filterlist[0]?.idProof);
            this.addAppointmentForm.controls.GateId.setValue(this.filterlist[0]?.gateId);
            this.addAppointmentForm.controls.AccessPointID.setValue(this.filterlist[0]?.accessPointID);
            this.addAppointmentForm.controls.conferenceId.setValue(this.filterlist[0]?.conferenceId);
            if (this.filterlist[0]?.visiDesigName != 'null') {
              this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);
            }
            // this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);
            if (this.filterlist[0]?.idProofNumber != 'null' || this.filterlist[0]?.idProofNumber != undefined || this.filterlist[0]?.idProofNumber != 'undefined') {
              this.addAppointmentForm.controls.IDProofNumber.setValue(this.filterlist[0]?.idProofNumber);

            }
            if (this.filterlist[0]?.idProofNumber != undefined || this.filterlist[0]?.idProofNumber != 'null' || this.filterlist[0]?.idProofNumber != 'undefined') {
              this.addAppointmentForm.controls.IDProofNumber.setValue(this.filterlist[0]?.idProofNumber);

            }



            this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);


            //  let dataImage=this.filterlist[0]?.idProofImage
            // this.convertAllInE(dataImage)
            //  image for edit
            // this.uploadImage = this.filterlist[0]?.idProofImage
            // this.addAppointmentForm.value.IDProofImage = this.uploadImage

            // image

            // image firebase


            // const firebaseUrl = this.filterlist[0]?.idProofImage

            // this.imageService.fetchImageAsBase64(firebaseUrl).then(
            //   base64 => {
            //     console.log('Base64 string:', base64);
            //     this.addAppointmentForm.value.IDProofImage = base64
            //   },
            //   error => {
            //     console.error('Error fetching image:', error);
            //   }
            // );



            // Get the image URL
            // const firebaseUrl = this.filterlist[0]?.idProofImage;

            // Fetch the image as Base64 and update the form value
            // if (firebaseUrl) {
            //   this.imageService.fetchImageAsBase64(firebaseUrl).then(
            //     (base64) => {
            //       console.log('Base64 string:', base64);
            //       this.addAppointmentForm.patchValue({ IDProofImage: base64 });  // Bind Base64 string to form field
            //     },
            //     (error) => {
            //       console.error('Error fetching image:', error);
            //     }
            //   );
            // }
            // const base64Url = btoa(firebaseUrl);

            // // Patch the Base64 string directly to the form value
            // this.addAppointmentForm.patchValue({
            //   IDProofImage: base64Url,  // Directly bind the Base64-encoded URL
            // });


            // this.addAppointmentForm.value.IDProofImage = base64

            // image firebase


            // new bind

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

            if (this.status != 1) {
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

            if (strDt == endDt && this.daydiff === 0) {
              this.showTime = true;
            } else {
              this.showTime = false;
            }

            // new pratik

            if (this.roleName == 'Admin') {
              // this.addAppointmentForm.controls.empId.setValue(this.empno);
              // this.addAppointmentForm.controls.branch.setValue(this.branch_ID)
            }
            else if (this.roleName == 'BranchAdmin') {
              // this.addAppointmentForm.value.branch 
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.filterlist[0]?.empid);
              // this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            else if (this.roleName == 'User') {
              // this.addAppointmentForm.value.branch 
              // this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.branch.setValue(this.branchName);
              this.addAppointmentForm.controls.empId.setValue(this.empName);
              // this.addAppointmentForm.controls.empId.setValue(this.empName);
            }
            // else {
            //   // this.addAppointmentForm.value.branch 

            // }
            var canteenF = this.filterlist[0].canteenFoodAllow.trim();
            if (canteenF === 'Y') {
              this.addAppointmentForm.controls.canteenFood.setValue(true)
            }
            else {
              this.addAppointmentForm.controls.canteenFood.setValue(false)

            }

            // var selectdata = this.filterlist[0].covisitor;
            // var selectData = this.filterlist.filter(item => item.visiName == selectdata[0]?.covisiName)
            // console.log('selectData1111',selectData);

            // this.editedCovisi = selectdata.length;

            this.spinner.hide();

          }



        },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
            this.spinner.hide();
          }
        }
      );

    }
    // pick from

    convertAllInE(firstItem: any) {
      debugger
      let base64String: string;

      // Check if the base64 string starts with "data:image;" for images
      if (firstItem.startsWith('data:image;')) {
        // Remove the "data:image;" part
        base64String = firstItem.replace('data:image;', '');

        // Re-apply the correct image prefix and assign to this.uploadImage
        this.uploadImage = `data:image/jpg;base64,${base64String}`;
      }
      // Check if the base64 string starts with "data:application/pdf;" for PDFs
      else if (firstItem.startsWith('data:application/pdf;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:application/pdf;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/pdf;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:msword;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:msword;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/docs;base64,${base64String}`;
        this.uploadImage = `data:application/docx;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:gif;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:gif;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/gif;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:png;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:png;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/png;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:jpeg;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:jpeg;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/jpeg;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:image/jpeg;base64')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:image/jpeg;base64', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/jpeg;base64,${base64String}`;
      }


      else if (firstItem.startsWith('data:jfif;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:jfif;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/jfif;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:pjpeg;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:pjpeg;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/pjpeg;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:pjpeg;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:pjpeg;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/pjpeg;base64,${base64String}`;
      }
      else if (firstItem.startsWith('data:pjp;')) {
        // Remove the "data:application/pdf;" part
        base64String = firstItem.replace('data:pjp;', '');

        // Re-apply the correct PDF prefix and assign to this.uploadImage
        this.uploadImage = `data:application/pjp;base64,${base64String}`;
      }
      // Handle unsupported file types
      else {
        console.error("Unsupported base64 format");
      }
    }


    // downloadImage() {
    //   debugger;

    //   const link = document.createElement('a');

    //   // Correcting the MIME type for JPEG images
    //   if (this.uploadImage.startsWith('data:application/jpeg')) {
    //     this.uploadImage = this.uploadImage.replace('data:application/jpeg', 'data:image/jpeg');
    //   }

    //   if (this.uploadImage.startsWith('data:image/jpeg')) {
    //     link.href = this.uploadImage;
    //     link.download = 'image.jpg';
    //   } else if (this.uploadImage.startsWith('data:image/png')) {
    //     link.href = this.uploadImage;
    //     link.download = 'image.png';
    //   } else if (this.uploadImage.startsWith('data:image/gif')) {
    //     link.href = this.uploadImage;
    //     link.download = 'image.gif';
    //   } else if (this.uploadImage.startsWith('data:application/pdf')) {
    //     link.href = this.uploadImage;
    //     link.download = 'document.pdf';
    //   } else if (this.uploadImage.startsWith('data:application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
    //     link.href = this.uploadImage;
    //     link.download = 'document.docx';
    //   } else {
    //     console.error('Unsupported file format');
    //     return;
    //   }

    //   // Append the link to the document body and trigger the download
    //   document.body.appendChild(link);
    //   link.click();
    //   document.body.removeChild(link);
    // }

    // downloadImage() {
    //   debugger;

    //   const link = document.createElement('a');

    //   // Extract MIME type from the base64 string
    //   const mimeType = this.uploadImage.split(';')[0].split(':')[1]; // e.g., "image/jpeg" or "application/pdf"

    //   // Map MIME types to file extensions
    //   const mimeToExtensionMap: { [key: string]: string } = {
    //     'image/jpeg': 'jpg',
    //     'image/png': 'png',
    //     'image/gif': 'gif',
    //     'application/pdf': 'pdf',
    //     'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    //     // Add more mappings if needed
    //   };

    //   // Get the file extension from the MIME type
    //   const fileExtension = mimeToExtensionMap[mimeType] || 'file'; // Default to 'file' if the MIME type is not recognized

    //   // Set the file name dynamically based on the extension
    //   link.href = this.uploadImage;
    //   link.download = `downloaded_file.${fileExtension}`; // This will download as 'downloaded_file.jpg', 'downloaded_file.pdf', etc.

    //   // Append the link to the document body and trigger the download
    //   document.body.appendChild(link);
    //   link.click();
    //   document.body.removeChild(link);
    // }

    ngAfterViewInit(): void {
      // Focus the input field after the view has been initialized
      this.renderer.selectRootElement(this.branch.nativeElement).focus();
    }


    // downloadImage() {
    //   debugger;

    //   const link = document.createElement('a');

    //   // Extract MIME type from the base64 string
    //   const mimeType = this.uploadImage.split(';')[0].split(':')[1]; // e.g., "image/jpeg", "image/jfif", etc.

    //   // Map MIME types to file extensions
    //   const mimeToExtensionMap: { [key: string]: string } = {
    //     'image/jpeg': 'jpg',
    //     'image/png': 'png',
    //     'image/gif': 'gif',
    //     'image/jfif': 'jfif',  // Added jfif
    //     'image/pjpeg': 'pjpeg', // Added pjpeg
    //     'image/pjp': 'pjp',     // Added pjp
    //     'application/pdf': 'pdf',
    //     'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    //     // Add more mappings as needed
    //   };

    //   // Get the file extension from the MIME type
    //   const fileExtension = mimeToExtensionMap[mimeType] || 'file'; // Default to 'file' if the MIME type is not recognized

    //   // Set the file name dynamically based on the extension
    //   link.href = this.uploadImage;
    //   link.download = `downloaded_file.${fileExtension}`; // e.g., 'downloaded_file.jpg', 'downloaded_file.pdf'

    //   // Append the link to the document body and trigger the download
    //   document.body.appendChild(link);
    //   link.click();
    //   document.body.removeChild(link);
    // }

    // downloadImage232() {
    //   if (!this.uploadImage) {
    //     console.error('Invalid or missing Firebase URL.');
    //     return;
    //   }

    //   const link = document.createElement('a');
    //   link.href = this.uploadImage;
    //   link.target = '_blank'; // Opens in a new tab (optional)
    //   link.download = 'downloaded_file'; // Browser may override based on server headers

    //   document.body.appendChild(link);
    //   link.click();
    //   document.body.removeChild(link);
    // }


    downloadImage() {
      const fileUrl = this.uploadImage

      const link = document.createElement('a');
      link.href = fileUrl;
      link.target = '_blank';  // Opens in a new tab (optional)
      link.download = 'downloaded_Data.png'; // Suggests a filename (may not always work)

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }



    downloadImage1() {
      const fileUrl = this.uploadImage1

      const link = document.createElement('a');
      link.href = fileUrl;
      link.target = '_blank';  // Opens in a new tab (optional)
      link.download = 'downloaded_image.png'; // Suggests a filename (may not always work)

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }




    // downloadImage1() {
    //   debugger;

    //   const link = document.createElement('a');

    //   // Extract MIME type from the base64 string
    //   const mimeType = this.uploadImage1.split(';')[0].split(':')[1]; // e.g., "image/jpeg", "image/jfif", etc.

    //   // Map MIME types to file extensions
    //   const mimeToExtensionMap: { [key: string]: string } = {
    //     'image/jpeg': 'jpg',
    //     'image/png': 'png',
    //     'image/gif': 'gif',
    //     'image/jfif': 'jfif',  // Added jfif
    //     'image/pjpeg': 'pjpeg', // Added pjpeg
    //     'image/pjp': 'pjp',     // Added pjp
    //     'application/pdf': 'pdf',
    //     'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    //     // Add more mappings as needed
    //   };

    //   // Get the file extension from the MIME type
    //   const fileExtension = mimeToExtensionMap[mimeType] || 'file'; // Default to 'file' if the MIME type is not recognized

    //   // Set the file name dynamically based on the extension
    //   link.href = this.uploadImage1;
    //   link.download = `downloaded_file.${fileExtension}`; // e.g., 'downloaded_file.jpg', 'downloaded_file.pdf'

    //   // Append the link to the document body and trigger the download
    //   document.body.appendChild(link);
    //   link.click();
    //   document.body.removeChild(link);
    // }






    addCovisiApi() {
      debugger
      if (
        this.addAppointmentForm.value.visitorName === '' ||
        this.addAppointmentForm.value.companyName === '' ||
        this.addAppointmentForm.value.mobileNumber === '' ||
        this.addAppointmentForm.value.visiCatID === '' ||
        this.addAppointmentForm.value.gender === ''
        // this.addAppointmentForm.value.visitorEmail === ''
      ) {
        this.toastr.error('You need to add visitor details first');
      }
      else {
        this.dataservice.createRecord('Appointment/GetAppointmentCovisitorDeatilsByAppID?AppID=' + this.appID + '&CovisiID=' + this.covisiID, {}).subscribe(res => {
          this.covisitors = res;
          this.covisitor = true;
          this.visitorDetail = false;
          this.covisitors.filter(item => {
            if (item.covisiid) {
              item['covisiName'] = item.covisiName;
              item['covisiNumber'] = item.mobileNo;
              return true;
            }
          })


          console.log("GJFGJFJHFJHFJH", this.covisitors);

        })
      }

    }
    dateValidate1(dt1, dt2) {
      let todaydt = new Date();
      const today = this.datePipe.transform(todaydt, 'yyyy-MM-dd');
      let fromdt = new Date(dt1);
      let toDt = new Date(dt2);
      const date1 = this.datePipe.transform(fromdt, 'yyyy-MM-dd');
      const date2 = this.datePipe.transform(toDt, 'yyyy-MM-dd');
      if (dt1 < today) {
        this.addAppointmentForm.controls['fromDt'].setValue('');
        // this.addAppointmentForm.controls['toDt'].setValue('');
        this.toastr.error('The start date  must be grater than the end date.');
        // this.toastr.error('The start date  must be grater than the end date.');
      }
      else if (dt2 == "") {
        this.toastr.error('Please select Meeting End Date..!');
      }
      else if (dt2 < today) {
        this.addAppointmentForm.controls['toDt'].setValue('');
        // this.toastr.error('To date is invalid');
        this.toastr.error('The meeting end date must be grater than the start date.');
      }
      else if (date1 > date2) {
        this.addAppointmentForm.controls['fromDt'].setValue('');
        this.addAppointmentForm.controls['toDt'].setValue('');
        this.toastr.error('Invalid Date');
      }
      else if ((this.roleName != 'Security') && this.addAppointmentForm.value.branch === '' || this.addAppointmentForm.value.branch === undefined || this.addAppointmentForm.value.branch == 0) {
        this.toastr.error('Branch is required');
      }
      else if (this.addAppointmentForm.value.empId === '' || this.addAppointmentForm.value.empId === undefined) {
        this.toastr.error('Host Name is required')
      }
      else {
        this.getTime(this.addAppointmentForm.value.fromTime)
        this.getTime2(this.addAppointmentForm.value.ToTime)
        let currentTm = this.getCurrent();

        if (this.hours1 < this.hours2) {
          this.updateData();
        }
        else if (this.hours1 === this.hours2 && this.min1 < this.min2) {
          this.updateData();

        }
        else {
          this.toastr.error('Invalid Time Range..!');
        }

      }
    }

    isNullOrEmpty(value: any): boolean {
      return value === null || value === undefined || value === '';
    }


    getHostID(event) {

      this.getHostIdUpdate = event.target.value

    }

    Update() {

      // if(this.addAppointmentForm.value.)



      debugger
      if (
        this.isNullOrEmpty(this.addAppointmentForm.value.department) ||
        this.isNullOrEmpty(this.addAppointmentForm.value.branch) ||
        this.isNullOrEmpty(this.addAppointmentForm.value.purpose) ||
        this.isNullOrEmpty(this.addAppointmentForm.value.fromDt) ||
        this.isNullOrEmpty(this.addAppointmentForm.value.toDt) ||
        this.isNullOrEmpty(this.addAppointmentForm.value.visiCatID) ||
        this.isNullOrEmpty(this.addAppointmentForm.value.empId)
      ) {
        this.toastr.error('Please fill all required field');
        // }
      }

      else if (((this.addAppointmentForm.value.empId == '' || this.addAppointmentForm.value.empId == null || this.addAppointmentForm.value.empId == undefined) == this.getHostIdUpdate) && this.roleName != 'User') {
        this.toastr.error('Host Name is required');
      }

      // if (
      //   this.addAppointmentForm.value.department === '' ||
      //   this.addAppointmentForm.value.branch === '' ||
      //   this.addAppointmentForm.value.purpose === '' ||
      //   this.addAppointmentForm.value.fromDt === '' ||
      //   this.addAppointmentForm.value.toDt === '' ||
      //   this.addAppointmentForm.value.visiCatID === '' ||
      //   this.addAppointmentForm.value.empId === ''
      // ) {
      //   this.toastr.error('Please fill all required field');
      // }
      else {
        this.dateValidate1(this.addAppointmentForm.value.fromDt, this.addAppointmentForm.value.toDt);

      }


    }


    updateData() {
      debugger
      if (this.roleName == 'Admin') {
        var empID: any = this.addAppointmentForm.value.empId;
        var branchId: any = this.addAppointmentForm.value.branch;
      }
      else if (this.roleName == 'BranchAdmin') {
        var empID: any = this.addAppointmentForm.value.empId;
        var branchId: any = this.branch_ID;
      }
      else if (this.roleName == 'Security') {
        var empID: any = this.addAppointmentForm.value.empId;
        var branchId: any = this.branch_ID;

      }

      else {
        var empID: any = this.empno;
        var branchId: any = this.branch_ID;
        this.addAppointmentForm.value.department = this.deptID
      }





      // const coVisiUpdates = this.covisitors.map((covisitor) => ({
      //   VisiID: this.VISIId,
      //   Covisiid: covisitor.covisiid ?? 0, // Default to 0 if undefined
      //   CoVisiName: covisitor.covisiName,
      //   Gender: covisitor.gender,
      //   MobileNo: covisitor.covisiNumber,
      //   Co_IDProofID: covisitor.Co_IDProofID ?? "",
      //   Co_IDProofNumber: covisitor.Co_IDProofNumber ?? "",
      //   Co_IDProofImage: covisitor.co_IDProofImage?.startsWith("data:") ? covisitor.co_IDProofImage : "",
      //   FileName: covisitor.FileName ?? "",
      //   Content: covisitor.Content ?? "",
      // }));


      const coVisiUpdates = this.covisitors.map((covisitor) => {
        let encryptedIDProofNumber = covisitor.Co_IDProofNumber ?? "";

        if (covisitor.Co_IDProofNumber) {
          try {
            // Load RSA Public Key
            const rsa = forge.pki.publicKeyFromPem(this.publicKey);

            // Encrypt the value using RSA
            const encryptedBytes = rsa.encrypt(covisitor.Co_IDProofNumber, "RSAES-PKCS1-V1_5");

            // Convert encrypted bytes to Base64
            encryptedIDProofNumber = forge.util.encode64(encryptedBytes);

            console.log("Encrypted IDProofNumber:", encryptedIDProofNumber);
          } catch (error) {
            console.error("Encryption error:", error);
          }
        }

        return {
          VisiID: this.VISIId,
          Covisiid: covisitor.covisiid ?? 0, // Default to 0 if undefined
          CoVisiName: covisitor.covisiName,
          Gender: covisitor.gender,
          MobileNo: covisitor.covisiNumber,
          Co_IDProofID: covisitor.Co_IDProofID ?? "",
          Co_IDProofNumber: encryptedIDProofNumber, // 🔹 Encrypted Value
          Co_IDProofImage: covisitor.co_IDProofImage?.startsWith("data:") ? covisitor.co_IDProofImage : "",
          FileName: covisitor.FileName ?? "",
          Content: covisitor.Content ?? "",
        };
      });

      console.log("Final Data to Send:", coVisiUpdates);



      // this.dataservice.createRecord('Appointment/UpdateCoVisitorDetails', requestBody ).subscribe(
      //   res => {
      //     if (res == 1) {
      //       console.log("success");
      //       this.router.navigate(['auth/list']);
      //     } else {
      //       console.log("not success");
      //     }
      //   },
      //   error => {
      //     console.error("Error updating CoVisitor:", error);
      //   }
      // );

      // covisi data
      if (this.roleName != 'Security') {
        if (this.noApproval == 'Yes' && this.employeeApproval == 'No' && this.categoryApproval == 'No') {
          this.ApprovalSend = ''
        }
        else if (this.noApproval == 'No' && this.employeeApproval == 'No' && this.categoryApproval == 'Yes') {
          this.ApprovalSend = 'categoryApproval'
        }
        else if (this.noApproval == 'No' && this.employeeApproval == 'Yes' && this.categoryApproval == 'No') {
          this.ApprovalSend = 'employeeApproval'
        }
      }



      else if (this.unScheduledApproval1 == 'Yes') {
        this.ApprovalSend = 'hostApproval'
      }
      // encrypt
      if (this.addAppointmentForm.value.IDProofNumber) {

        var rsa = forge.pki.publicKeyFromPem(this.publicKey);
        var encryptedPassword = window.btoa(rsa.encrypt(this.addAppointmentForm.value.IDProofNumber));

      }

      // encrypt


      const jsonBody = {
        AppID: this.appID,
        VisiName: this.addAppointmentForm.value.visitorName,
        VisiCompany: this.addAppointmentForm.value.companyName,
        VisiAdd: this.addAppointmentForm.value.address === '' ? '' : this.addAppointmentForm.value.address,
        VisiMobileNo: parseInt(this.addAppointmentForm.value.mobileNumber),
        VisiEmailID: this.addAppointmentForm.value.visitorEmail === '' ? '' : this.addAppointmentForm.value.visitorEmail,
        VisiDesigName: this.addAppointmentForm.value.designation === '' ? '' : this.addAppointmentForm.value.designation,
        VehicleNo: this.addAppointmentForm.value.IsSecurityLevelRequired
          ? (this.addAppointmentForm.value.vehicleNumber || '') : '',
        VehicleDetail: this.addAppointmentForm.value.IsSecurityLevelRequired
          ? (this.addAppointmentForm.value.VehicleDetail || '').trim() : '', Empid: empID,
        Visi_cat_id: this.addAppointmentForm.value.visiCatID,
        BranchID_visit: branchId,
        Deptid_visit: this.addAppointmentForm.value.department,
        Purpose_id: this.addAppointmentForm.value.purpose,
        AppDatefrom: this.addAppointmentForm.value.fromDt + 'T00:00:00',
        AppDateTo: this.addAppointmentForm.value.toDt + 'T00:00:00',
        AppTimefrom: this.addAppointmentForm.value.fromTime
          ? this.todayDt + 'T' + this.addAppointmentForm.value.fromTime + ':00'
          : this.todayDt + 'T00:00:00',
        AppTimeto: this.addAppointmentForm.value.ToTime
          ? this.todayDt + 'T' + this.addAppointmentForm.value.ToTime + ':00'
          : this.todayDt + 'T00:00:00',
        Assets: this.addAppointmentForm.value.assets === '' ? '' : this.addAppointmentForm.value.assets,
        AppTypeID: '1',
        Gender: this.addAppointmentForm.value.gender,
        CanteenFoodAllow: this.allowedFood,
        ConferenceId: this.addAppointmentForm.value.conferenceId ? this.addAppointmentForm.value.conferenceId : 0,
        ApprovalRequired: this.approvalAuthority,
        ApprovPersonID: this.addAppointmentForm.value.autherityPerson === '' ? '' : this.addAppointmentForm.value.autherityPerson,
        // IDProofImage: this.addAppointmentForm.value.IDProofImage === '' ? '' : this.addAppointmentForm.value.IDProofImage,
        IDProofImage: this.addAppointmentForm.value.IDProofImage === null || this.addAppointmentForm.value.IDProofImage === ''
          ? ''
          : this.addAppointmentForm.value.IDProofImage,

        idProof: this.addAppointmentForm.value.idProof === '' ? '' : this.addAppointmentForm.value.idProof,
        // IDProofNumber: this.addAppointmentForm.value.IDProofNumber === '' ? '' : this.addAppointmentForm.value.IDProofNumber,
        IDProofNumber: this.addAppointmentForm.value.IDProofNumber === '' ? '' : encryptedPassword,
        AccessPointID: this.addAppointmentForm.value.AccessPointID ? this.addAppointmentForm.value.AccessPointID : 0,
        // GateId: (this.addAppointmentForm.value.GateId)?.toString(),
        GateId: (this.addAppointmentForm.value.GateId) ? this.addAppointmentForm.value.GateId : 0,
  IsMobileHandsetAllowed: this.addAppointmentForm.value.IsMobileHandsetAllowed ? 1 : 0,

        UserID: parseInt(this.userId),

        FileName: this.file_emp?.name || '',  // Use the name of the uploaded file
        Content: this.file_emp?.type || '',  // Use the MIME type of the uploaded file

        ApprovalSend: this.ApprovalSend,

        co_VisiDatas: coVisiUpdates

      };
      this.spinner.show();
      // To send the JSON body
      this.dataservice.createRecord('Appointment/UpdateVisitorDetails', jsonBody).subscribe((res) => {
        // Handle response


        // new
        console.log("update res", res)
        if (res === 1) {
          let reqMail = {
            AppID: this.appID
          }
          // this.sendMail(reqMail);
          if (this.covisitors.length > 0) {
            let reqMail = {
              AppID: parseInt(this.appID),
              VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
            }
            this.sendApproval(reqMail);

            // this.updateCovisitor(this.VISIId)


            console.log(this.covisitors);

            // Loop through covisitors array based on its length
            // for (let i = 0; i < this.covisitors.length; i++) {
            //   // Check if the current item is defined before accessing its properties
            //   if (!this.covisitors[i]) {
            //     console.warn(`Skipping undefined item at index ${i}`);
            //     continue;
            //   }

            //   const covisi = this.covisitors[i].covisiid === undefined ? 0 : this.covisitors[i].covisiid;
            //   const requestBody = {
            //     VisiID: this.VISIId,
            //     Covisiid: covisi,
            //     CoVisiName: this.covisitors[i].covisiName,
            //     Gender: this.covisitors[i].gender,
            //     mobileNo: this.covisitors[i].covisiNumber,
            //     Co_IDProofID: this.covisitors[i].co_IDProofID,
            //     Co_IDProofNumber: this.covisitors[i].co_IDProofNumber,
            //     Co_IDProofImage: this.covisitors[i].co_IDProofImage, // Ensure this is a valid JSON-serializable value
            //   };


            //   this.dataservice.createRecord('Appointment/UpdateCoVisitorDetails', requestBody ).subscribe(
            //     res => {
            //       if (res == 1) {
            //         console.log("success");
            //         this.router.navigate(['auth/list']);
            //       } else {
            //         console.log("not success");
            //       }
            //     },
            //     error => {
            //       console.error("Error updating CoVisitor:", error);
            //     }
            //   );
            // }
          }
          else {
            let reqMail = {
              AppID: parseInt(this.appID),
              VisiCatID: parseInt(this.addAppointmentForm.value.visiCatID)
            }
            this.sendApproval(reqMail);
            this.router.navigate(['auth/list']);
            // this.toastr.success('update data successfully');
          }

          // whatsup

          // Define the HTML content as a string
          const htmlContent = `
    <div style="background-color: #fff; max-width: 600px; padding: 20px; border: 2px solid #007bff; border-radius: 10px;">
      <img src="assets/img/_2782890149008.png" alt="SmartGate Logo" style="width: 90px; margin-top: 20px;">
  
      <div class="appointment-details" style="text-align: left; margin-top: 20px;">
        <p>Dear Namrata, your meeting is Confirmed<br> with <span style="font-weight: bold; color: #000;">Mr. Amit Pawar</span></p>
        <p>From <span style="font-weight: bold; color: #000;">Daccess Security Systems</span>, details as below on</p>
        <p><span style="font-weight: bold; color: #000;">4<sup>th</sup> Oct, 2024</span><br>10:00 AM to 3:00 PM</p>
        <p>Please note your Appointment ID is: <span style="font-weight: bold; color:#000">12572299</span></p>
        <p style="font-weight: bold; color:#000">Thank You!</p>
      </div>
      <div style="text-align: right;">
        <img src="assets/img/girl-ill.png" alt="Illustration" style="width: 100%; max-width: 300px;">
      </div>
    </div>
  `;

          // Create a container div and inject the HTML content
          const container = document.createElement('div');
          container.innerHTML = htmlContent;
          container.style.position = 'absolute';
          container.style.top = '-9999px'; // Position off-screen so it is not visible

          // Append to the body (temporary for capturing)
          document.body.appendChild(container);


          // const element = document.getElementById('appointmentDetails');

          if (container) {
            html2canvas(container).then((canvas) => {
              // Convert the canvas to a data URL (base64)
              const base64Image = canvas.toDataURL('image/png');
              console.log("export image for whatsup", base64Image)

            });
          }

          // Log success message
          // this.toastr.success('Appointment Details Saved Successfully..!');

          // Send the image to the API in base64 format

          // this.sendImageToApi(base64Image);

          // whatsup
          this.spinner.hide();
          this.toastr.success('Appoinment Details Saved Successfully..!');
          this.router.navigate(['auth/list']);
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
        else if (res == 0) {
          this.toastr.error('The existing visitor has already been added to the blacklist.');
          this.spinner.hide();
        }
        else {
          this.toastr.error('Server Side Error');
          this.spinner.hide();
        }
      },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
            this.spinner.hide();
          }
          else if (err.status === 400) {
            this.toastr.error('Please Fill All Required Fields');
            this.spinner.hide();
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
    //   incomingfile(event) {
    //     debugger
    //     this.file_emp = event.target.files[0];
    //     this.filnm = this.file_emp?.name;
    //     const fileType = this.file_emp.type;


    //     const reader = new FileReader();

    //     reader.onload = () => {
    //       // The Base64 string is in reader.result
    //       const base64String = reader.result as string;


    //       // new  file content
    //  // Prepare the content and file details
    //         const fileDetails = {
    //           IDProofImage: base64String,
    //           FileName: this.filnm,
    //           Content: fileType
    //         };

    //       // new file content

    //       // Store the Base64 string in your form control
    //       this.addAppointmentForm.patchValue({
    //         IDProofImage: base64String
    //       });

    //       console.log("Base64 String:", base64String);  // This will log the Base64 representation of the file
    //     };

    //     reader.onerror = (error) => {
    //       console.error("Error converting file to Base64:", error);
    //     };

    //     // Read the file as a data URL (Base64 encoded)
    //     reader.readAsDataURL(this.file_emp);
    //   }




    incomingfile(event: any) {
      debugger;
      this.file_emp = event.target.files[0];
      this.filnm = this.file_emp?.name;
      const fileType = this.file_emp.type;

      // 🔍 Check file extension
      const fileExtension = this.filnm?.split('.').pop()?.toLowerCase();
      if (fileExtension === 'apk') {
        this.toastr.error('APK files are not allowed!', 'Upload Error');
        event.target.value = ''; // optional: reset file input
        this.filnm = ""
        return; // 🚫 Stop further processing
      }

      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result as string;

        const fileDetails = {
          IDProofImage: base64String,
          FileName: this.filnm,
          Content: fileType
        };

        this.addAppointmentForm.patchValue({
          IDProofImage: base64String
        });

        console.log("Base64 String:", base64String);
      };

      reader.onerror = (error) => {
        console.error("Error converting file to Base64:", error);
      };

      reader.readAsDataURL(this.file_emp);
    }


    // incomingfile(event) {
    //   debugger
    //   this.file_emp = event.target.files[0];
    //   this.filnm = this.file_emp?.name;
    //   this.addAppointmentForm.value.IDProofImage=this.file_emp
    //   console.log("this.file_emp",this.file_emp)
    //  //console.log(this.filecadet);
    // const fileReader = new FileReader();
    // fileReader.onload = (e) => {
    //                 this.arrayBuffer = fileReader.result;
    //                 const data = new Uint8Array(this.arrayBuffer);
    //                 const arr = new Array();
    //                 for (let i = 0; i !== data.length; ++i) { arr[i] = String.fromCharCode(data[i]); }
    //                 const bstr = arr.join('');
    //                 const workbook = XLSX.read(bstr, {
    //                         type: 'binary'
    //                 });
    //                 // tslint:disable-next-line:variable-name
    //                 const first_sheet_name = workbook.SheetNames[0];
    //                 const worksheet = workbook.Sheets[first_sheet_name];
    //                 this.excelData = XLSX.utils.sheet_to_json(worksheet, {
    //                   raw: true
    //           });
    //           this.excelData.filter(m=>{
    //             if(m){
    //               m['dates']=this.getDate(m.AppDatefrom);
    //             }
    //           })
    //          const obj={
    //            dates:[]
    //          }
    //          for(let i=0;i<this.excelData.length;i++){
    //            obj.dates.push(this.excelData[i].dates)
    //          }
    //           console.log(obj.dates);
    //          this.sizeArr=this.checkBackDate(obj.dates);
    //            console.log("arr size", this.sizeArr);

    //           //console.log("excel data ",this.excelData)
    // }
    // fileReader.readAsArrayBuffer(this.file_emp);
    // this.addAppointmentForm.value.IDProofImage=this.file_emp
    // console.log("this.file_emp",this.file_emp)
    // }
    checkBackDate(arr) {
      let today = new Date();
      let todayDt = this.datePipe.transform(today, 'yyyy-MM-dd')
      const arr1 =
      {
        extraDates: []
      };
      for (let i = 0; i < arr.length; i++) {
        if (arr[i] < todayDt) {
          arr1.extraDates.push(arr[i])
        }
      }
      return arr1.extraDates.length;
    }

    uploadVisitor() {

      let data = [];
      data = this.excelData.splice(1);
      data.filter(item => {
        item.Empid = parseInt(this.empno);
        item.AppDatefrom = this.getDate(item.AppDatefrom);
      })
      console.log(data);
      if (parseInt(this.sizeArr) > 0) {
        this.toastr.error('You have entered back dates in excel');
      }
      else {
        this.dataservice.createRecord('Appointment/InsertVisitorBulkUpload', data).subscribe(res => {

        },
          (err) => {
            if (err.error.text == "OK") {
              console.log(err.error.text);
              this.toastr.success('Visitor bulk upload Sucessfully..!');
              this.dataservice.load();
            }
            else if (err.status === 0) {
              this.toastr.error('Server Side Error');
            }
            else if (err.status === 400) {
              this.toastr.error('Error in excel file');
            }
            else {
              return null;
            }
          }
        );
      }


    }

    getDate(dt) {
      var f_Date = new Date(Math.round((dt - 25569) * 86400 * 1000));
      let date = new Date(f_Date);
      const dt1 = this.datePipe.transform(date, 'yyyy-MM-dd')
      return dt1;
    }
    Cancel() {
      this.router.navigate(['auth/list'])
    }
    checkClick(event) {
      if (event.target.checked) {
        this.allowedFood = 'Y';
        console.log(event.target.checked);

      }
      else {
        this.allowedFood = 'N';
        console.log(this.allowedFood);
      }

    }

    // updateCovisitor(id){
    //   console.log(this.covisitors);

    //   for(let i=0;this.covisitors.length;i++){
    //     const covisi=this.covisitors[i].covisiid===undefined?0:this.covisitors[i].covisiid;
    //     const form = new FormData();
    //     form.append('VisiID', id); 
    //     form.append('Covisiid', covisi); 
    //     form.append('CoVisiName', this.covisitors[i].covisiName); 
    //     form.append('Gender', this.covisitors[i].gender); 
    //     form.append('mobileNo', this.covisitors[i].covisiNumber); 

    //     form.append('Co_IDProofID', this.covisitors[i].co_IDProofID); 
    //     form.append('Co_IDProofNumber', this.covisitors[i].co_IDProofNumber); 
    //     form.append('Co_IDProofImage', this.covisitors[i].co_IDProofImage); 
    //     this.dataservice.createRecord('Appointment/UpdateCoVisitorDetails', form).subscribe(res => {
    //       if(res==1){
    //         console.log("success");
    //         this.router.navigate(['auth/list']);
    //       }
    //       else{
    //         console.log("not success");
    //       }
    //     })
    //   }

    // }
    updateCovisitor(id) {
      console.log(this.covisitors);

      // Loop through covisitors array based on its length
      for (let i = 0; i < this.covisitors.length; i++) {
        // Check if the current item is defined before accessing its properties
        if (!this.covisitors[i]) {
          console.warn(`Skipping undefined item at index ${i}`);
          continue;
        }

        const covisi = this.covisitors[i].covisiid === undefined ? 0 : this.covisitors[i].covisiid;
        const form = new FormData();
        form.append('VisiID', id);
        form.append('Covisiid', covisi);
        form.append('CoVisiName', this.covisitors[i].covisiName);
        form.append('Gender', this.covisitors[i].gender);
        form.append('mobileNo', this.covisitors[i].covisiNumber);

        form.append('Co_IDProofID', this.covisitors[i].co_IDProofID);
        form.append('Co_IDProofNumber', this.covisitors[i].co_IDProofNumber);
        form.append('Co_IDProofImage', this.covisitors[i].co_IDProofImage);

        this.dataservice.createRecord('Appointment/UpdateCoVisitorDetails', form).subscribe(
          res => {
            if (res == 1) {
              console.log("success");
              this.router.navigate(['auth/list']);
            } else {
              console.log("not success");
            }
          },
          error => {
            console.error("Error updating CoVisitor:", error);
          }
        );
      }
    }


    // console.log(formArray);
    // console.log(this.reportForm.value.deptID)

    selectMobile(event) {
      let MobileNo = event.target.value;

      this.CovisiNumber = MobileNo

      this.dataservice.getRecordsNoFilter('Appointment/CheckBlackListMob?UserID=' + this.userId + '&VisiMobileNo=' + MobileNo).subscribe(res => {
        console.log("CheckBlackListMob bLACKres", res)
        if (res == -3) {
          this.CovisiBlack = true
          this.toastr.error("The existing visitor has already been added to the blacklist.");

        }
      })
      // this.checkMobile(MobileNo)

    }


    // capture image

  strCamera() {
    this.cameraError = '';
    this.strCam = false;
    this.onCamera = true;
    this.web_Image = false;

    // browser has no camera API at all (old browser / insecure http)
    if (!navigator.mediaDevices?.getUserMedia) {
      this.handleInitError({ message: 'unsupported', mediaStreamError: { name: 'NotFoundError' } as any });
      return;
    }
    this.startFaceDetectionLoop();
  }
handleInitError(error: WebcamInitError): void {
  console.warn('Camera not available:', error?.message);
  this.stopFaceDetectionLoop();
  this.onCamera = false;
  this.strCam = true;           // show Start Camera again so the visitor can retry

  const name = error?.mediaStreamError?.name;
  if (name === 'NotAllowedError') {
    this.cameraError = 'Camera permission denied. Please allow camera access and try again.';
  } else if (name === 'NotFoundError') {
    this.cameraError = 'No camera found. A device with a camera is required.';
  } else {
    this.cameraError = 'Unable to start camera. Please try again.';
  }
}

// ---- multiple-face detection (runs against the live camera feed) ----

// Loads the tiny-face-detector model from the app's own bundled assets
// (not a CDN), so it works offline, after a production build, and on
// any machine the app is deployed to. Failure here never blocks the
// camera/photo flow - it just disables the live face check.
private async loadFaceModels(): Promise<void> {
  if (this.modelsLoaded) { return; }
  try {
    await faceapi.nets.tinyFaceDetector.loadFromUri(this.FACE_MODEL_URL);
    this.modelsLoaded = true;
    this.faceDetectionReady = true;
  } catch (err) {
    console.warn('Face detection models failed to load; continuing without multi-face check.', err);
    this.faceDetectionReady = false;
  }
}

private startFaceDetectionLoop(): void {
  this.stopFaceDetectionLoop();
  if (!this.faceDetectionReady) { return; }
  this.faceDetectionTimer = setInterval(() => this.runFaceDetection(), 700);
}

private stopFaceDetectionLoop(): void {
  if (this.faceDetectionTimer) {
    clearInterval(this.faceDetectionTimer);
    this.faceDetectionTimer = null;
  }
  this.multipleFacesDetected = false;
  this.noFaceDetected = false;
}

private async runFaceDetection(): Promise<void> {
  if (!this.faceDetectionReady || !this.onCamera || this.isDetecting) { return; }
  const videoEl: HTMLVideoElement = this.webcamComponentRef?.nativeVideoElement;
  if (!videoEl || videoEl.readyState < 2) { return; }

  this.isDetecting = true;
  try {
    const detections = await faceapi.detectAllFaces(videoEl, new faceapi.TinyFaceDetectorOptions());
    this.multipleFacesDetected = detections.length > 1;
    this.noFaceDetected = detections.length === 0;
  } catch (err) {
    // Any runtime failure (e.g. WebGL/backend issue on a particular machine)
    // disables the check for this session rather than breaking photo capture.
    console.warn('Face detection failed; disabling multi-face check for this session.', err);
    this.faceDetectionReady = false;
    this.multipleFacesDetected = false;
    this.noFaceDetected = false;
  } finally {
    this.isDetecting = false;
  }
}

ngOnDestroy(): void {
  this.stopFaceDetectionLoop();
}
    public webcamImage: WebcamImage = null;
    private trigger: Subject<void> = new Subject<void>();
  triggerSnapshot(): void {
    this.trigger.next();
  }
  handleImage(webcamImage: WebcamImage): void {
    this.stopFaceDetectionLoop();
    this.webcamImage = webcamImage;
    this.visitorPhoto = webcamImage.imageAsDataUrl;
    this.image1 = this.DataURIToBlob(webcamImage.imageAsDataUrl);
    this.web_Image = true;
    this.onCamera = false;
    this.strCam = false;
  }
    // handleInitError(error: WebcamInitError): void {
    //   this.onCamera = false;
    //   this.strCam = true;
    //   if (error?.mediaStreamError?.name === 'NotAllowedError') {
    //     this.cameraError = 'Camera permission denied. Please allow camera access.';
    //   } else if (error?.mediaStreamError?.name === 'NotFoundError') {
    //     this.cameraError = 'No camera found on this device.';
    //   } else {
    //     this.cameraError = 'Unable to start camera.';
    //   }
    // }

    public get triggerObservable(): Observable<void> {
      return this.trigger.asObservable();
    }

    reset() {                           // used by "Retake"
      this.stopFaceDetectionLoop();
      this.webcamImage = null;
      this.visitorPhoto = '';
      this.image1 = null;
      this.web_Image = false;
      this.capturePic = false;
      this.cameraError = '';
      this.strCamera();                 // reopen camera straight away
    }
    resetCameraState() {                // full clear, used after save
      this.stopFaceDetectionLoop();
      this.webcamImage = null;
      this.visitorPhoto = '';
      this.image1 = null;
      this.web_Image = false;
      this.onCamera = false;
      this.capturePic = false;
      this.strCam = true;
      this.cameraError = '';
    }
    stopCamera() {
      this.stopFaceDetectionLoop();
      this.onCamera = false;
      this.strCam = !this.web_Image;
    }

    DataURIToBlob(dataURI: string) {
      const splitDataURI = dataURI.split(',')
      const byteString = splitDataURI[0].indexOf('base64') >= 0 ? atob(splitDataURI[1]) : decodeURI(splitDataURI[1])
      const mimeString = splitDataURI[0].split(':')[1].split(';')[0]

      const ia = new Uint8Array(byteString.length)
      for (let i = 0; i < byteString.length; i++)
        ia[i] = byteString.charCodeAt(i)

      return new Blob([ia], { type: mimeString })
    }

    // Trigger the hidden file input when the image is clicked
    triggerFileInput(): void {
      debugger
      this.fileInput.nativeElement.click();
    }
    triggerFileInput1(): void {
      debugger
      this.CovisifileInput.nativeElement.click();
    }

    //   incomingfile1(event) {
    //     debugger
    //     this.covisifile_emp = event.target.files[0];
    //     this.covisifilnm = this.covisifile_emp?.name;

    // }


    //   incomingfile1(event) {
    //     debugger
    //     this.covisifile_emp = event.target.files[0];
    //     this.covisifilnm = this.covisifile_emp?.name;

    //     const fileType = this.covisifile_emp.type;

    //     const reader = new FileReader();

    //     reader.onload = () => {
    //       // The Base64 string is in reader.result
    //       const base64String = reader.result as string;

    //          // new  file content
    //  // Prepare the content and file details
    //  const fileDetails = {
    //   IDProofImage: base64String,
    //   FileName: this.covisifilnm,
    //   Content: fileType
    // };

    // // new file content

    //       // Store the Base64 string in your form control
    //       // this.addAppointmentForm.patchValue({
    //       //   IDProofImage: base64String
    //       // });

    //       this.Co_IDProofImage = base64String

    //       this.FileName=this.covisifilnm
    //       this.Content=fileType

    //       console.log("Base64 String:", base64String);  // This will log the Base64 representation of the file
    //     };

    //     reader.onerror = (error) => {
    //       console.error("Error converting file to Base64:", error);
    //     };

    //     // Read the file as a data URL (Base64 encoded)
    //     reader.readAsDataURL(this.covisifile_emp);
    //   }


    incomingfile1(event: any) {
      debugger;
      this.covisifile_emp = event.target.files[0];
      this.covisifilnm = this.covisifile_emp?.name;

      const fileType = this.covisifile_emp.type;

      // 🔍 Check if file is .apk
      const fileExtension = this.covisifilnm?.split('.').pop()?.toLowerCase();
      if (fileExtension === 'apk') {
        this.toastr.error('APK files are not allowed!', 'Upload Error');
        event.target.value = ''; // optional: clear file input
        this.covisifilnm = ""
        return; // 🚫 stop processing
      }

      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result as string;

        const fileDetails = {
          IDProofImage: base64String,
          FileName: this.covisifilnm,
          Content: fileType
        };

        // Store in component variables
        this.Co_IDProofImage = base64String;
        this.FileName = this.covisifilnm;
        this.Content = fileType;

        console.log("Base64 String:", base64String);
      };

      reader.onerror = (error) => {
        console.error("Error converting file to Base64:", error);
      };

      reader.readAsDataURL(this.covisifile_emp);
    }


    getDepartmentList() {
      this.dataservice.getRecordsNoFilter('Gate/GetGateDeatils?UserID=' + this.userId).subscribe(res => {
        console.log(res);
        res.reverse();
        this.Gatelist = res[0].data;
        this.totalRecords = this.Gatelist.length;
      }, err => {
        // console.log(err.error.error);
        if (err.status == 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }

    getDepartmentList1(id) {
      this.dataservice.getRecordsNoFilter('Gate/GetGateDeatilsByBranchID?BranchID=' + id + '&UserID=' + this.userId).subscribe(res => {
        console.log("called+?BranchID=", res);
        res.reverse();
        // alert("called+?BranchID="+id+'&UserID='+ this.userId)
        this.Gatelist = res
        // this.totalRecords = this.Gatelist[0].length;
      }, err => {
        // console.log(err.error.error);
        if (err.status == 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }

    getAccessPointList() {
      this.dataservice.getRecordsNoFilter('AccessPoint/GetAccessPointDetails?UserID=' + this.userId).subscribe(res => {
        console.log("Branch list", res);
        // res.reverse();
        this.AccessList = res;;
        // this.totalRecords = this.AccessList.length;
      }, err => {
        // console.log(err.error.error);
        if (err.status == 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }

    getAccessPointList1(id) {
      this.dataservice.getRecordsNoFilter('AccessPoint/GetAccessPointDetailsByBranch?BranchID=' + id + '&UserID=' + this.userId).subscribe(res => {
        console.log("Branch list", res);
        // res.reverse();
        this.AccessList = res;
        this.totalRecords = this.AccessList.length;
      }, err => {
        // console.log(err.error.error);
        if (err.status == 0) {
          this.toastr.error('Server Side Error');
        }
      })
    }

    getIdproof(event) {
      this.getIdproofvalue = event.target.value;
      this.selectedIDProof = this.getIdproofvalue;
      this.idProofInputValue = document.getElementById('txtvalIDProof') as HTMLInputElement;
      this.updateIDProofValidation1();
      // this.clearValidationMessage(); 
    }


    // getIdproof(event) {
    //   this.getIdproofvalue = event.target.value
    //   this.selectedIDProof = this.getIdproofvalue;

    //   this.updateIDProofValidation1();
    //   this.clearValidationMessage(); // Add this line to clear the message when the field is valid
    // }


    // This method will clear the validation message if the input matches the pattern
    clearValidationMessage(idProofInput) {
      if (idProofInput?.validity.valid) {
        this.validationMessage = ''; // Clear validation message if valid
      } else {
        this.validationMessage = this.validationMessage || 'Invalid format.';
      }
    }

    validateIDProof(inputValue: string) {
      const patterns = {
        AadhaarCard: /^[0-9]{12}$/, // Aadhaar: 12 digits
        PanCard: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, // PAN: ABCDE1234F
        DrivingLicence: /^[A-Z0-9-]{5,20}$/, // License: Alphanumeric with optional dashes
        VoterId: /^[A-Z]{3}[0-9]{7}$/, // Voter ID: ABC1234567
      };

      // Get the selected pattern
      const pattern = patterns[this.selectedIDProof];
      if (pattern) {
        // Check if the input matches the pattern
        if (!pattern.test(inputValue)) {
          // Show error if it doesn't match
          this.validationMessage = `Invalid format for ${this.selectedIDProof}.`;
        } else {
          // Clear error if it matches
          this.validationMessage = '';
        }
      } else {
        this.validationMessage = 'Please select an ID proof type.';
      }
    }

    // This method applies the validation dynamically based on selected ID Proof
    //  updateIDProofValidation1() {
    //   const idProofInput = document.getElementById('txtvalIDProof') as HTMLInputElement;
    //   this.validationMessage = ''; // Reset validation message

    //   // Remove existing validations (optional, depending on your approach)
    //   idProofInput?.setCustomValidity('');

    //   switch (this.selectedIDProof) {
    //     case 'AadhaarCard':
    //       // Aadhaar: 12 digits
    //       idProofInput?.setCustomValidity('');  // Reset error first
    //       idProofInput?.setAttribute('pattern', '^[0-9]{12}$');
    //       this.validationMessage = 'Aadhaar number must be a 12-digit numeric value.';
    //       break;
    //     case 'PanCard':
    //       // PAN: ABCDE1234F
    //       idProofInput?.setCustomValidity('');
    //       idProofInput?.setAttribute('pattern', '^[A-Z]{5}[0-9]{4}[A-Z]{1}$');
    //       this.validationMessage = 'PAN number must be in the format ABCDE1234F.';
    //       break;
    //     case 'DrivingLicence':
    //       // License: Alphanumeric with dashes (e.g. ABC123-456)
    //       idProofInput?.setCustomValidity('');
    //       idProofInput?.setAttribute('pattern', '^[A-Z0-9-]{5,20}$');
    //       this.validationMessage = 'License number must be alphanumeric with optional dashes.';
    //       break;
    //     case 'VoterId':
    //       // Voter ID: 3 letters followed by 7 digits
    //       idProofInput?.setCustomValidity('');
    //       idProofInput?.setAttribute('pattern', '^[A-Z]{3}[0-9]{7}$');
    //       this.validationMessage = 'Voter ID must be in the format ABC1234567.';
    //       break;
    //     default:
    //       idProofInput?.setCustomValidity('');
    //       this.validationMessage = '';
    //   }
    // }

    // Dynamically updates the validation message and pattern
    //  updateIDProofValidation1() {
    //   this.validationMessage = ''; // Reset validation message
    //   const idProofInput = document.getElementById('txtvalIDProof') as HTMLInputElement;

    //   switch (this.selectedIDProof) {
    //     case 'AadhaarCard':
    //       idProofInput?.setAttribute('pattern', '^[0-9]{12}$');
    //       this.validationMessage = 'Aadhaar number must be a 12-digit numeric value.';
    //       break;
    //     case 'PanCard':
    //       idProofInput?.setAttribute('pattern', '^[A-Z]{5}[0-9]{4}[A-Z]{1}$');
    //       this.validationMessage = 'PAN number must be in the format ABCDE1234F.';
    //       break;
    //     case 'DrivingLicence':
    //       idProofInput?.setAttribute('pattern', '^[A-Z0-9-]{5,20}$');
    //       this.validationMessage = 'License number must be alphanumeric with optional dashes.';
    //       break;
    //     case 'VoterId':
    //       idProofInput?.setAttribute('pattern', '^[A-Z]{3}[0-9]{7}$');
    //       this.validationMessage = 'Voter ID must be in the format ABC1234567.';
    //       break;
    //     default:
    //       idProofInput?.setCustomValidity('');
    //       this.validationMessage = '';
    //   }
    //     // Update the pattern attribute
    //     if (idProofInput) {
    //       idProofInput.setAttribute('pattern', regexPattern);

    //       // Validate the current input value
    //       const regex = new RegExp(regexPattern);
    //       if (regex.test(idProofInput.value)) {
    //         // Clear validation message if input is valid
    //         this.validationMessage = '';
    //       }
    //     }
    // }


    // updateIDProofValidation1() {
    //   this.validationMessage = ''; // Reset validation message
    //   const idProofInput = document.getElementById('txtvalIDProof') as HTMLInputElement;

    //   // Define regex for different ID proof types
    //   let regexPattern = '';
    //   switch (this.selectedIDProof) {
    //     case 'AadhaarCard':
    //       regexPattern = '^[0-9]{12}$';
    //       this.validationMessage = 'Aadhaar number must be a 12-digit numeric value.';
    //       break;
    //     case 'PanCard':
    //       regexPattern = '^[A-Z]{5}[0-9]{4}[A-Z]{1}$';
    //       this.validationMessage = 'PAN number must be in the format ABCDE1234F.';
    //       break;
    //     case 'DrivingLicence':
    //       regexPattern = '^[A-Z0-9-]{5,20}$';
    //       this.validationMessage = 'License number must be alphanumeric with optional dashes.';
    //       break;
    //     case 'VoterId':
    //       regexPattern = '^[A-Z]{3}[0-9]{7}$';
    //       this.validationMessage = 'Voter ID must be in the format ABC1234567.';
    //       break;
    //     default:
    //       regexPattern = '';
    //       this.validationMessage = '';
    //   }

    //   // Update the pattern attribute
    //   if (idProofInput) {
    //     idProofInput.setAttribute('pattern', regexPattern);

    //     // Validate the current input value
    //     const regex = new RegExp(regexPattern);
    //     if (regex.test(idProofInput.value)) {
    //       // Clear validation message if input is valid
    //       this.validationMessage = '';
    //     }
    //   }
    // }

    updateIDProofValidation1() {
      this.validationMessage1 = ''; // Reset validation message
      const idProofInput = document.getElementById('txtvalIDProof') as HTMLInputElement;

      // Define regex and maxlength for different ID proof types
      let regexPattern = '';
      let maxLength = '';

      switch (this.selectedIDProof) {
        case 'AadhaarCard':
          regexPattern = '^[0-9]{12}$';
          maxLength = '12';
          this.validationMessage1 = 'Aadhaar number must be a 12-digit numeric value.';
          break;
        case 'PanCard':
          regexPattern = '^[A-Z]{5}[0-9]{4}[A-Z]{1}$';
          maxLength = '10';
          this.validationMessage1 = 'PAN number must be in the format ABCDE1234F.';
          break;
        case 'DrivingLicence':
          regexPattern = '^[A-Z0-9-]{5,20}$';
          maxLength = '20';
          this.validationMessage1 = 'License number must be alphanumeric with optional dashes.';
          break;
        case 'VoterId':
          regexPattern = '^[A-Z]{3}[0-9]{7}$';
          maxLength = '10';
          this.validationMessage1 = 'Voter ID must be in the format ABC1234567.';
          break;
        default:
          regexPattern = '';
          maxLength = '';
          this.validationMessage1 = '';
      }

      // Update the pattern and maxlength attributes
      if (idProofInput) {
        idProofInput.setAttribute('pattern', regexPattern);
        idProofInput.setAttribute('maxlength', maxLength);

        // Validate the current input value
        const regex = new RegExp(regexPattern);
        if (regex.test(idProofInput.value)) {
          this.validationMessage1 = ''; // Clear validation message if input is valid
        }
      }
    }

    goBackList(event) {
      // this.router.navigate(['auth/list/appoinment'])
      this.router.navigate(['auth/list']);
    }

    onIDProofChange() {
      const selectedIDProof = this.addAppointmentForm.get('idProof')?.value;

      const proofMap: { [key: string]: string } = {
        AadhaarCard: 'Aadhaar Card',
        PanCard: 'Pan Card',
        VoterId: 'Voter Id',
        DrivingLicence: 'Driving Licence',
        Passport: 'Passport'
      };

      this.idProofName = proofMap[selectedIDProof] || '';


      this.updateIDProofValidation();
    }


    // updateIDProofValidation() {
    //   const idProofControl = this.addAppointmentForm.get('IDProofNumber');
    //   const selectedIDProof = this.addAppointmentForm.get('idProof')?.value;

    //   idProofControl?.clearValidators();

    //   if (selectedIDProof) {
    //     switch (selectedIDProof) {
    //       case 'AadhaarCard':
    //         idProofControl?.setValidators([
    //           Validators.pattern(/^\d{12}$/) // Aadhaar: 12-digit numeric
    //         ]);
    //         this.validationMessage = 'Aadhaar number must be a 12-digit numeric value.';
    //         break;

    //       case 'PanCard':
    //         idProofControl?.setValidators([
    //           Validators.pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/) // PAN: 5 letters, 4 digits, 1 letter
    //         ]);
    //         this.validationMessage = 'PAN number must be in the format ABCDE1234F.';
    //         break;

    //       case 'DrivingLicence':
    //         idProofControl?.setValidators([
    //           Validators.pattern(/^[A-Z0-9-]{5,20}$/) // License: Alphanumeric with dashes
    //         ]);
    //         this.validationMessage = 'License number must be alphanumeric with optional dashes.';
    //         break;

    //       case 'VoterId':
    //         idProofControl?.setValidators([
    //           Validators.pattern(/^[A-Z]{3}[0-9]{7}$/) // Voter ID: 3 letters followed by 7 digits
    //         ]);
    //         this.validationMessage = 'Voter ID must be in the format ABC1234567.';
    //         break;

    //       default:
    //         this.validationMessage = '';
    //     }
    //   }

    //   idProofControl?.updateValueAndValidity();
    // }




    updateIDProofValidation() {
      const idProofControl = this.addAppointmentForm.get('IDProofNumber');
      const selectedIDProof = this.addAppointmentForm.get('idProof')?.value;

      idProofControl?.clearValidators(); // Remove existing validators

      if (selectedIDProof) {
        switch (selectedIDProof) {
          case 'AadhaarCard':
            idProofControl?.setValidators([
              Validators.required,
              Validators.pattern(/^\d{12}$/) // Aadhaar: 12-digit numeric
            ]);
            this.validationMessage = 'Aadhaar number must be a 12-digit numeric value.';
            break;

          case 'PanCard':
            idProofControl?.setValidators([
              Validators.required,
              Validators.pattern(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/) // PAN: 5 letters, 4 digits, 1 letter
            ]);
            this.validationMessage = 'PAN number must be in the format ABCDE1234F.';
            break;

          case 'VoterId':
            idProofControl?.setValidators([
              Validators.required,
              Validators.pattern(/^[A-Z]{3}[0-9]{7}$/) // Voter ID: 3 letters followed by 7 digits
            ]);
            this.validationMessage = 'Voter ID must be in the format ABC1234567.';
            break;

          case 'DrivingLicence':
            idProofControl?.setValidators([
              Validators.required,
              Validators.pattern(/^[A-Z0-9-]{5,20}$/) // License: Alphanumeric with dashes
            ]);
            this.validationMessage = 'License number must be alphanumeric with optional dashes.';
            break;

          case 'Passport':
            idProofControl?.setValidators([
              Validators.required,
              Validators.pattern(/^[A-Za-z0-9]{6,9}$/) // Passport: 6-9 alphanumeric
            ]);
            this.validationMessage = 'Passport number must be 6-9 alphanumeric characters.';
            break;

          default:
            this.validationMessage = '';
        }
      } else {
        this.validationMessage = '';
      }

      idProofControl?.updateValueAndValidity(); // Update form control validation
    }


    restrictAadhaarInput(event: KeyboardEvent) {
      const selectedIDProof = this.addAppointmentForm.get('idProof')?.value;

      // Restrict input to numbers only when Aadhaar is selected
      if (selectedIDProof === 'AadhaarCard' && !/^\d$/.test(event.key) && event.key !== 'Backspace' && event.key !== 'Delete') {
        event.preventDefault();
      }
    }

    validateAadhaarInput() {
      const idProofControl = this.addAppointmentForm.get('IDProofNumber');
      const selectedIDProof = this.addAppointmentForm.get('idProof')?.value;

      if (selectedIDProof === 'AadhaarCard') {
        let value = idProofControl?.value;

        // Remove any non-numeric characters
        value = value.replace(/\D/g, '');

        // Ensure only 12 digits are allowed
        if (value.length > 12) {
          value = value.substring(0, 12);
        }

        idProofControl?.setValue(value, { emitEvent: false }); // Set cleaned value
      }
    }



    CheckBlackListUser(event: any) {

      debugger
      this.BlackUserData = event.target.value


      this.dataservice.getRecordsNoFilter('Appointment/CheckBlackListMob?UserID=' + this.userId + '&VisiMobileNo=' + this.BlackUserData).subscribe(res => {
        console.log("CheckBlackListMob bLACKres", res)

        if (res == -3) {
          this.toastr.error("The existing visitor has already been added to the blacklist.");

        }
        else {
          // if(this.filterlist.length !== 0){
          if (this.filterlist.length == 0) {
            // this.editVisitorMobViseDATA()
          }

          // this.dataservice.getRecordsNoFilter('Appointment/GetAppointmentDeatilsByAppMobno?VisiMobileNo='+this.BlackUserData).subscribe(res=>{
          //   console.log("Mobile wise data=",res)


          // })

        }



      })
    }


    editVisitorMobViseDATA() {
      debugger
      // this.spinner.show();
      this.dataservice.createRecord('Appointment/GetAppointmentDeatilsByAppMobno?VisiMobileNo=' + this.BlackUserData, {}).subscribe(res => {
        console.log("Mobile wise data=", res)
        this.filterlist1 = res;
        // empId

        if (this.filterlist1.length !== 0) {
          this.visitorDetail = true;
          this.showList = false;
          this.empID = this.filterlist1[0]?.empid;
          // this.empID=this.filterlist[0]?.empsrno
          this.VISIId = this.filterlist1[0].visiID;
          this.approvalAuthority = this.filterlist1[0].approvalRequired;
          if (this.approvalAuthority === "") {
            this.approvalAuthority = null
          }

          this.addAppointmentForm.controls.visitorName.setValue(this.filterlist1[0]?.visiName);
          this.addAppointmentForm.controls.visiCatID.setValue(this.filterlist1[0]?.visi_cat_id);
          this.addAppointmentForm.controls.companyName.setValue(this.filterlist1[0]?.visiCompany);
          this.addAppointmentForm.controls.mobileNumber.setValue(this.filterlist1[0]?.visiMobileNo);
          if (this.filterlist[0]?.visiEmailID != 'null') {
            this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist1[0]?.visiEmailID);
          }
          // this.addAppointmentForm.controls.visitorEmail.setValue(this.filterlist[0]?.visiEmailID);
          this.addAppointmentForm.controls.autherityPerson.setValue(this.filterlist1[0]?.approvPersonID);
          if (this.filterlist1[0]?.visiAdd != 'null')
            this.addAppointmentForm.controls.address.setValue(this.filterlist1[0]?.visiAdd);
          if (this.roleName != "Admin") {
            this.addAppointmentForm.controls.branch.setValue(this.branchName);
          }
          else {
            let branchId = this.filterlist1[0]?.branchID_visit;
            this.addAppointmentForm.controls.branch.setValue(branchId);


            this.getDepartmentList1(branchId)
            this.getAccessPointList1(branchId)
          }

          // else{   
          //    let branchId = this.filterlist[0]?.branchID_visit;
          //   this.addAppointmentForm.controls.branch.setValue(branchId);
          // }

          const vd = this.filterlist[0]?.vehicleDetail;
          const hasVehicle = this.toBool(this.filterlist[0]?.isSecurityLevelRequired) || (!!vd && vd !== 'null');
          this.addAppointmentForm.controls.IsSecurityLevelRequired.setValue(hasVehicle);
          this.addAppointmentForm.controls.VehicleDetail.setValue(vd && vd !== 'null' ? vd : '');
          //this.getHostNameList(this.empno,branchId)
          if (this.filterlist1[0]?.vehicleNo != 'null')
            this.addAppointmentForm.controls.vehicleNumber.setValue(this.filterlist1[0]?.vehicleNo);
          let gender = this.filterlist1[0].gender.trim()
          if (gender == 'M') {
            this.addAppointmentForm.controls.gender.setValue('M')
          }
          else if (gender == 'F') {
            this.addAppointmentForm.controls.gender.setValue('F')
          }
          else {
            this.addAppointmentForm.controls.gender.setValue('O')
          }


          var confID = this.filterlist1[0]?.conferenceId
          this.addAppointmentForm.controls.conferenceId.setValue(confID);
          setTimeout(() => {
            if (this.roleName != "User") {
              this.addAppointmentForm.controls.department.setValue(this.filterlist1[0]?.deptid_visit);
            }
            if (this.roleName == "User") {
              this.addAppointmentForm.controls.department.setValue(this.deptName);
            }
            // let branchId = this.filterlist[0]?.branchID_visit;
            // this.addAppointmentForm.controls.branch.setValue(branchId);
            if (this.StoreDeptid != 0) {
              this.getConferenceDetails();
              // alert("not called")
            }

          }, 1000);

          this.StoreDeptid = this.filterlist1[0]?.deptid_visit
          // alert(' this.StoreDeptid'+this.StoreDeptid)

          this.addAppointmentForm.controls.purpose.setValue(this.filterlist1[0]?.purpose_id);
          this.addAppointmentForm.controls.empId.setValue(this.empID)
          if (this.filterlist1[0]?.assets != 'null') {
            this.addAppointmentForm.controls.assets.setValue(this.filterlist1[0]?.assets);
          }


          // new bind 
          this.filnm = this.filterlist1[0]?.fileName
          this.idProofImage = this.filterlist1[0]?.idProofImage
          console.log(" this.idProofImage", this.idProofImage)
          this.addAppointmentForm.controls.idProof.setValue(this.filterlist1[0]?.idProof);
          this.addAppointmentForm.controls.GateId.setValue(this.filterlist1[0]?.gateId);
          this.addAppointmentForm.controls.AccessPointID.setValue(this.filterlist1[0]?.accessPointID);
          this.addAppointmentForm.controls.conferenceId.setValue(this.filterlist1[0]?.conferenceId);
          if (this.filterlist1[0]?.visiDesigName != 'null') {
            this.addAppointmentForm.controls.designation.setValue(this.filterlist1[0]?.visiDesigName);
          }
          // this.addAppointmentForm.controls.designation.setValue(this.filterlist[0]?.visiDesigName);
          if (this.filterlist1[0]?.idProofNumber != 'null') {
            this.addAppointmentForm.controls.IDProofNumber.setValue(this.filterlist1[0]?.idProofNumber);

          }



          this.addAppointmentForm.controls.empId.setValue(this.filterlist1[0]?.empid);


          //  let dataImage=this.filterlist[0]?.idProofImage
          // this.convertAllInE(dataImage)
          //  image for edit
          this.uploadImage = this.filterlist1[0]?.idProofImage

          // const text = this.filterlist1[0]?.appDatefrom;
          // const dt = text?.split('T');
          // const currentDate = new Date();

          // if (new Date(dt[0]) < currentDate) {
          //   this.addAppointmentForm.controls.fromDt.setValue(this.datePipe.transform(currentDate, 'yyyy-MM-dd'));
          // } else {
          //   this.addAppointmentForm.controls.fromDt.setValue(dt[0]);
          // }

          // const text1 = this.filterlist1[0]?.appDateTo;
          // const dt1 = text1?.split('T');

          // if (new Date(dt1[0]) < currentDate) {
          //   this.addAppointmentForm.controls.toDt.setValue(this.datePipe.transform(currentDate, 'yyyy-MM-dd'));
          // } else {
          //   this.addAppointmentForm.controls.toDt.setValue(dt1[0]);
          // }

          // if (this.status != 1) {
          //   this.addAppointmentForm.controls.fromTime.setValue(this.currentTime);
          //   this.addAppointmentForm.controls.ToTime.setValue(this.nextTime);
          // } else {
          //   const strTime = moment(this.filterlist1[0].appTimefrom).format('HH:mm');
          //   const endTime = moment(this.filterlist1[0].appTimeto).format('HH:mm');

          //   if (new Date(this.from_Date + 'T' + strTime) < currentDate) {
          //     this.addAppointmentForm.controls.fromTime.setValue(this.datePipe.transform(currentDate, 'HH:mm'));
          //   } else {
          //     this.addAppointmentForm.controls.fromTime.setValue(strTime);
          //   }

          //   if (new Date(this.to_Date + 'T' + endTime) < currentDate) {
          //     this.addAppointmentForm.controls.ToTime.setValue(this.datePipe.transform(currentDate, 'HH:mm'));
          //   } else {
          //     this.addAppointmentForm.controls.ToTime.setValue(endTime);
          //   }
          // }

          // this.appID = this.filterlist1[0]?.appID;
          // this.from_Date = this.filterlist1[0]?.appDatefrom;
          // let fdt = this.from_Date.split('T');
          // this.to_Date = this.filterlist1[0]?.appDateTo;
          // let tDt = this.to_Date.split('T');
          // let strDt = fdt[0];
          // let endDt = tDt[0];

          // this.getDtDifference(strDt, endDt);

          // if (strDt == endDt && this.daydiff === 0) {
          //   this.showTime = true;
          // } else {
          //   this.showTime = false;
          // }

          // new pratik

          if (this.roleName == 'Admin') {
            // this.addAppointmentForm.controls.empId.setValue(this.empno);
            // this.addAppointmentForm.controls.branch.setValue(this.branch_ID)
          }
          else if (this.roleName == 'BranchAdmin') {
            // this.addAppointmentForm.value.branch 
            this.addAppointmentForm.controls.branch.setValue(this.branchName);
            // this.addAppointmentForm.controls.empId.setValue(this.empName);
          }
          else {
            // this.addAppointmentForm.value.branch 
            this.addAppointmentForm.controls.branch.setValue(this.branchName);
            this.addAppointmentForm.controls.empId.setValue(this.empName);
          }
          var canteenF = this.filterlist1[0].canteenFoodAllow.trim();
          if (canteenF === 'Y') {
            this.addAppointmentForm.controls.canteenFood.setValue(true)
          }
          else {
            this.addAppointmentForm.controls.canteenFood.setValue(false)

          }

          // var selectdata = this.filterlist[0].covisitor;
          // var selectData = this.filterlist.filter(item => item.visiName == selectdata[0]?.covisiName)
          // console.log('selectData1111',selectData);

          // this.editedCovisi = selectdata.length;

          this.spinner.hide();

        }



      },
        (err) => {
          // //console.log(err.error.error);
          if (err.status === 0) {
            this.toastr.error('Server Side Error');
            this.spinner.hide();
          }
        }
      );

    }


    onAuthorityChange(event: Event): void {
      this.ApprovalAutherityselectedValue = (event.target as HTMLSelectElement).value;
      console.log('Selected ID:', this.ApprovalAutherityselectedValue);
    }

    callModal() {
      const modalElement = document.getElementById('exampleModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    }


    acceptConsent(): void {
      if (!this.isChecked) { return; }
      this.consentAccepted = true;
      window.scrollTo({ top: 0 });
    }

    onCheckboxChange(event: Event): void {
      const input = event.target as HTMLInputElement;
      this.isChecked = input.checked;
    }

    disablePage() {
      // Attempt to close if this tab was opened by script
      if (window.opener) {
        window.close();
        return;
      }

      // Try standard close in same tab context
      window.open('', '_self');
      window.close();

      // Fallback: if the browser blocks close, navigate away
      setTimeout(() => {
        // You can change this to a route in your app if preferred, e.g., this.router.navigate(['/auth/list'])
        window.location.href = 'about:blank';
      }, 100);
    }

  }
