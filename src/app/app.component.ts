import { Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ConnectionService } from 'ng-connection-service';
import { ToastrService } from 'ngx-toastr';
import { BehaviorSubject } from 'rxjs';
import { first } from 'rxjs/operators';
import { DataService } from './services/data.service';
import { UserService } from './services/user.service';

import { InactivityService } from './services/inactivity.service';
import { SharedService } from './layout/header/SharedService';
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'alleviz';
  isConnected = true;
  // getApi = 'Values/MoveData';
  noInternetConnection: boolean;
  moveData = [];
  mealTimeArray = [];
  load: any;
  public time: Date = new Date();
  now: any;
  etimeData;
  public isUserLoggedIn: BehaviorSubject<boolean> =
    new BehaviorSubject<boolean>(false);
  userId: any;
  unm: string;
  printerType: string;

    

  constructor(
    private connectionService: ConnectionService,
    private dataservice: DataService,
    public userService: UserService,
    public sharedService: SharedService,
    private toaster: ToastrService,
    private router: Router,
   
        private activatedRoute: ActivatedRoute,
    private inactivityService: InactivityService,
      private spinner: NgxSpinnerService,
  ) {

    this.activatedRoute.queryParams.subscribe(params => {
      const userId = params['UserID'];
      console.log('UserID:', userId);
  
      if (userId) {
        // Do something with the userId, like fetch data or redirect
        // Example: Redirect to a user details page
        // this.router.navigate(['/auth/list'], { queryParams: { UserID: userId } });
      }
    });

    // this.activatedRoute.queryParams.subscribe(params => {
    //   const userId = params['UserID'];
    //   console.log('👉 UserID from URL:', userId);
  
 
    // });

    this.userId = sessionStorage.getItem('emp');
    this.unm = sessionStorage.getItem('unm');

    this.connectionService.monitor().subscribe((isConnected) => {
      this.isConnected = isConnected;
      if (this.isConnected) {
        this.noInternetConnection = false;
        this.toaster.success('Internet Connection Available');
      } else {
        this.noInternetConnection = true;
        localStorage.removeItem('currentUser');
        this.router.navigate(['login']);
        this.toaster.error('No Internet Connection Available..!');
      }
    });


    // hub


    // new get params

    // this.activatedRoute.queryParams.subscribe((params) => {
    //   const userId = params['UserID'];
    //   console.log('UserID: Activated rout' , userId);
    // });

    

    // this.activatedRoute.fragment.subscribe(fragment => {
    //   if (fragment) {
    //     const queryString = fragment.split('?')[1];
    //     const urlParams = new URLSearchParams(queryString);
    //     const userId = urlParams.get('UserID');
    //     console.log('UserID from fragment:', userId);
    //   }
    // });
  
      // new get params

  }

  ngOnInit(){
     
    this.activatedRoute.queryParams.subscribe(params => {
      const userId = params['UserID'];
      console.log('UserID:', userId);
    
      if (userId) {
        this.spinner.show
        this.dataservice.getRecordsNoFilter('Login/GetUserNameandPassByUserID?UserID=' + userId)
          .subscribe(res => {
            if(res[0].userID < 0){
              // this.toaster.error(res[0].username);
              this.userService.isSubmited=res[0].username;
              return;
            }
            this.userService.visitorEmail=res[0].visitorEmail;
            this.userService.inviteBranchID = res[0].branchID;
            this.userService.inviteBranchName = res[0].branchName;
            console.log("GetUserNameandPassByUserID==", res);
            // sessionStorage.setItem('userIDNew',res[0].userID)
            this.userService.respUserId = res[0].userID;
            this.userService.storeUserId(res[0].userID)
            // this.dataservice.postRecord(
            //   'Login/CheckUsercredentials?User_Name=' + res[0].username + '&Password=' + res[0].password,
            //   {}
            // ).subscribe(res => {
  
              

            // this.userService.login(
            //   'Login/JWTToken?Username=' + res[0].username + '&Password=' + res[0].password,
            //   {}
            // );
        
          this.userService.login(res[0].username,res[0].password)
            
            
          });
           
          // this.auth/list/appoinment?UserID=110
          // this.router.navigate(['auth/list/appoinment'])
      
  }
})
  }
 










// call the api for logout session tab closed

// @HostListener('window:beforeunload', ['$event'])
// beforeUnloadHandler(event: Event) {
//   // Making the API call when the tab or window is about to close
//   this.logout();
// }

@HostListener('window:unload', ['$event'])
unloadHandler(event: Event) {
  // Manually construct the full API URL

 // Ensure the username is defined
 if (!this.unm) {
  console.warn('Username is undefined. Skipping logout call.');
  return;
}

  const fullUrl = `${this.dataservice.baseUrl}Login/LogOutForWeb?User_Name=${this.unm}`;

  // Create the payload for the POST request
  const payload = {}; // Add necessary payload data if needed

  // Use the Beacon API to send the logout request
  const result = navigator.sendBeacon(fullUrl, JSON.stringify(payload));

  console.log('Logout API called via sendBeacon:', result);
}






// call the api for logout session tab closed


logout() {
  const url = `Login/LogOutForWeb?User_Name=${this.unm}`;
  this.dataservice.createRecord(url, {}).subscribe(
    (res) => {
      console.log('logout res', res); 
    },
    (err) => {
      console.error('Error during logout:', err);
    }
  );
}


// ngOnInit() {
//   this.userService.getAllMasterCountList(); // Automatically triggers popup when conditions are met
// }

}