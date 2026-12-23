import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { DataService } from 'src/app/services/data.service';
import { SignalRService } from '../../masters/hub/hubService';
import * as forge from 'node-forge';

@Component({
  selector: 'app-appointment-pending-list',
  templateUrl: './appointment-pending-list.component.html',
  styleUrls: ['./appointment-pending-list.component.css']
})
export class AppointmentPendingListComponent implements OnInit {
  pendingList=[];
  empno;
  appID;
  empId;
  Level;
  TotalLevels;
  VisiCatID;
  nextId;
  appTypeID
  display = "none";
  remark: any;
  totalRecords: Number;
  page:Number=1;
  clicked;
  covisiCount;
  HubApprovelPendingCount: any;
  ref: any;
  HubApprovelPendingList: any;
  showVisiDeatails:boolean=false
  VisitorList: any;
  covisitorList: any;
  visitorImage: any;
  storeDATA: any;
  covisitorListlength: any;
  appDatefrom: any;
  appDateTo: any;


  // decrypted value

  privateKey : string = ` -----BEGIN RSA PRIVATE KEY-----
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

  constructor(
    private dataservice:DataService,
    private router:Router,
    private toastr:ToastrService,
    private hubData:SignalRService,
  ) { 



this.hubData.onDataReceived((data) => {
    debugger;
    // console.log('Data received:', data);
  
    // Remove string wrapping from the JSON array and parse it
    let parsedData: any = [];
    try {
      parsedData = JSON.parse(data);
    } catch (error) {
      console.error('Error parsing received data:', error);
      return;
    }
  
    // Check if the parsed data is an array and has at least one item
    if (Array.isArray(parsedData) && parsedData.length > 0) {
      // Extract the first object from the array
      const processedData = parsedData[0];
      console.log("processedData",processedData) 
      // Assign the data to variables
      this.HubApprovelPendingList = processedData?.ApprovelPendingList[0].data || [];
         console.log("this.HubApprovelPendingList",this.HubApprovelPendingList) 

         this.pendingList=this.HubApprovelPendingList
         this.pendingList.filter(item=>{
           if(item.appID){
             item['covisiCount']=item.covisitor[0].count;
             item['pendingCount']=item.approvepecount[0].penddingCount;
             return true;
           }
         })
         console.log(this.pendingList);
         
         this.totalRecords=this.pendingList?.length;

 


  
      // Trigger change detection
      this.ref.detectChanges();
    } else {
      // Handle cases where data is not an array or is empty
      console.error('Invalid data format received:', parsedData);
    }
  });
  

  }

  ngOnInit(): void {
    this.empno = sessionStorage.getItem('emp');
    this.getPedingList();
  
  }


  goBackList(){
    this.showVisiDeatails=false

  }


  
getPedingList(){
  this.dataservice.getRecordsNoFilter('Appointment/GetaApprovelPenddingDeatilsByEmpID?Empid='+this.empno).subscribe(res=>{
    this.pendingList=res[0].data;;;
    this.pendingList.filter(item=>{
      if(item.appID){
        item['covisiCount']=item.covisitor[0].count;
        item['pendingCount']=item.approvepecount[0].penddingCount;
        return true;
      }
    })
    console.log(this.pendingList);
    
    this.totalRecords=this.pendingList?.length;
  })
}
  //even and odd in javascript

  pageChanged(event) {
    this.page = event;
  }

getAcceptId(data){
  debugger

  this.storeDATA=data

  this.showVisiDeatails=true

  this.appID=data.appID;
  this.getVisitorDetailsList(this.appID)
}


  
getVisitorDetailsList(id){
  this.dataservice.getRecordsNoFilter('Appointment/GetaApprovelPenddingDeatilsByEmpIDAndAppId?Empid='+this.empno+'&AppID='+id).subscribe(res=>{
    
    console.log("this.VisitorList",res);
    // this.pendingList.filter(item=>{
    //   if(item.appID){
    //     item['covisiCount']=item.covisitor[0].count;
    //     item['pendingCount']=item.approvepecount[0].penddingCount;
    //     return true;
    //   }
    // })
    this.VisitorList=res
    this.visitorImage = this.VisitorList[0]?.idProofImage
    this.appDatefrom = this.VisitorList[0]?.appDatefrom
    this.appDateTo = this.VisitorList[0]?.appDateTo
    // appDatefrom==.appDateTo
    console.log("this.VisitorList",this.VisitorList);
    this.covisitorList=this.VisitorList[0].covisitors
    this.covisitorListlength =this.covisitorList.length


    // decrypt
    if (!this.covisitorList || this.covisitorList.length === 0) return;

  this.covisitorList.forEach(visitor => {
    if (visitor.co_IDProofNumber) {
      try {
        // Replace spaces with `+` to fix encoding issues
        const encryptedValue = visitor.co_IDProofNumber.replace(/ /g, "+");

        console.log("Processing Encrypted Value:", encryptedValue);

        // Load RSA private key
        const rsaPrivateKey = forge.pki.privateKeyFromPem(this.privateKey);
        console.log("Private Key Loaded");

        // Decode Base64 encoded encrypted value
        const encryptedBytes = forge.util.decode64(encryptedValue);
        console.log("Encrypted Bytes Length:", encryptedBytes.length);

        // Decrypt the message
        const decryptedMessage = rsaPrivateKey.decrypt(encryptedBytes, "RSAES-PKCS1-V1_5");

        // Assign the decrypted value back to the object
        visitor.co_IDProofNumber = decryptedMessage;

        console.log("Decrypted ID Proof Number:", decryptedMessage);
      } catch (error) {
        console.error("Error decrypting:", error);
        visitor.co_IDProofNumber = "Decryption Failed"; // Fallback message
      }
    }
  });
    // decrypt


    // decrypt visi
     // decrypt
     if (!this.covisitorList || this.covisitorList.length === 0) return;

     this.VisitorList?.forEach(visitor => {
      if (visitor.idProofNumber) {
        try {
          const encryptedValue = visitor.idProofNumber.replace(/ /g, "+");
          const rsaPrivateKey = forge.pki.privateKeyFromPem(this.privateKey);
          const encryptedBytes = forge.util.decode64(encryptedValue);
          visitor.idProofNumber = rsaPrivateKey.decrypt(encryptedBytes, "RSAES-PKCS1-V1_5");
        } catch (error) {
          console.error("Error decrypting:", error);
          visitor.idProofNumber = "Decryption Failed";
        }
      }
    });
    
    //  });
       // decrypt
    // decrypt visi
    console.log("this.covisitorList",this.covisitorList);
 
    
    // this.totalRecords=this.pendingList?.length;
  })
}


  accept(){
    debugger
   this.storeDATA
    console.log(this.storeDATA);
    this.clicked=true;
    debugger
    this.appID=this.storeDATA.appID;
    this.VisiCatID=this.storeDATA.visi_cat_id;
    this.empId=this.storeDATA.approvelID;
    this.TotalLevels=this.storeDATA.totalLevels;
    this.Level=this.storeDATA.level;
    this.appTypeID=this.storeDATA.appTypeID;
    this.nextId=this.storeDATA.nextApprovalID;
    const pendingCount=this.storeDATA.pendingCount;
    if(this.appTypeID!=2)
    {
      // if(this.VisiCatID==0 && pendingCount>0 && data.covisiCount!=0){
      //   this.toastr.error('Permission for Co-visitor entering in-premises is remaining.');
      // }
      // else{
        this.acceptData();
      // }
    }
 
    //epass sms
  // else if(this.VisiCatID==0){



  // }
    else{
      this.acceptData();
    }
  
    
  }
  acceptData(){
   debugger
    if(this.appTypeID==2){
      this.updateLinkExpiry();
    }
    else if(this.TotalLevels==this.Level)
    {
      this.sendHostEmailNotification()
    }
    else{
      this.getMail()
    }

}
  
  //   if(this.appTypeID==2){
  //     this.updateLinkExpiry();
  //   }
  //   else if(this.TotalLevels==this.Level)
  //   {
  //     this.sendHostEmailNotification()
  //   }
  //   else{
  //     this.getMail()
  //   }
  // }
  updateLinkExpiry(){
    let visiCatId=this.VisiCatID==undefined?0:this.VisiCatID
    let  level = parseInt(this.Level);
    let url = 'Email/UpdateLinkExpiry';
    let updatelinkExpiryData={
      AppID: parseInt(this.appID),
      VisiCatID: parseInt(visiCatId),
      EmployeeList:this.empId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,
      command :"Approve",
      Remark: ""
    }
    this.dataservice.createRecord(url,updatelinkExpiryData).subscribe(data =>{
     if(data >0)
     {
      // const btn = document.getElementById("myBtn")
      // this.myFunction(btn)
      this.clicked=false;
    
      this.toastr.success('Appointment approved successfully')
      this.router.navigate(['/auth/list/appointment-pending']);
      this.showVisiDeatails=false
      this.getConfirmation();

     }
     else{
      this.toastr.error('Link alredy approve')
     }
        console.log(data)
    })
  }
  getConfirmation(){
    let reqMail={
      AppTypeID:parseInt(this.appTypeID),
      AppID:parseInt(this.appID)
    }
    this.dataservice.createRecord('Email/SendVisitorEmailSMSConfirm',reqMail).subscribe(res=>{
      console.log(res)
      if(res>0){
        this.getPedingList();
        console.log('success')
      }
      else{
        console.log('not')

      }
    } ,(err) => {
     if (err.error.text == "OK") {
      console.log(err.error.text);
      }
      else{
        console.log(err.error.text);
        
      }
    })
  }
 
  getMail()
  {
    let level = 0;
    if( this.Level ==1){
       level = 2;
    }
    else{
      level = parseInt(this.Level)+1;
    }
    let data={
      AppID: parseInt(this.appID),
      VisiCatID: parseInt(this.VisiCatID),
      EmployeeList:this.nextId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,  
      command :"Approve"  
    }
    this.dataservice.createRecord('Email/SendApprovalEmailAllLevel',data).subscribe(res=>{
      if(res>0){
        this.sendHost();
      // this.update();
        console.log("success")
      }
      
    })
  }


  sendHostEmailNotification(){
   
    let  level = parseInt(this.Level);
  
    let url = 'Email/SendHostEmailNotification';
    let sendHostEmailData={
      AppID: parseInt(this.appID),
      EmployeeList:this.empId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,
      command :"Approve" ,
      Remark: ""
    }
    this.dataservice.createRecord(url,sendHostEmailData)
    .subscribe(data =>{
        if(data>0){
          // debugger;
          this.updateLinkExpiry();
        }
    })
  }
 
  sendHost(){
    let  level = parseInt(this.Level);
    
    let url = 'Email/SendHostEmailNotification';
    let sendHostEmailData={
      AppID: parseInt(this.appID),
      EmployeeList:this.empId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,
      command :"Approve" ,
      Remark: ""
    }
    this.dataservice.createRecord(url,sendHostEmailData)
    .subscribe(data =>{
        if(data>0){
          // debugger;
          this.update();

         
        }
    })
   }
  update(){
    let visiCatId=this.VisiCatID==undefined?0:this.VisiCatID
    let  level = parseInt(this.Level);
    let url = 'Email/UpdateLinkExpiry';
    let updatelinkExpiryData={
      AppID: parseInt(this.appID),
      VisiCatID: parseInt(visiCatId),
      EmployeeList:this.empId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,
      command :"Approve",
      Remark: ""
    }
    this.dataservice.createRecord(url,updatelinkExpiryData).subscribe(data =>{
     if(data >0)
     {
      this.getPedingList();

      this.toastr.success('Appointment approved successfully')
      console.log(data)
      // this.getConfirmation();
     }
       
    })
  }



  /////Reject flow////////
  reject(data)
  {
    debugger
    this.storeDATA
    this.appID= this.storeDATA.appID;
    this.VisiCatID= this.storeDATA.visi_cat_id;
    this.empId= this.storeDATA.approvelID;
    this.TotalLevels= this.storeDATA.totalLevels;
    this.Level= this.storeDATA.level;
    this.appTypeID= this.storeDATA.appTypeID;
    this.nextId= this.storeDATA.nextApprovalID;
    this.display = "block";
  }
  onCloseHandled() {
    this.display = "none";
    location.reload();
  }

  getLinkExpire(){
    let url = 'Appointment/GetLinkExpiryDeatil?AppID='+this.appID+'&EmpID='+this.empId;
    this.dataservice.createRecord(url,{}).subscribe(res=>{
      console.log(res);
      if(res==1){
        this.sendReject();
      }
      else if(res==-1){
        this.toastr.error('Appointment already rejected');
      }
    })
  }
  sendReject(){
    let  level = parseInt(this.Level);
    
    let url = 'Email/SendHostEmailNotification';
    let sendHostEmailData={
      AppID: parseInt(this.appID),
      EmployeeList:this.empId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,
      command :"Reject" ,
      Remark: this.remark
    }
    this.dataservice.createRecord(url,sendHostEmailData)
    .subscribe(data =>{
        if(data>0){
          // debugger;
          this.updateReject();
        }
    })
  }
  updateReject(){
    let visiCatId=this.VisiCatID==undefined?0:this.VisiCatID
    let  level = parseInt(this.Level);
    let url = 'Email/UpdateLinkExpiry';
    let updatelinkExpiryData={
      AppID: parseInt(this.appID),
      VisiCatID: parseInt(visiCatId),
      EmployeeList:this.empId.toString(),     
      TotalLevels :parseInt(this.TotalLevels),    
      Level: level,
      command :"Reject",
      Remark: this.remark
    }
    this.dataservice.createRecord(url,updatelinkExpiryData).subscribe(data =>{
     if(data >0)
     {
      
      this.toastr.success('Appointment rejected successfully');
      location.reload();
      console.log(data)
      // this.getConfirmation();
     }
       
    })
  }
  myFunction(btn) {
    btn.disabled = true;
    setTimeout(()=>{
      btn.disabled = false;
      console.log('Button Activated')}, 5000)
  }


  // parseDate(entryDate: string): Date {
  //   debugger
  //   const [day, month, yearTime] = entryDate.split('-');
  //   const [year, time] = yearTime.split(' ');
  //   return new Date(`${year}-${month}-${day}T${time}`);
  // }
  parseDate(entryDate: string): Date | null {
    try {
      const date = new Date(entryDate);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date format');
      }
      return date;
    } catch (error) {
      console.error('Error parsing date:', error);
      return null;
    }
  }
  
  
  
  
  // parseTimeRange(entryDate: string): string {
  //   debugger
  //   const timePart = entryDate.split(' ')[1]; // Extracts `11:52:19`
  //   const [hours, minutes] = timePart.split(':');
  //   const date = new Date();
  //   date.setHours(+hours, +minutes);
  
  //   const startTime = new Intl.DateTimeFormat('en-US', {
  //     hour: 'numeric',
  //     minute: 'numeric',
  //     hour12: true,
  //   }).format(date);
  
  //   // Example: Fixed end time for now
  //   // const endTime = '3:00 PM';
  //   // return `${startTime} to ${endTime}`;
  
  //   return `${startTime}`;
  // }

  parseTimeRange(entryDate: string): string | null {
    try {
      if (!entryDate) {
        throw new Error('entryDate is undefined or null');
      }
  
      // Parse the ISO date string
      const date = new Date(entryDate);
  
      // Check if the date is valid
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date format');
      }
  
      // Format the time part
      const formattedTime = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
      }).format(date);
  
      return formattedTime;
    } catch (error) {
      console.error('Error parsing time range:', error);
      return null; // Return null or a fallback value in case of error
    }
  }
  

  // parseTimeRange(entryDate: string): string | null {
  //   try {
  //     const timePart = entryDate.split(' ')[1]; // Extracts the time part
  //     if (!timePart) throw new Error('Invalid time format');
  
  //     const [hours, minutes] = timePart.split(':');
  //     const date = new Date();
  //     date.setHours(+hours, +minutes, 0);
  
  //     const formattedTime = new Intl.DateTimeFormat('en-US', {
  //       hour: 'numeric',
  //       minute: 'numeric',
  //       hour12: true,
  //     }).format(date);
  
  //     return formattedTime;
  //   } catch (error) {
  //     console.error('Error parsing time range:', error);
  //     return null;
  //   }
  // }
  
  
  
  downloadImage() {
    debugger;

    const link = document.createElement('a');

    // Extract MIME type from the base64 string
    const mimeType = this.visitorImage.split(';')[0].split(':')[1]; // e.g., "image/jpeg", "image/jfif", etc.

    // Map MIME types to file extensions
    const mimeToExtensionMap: { [key: string]: string } = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/jfif': 'jfif',  // Added jfif
      'image/pjpeg': 'pjpeg', // Added pjpeg
      'image/pjp': 'pjp',     // Added pjp
      'application/pdf': 'pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
      // Add more mappings as needed
    };

    // Get the file extension from the MIME type
    const fileExtension = mimeToExtensionMap[mimeType] || 'file'; // Default to 'file' if the MIME type is not recognized

    // Set the file name dynamically based on the extension
    link.href = this.visitorImage;
    const newTab = window.open(this.visitorImage, '_blank');
    link.download = `downloaded_file.${fileExtension}`; // e.g., 'downloaded_file.jpg', 'downloaded_file.pdf'

    // Append the link to the document body and trigger the download
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
  }


  // downloadImage1() {
  //   debugger;

  //   const link = document.createElement('a');

  //   // Extract MIME type from the base64 string
  //   const mimeType = this.visitorImage.split(';')[0].split(':')[1]; // e.g., "image/jpeg", "image/jfif", etc.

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
  //   link.href = this.visitorImage;
  //   const newTab = window.open(this.visitorImage, '_blank');
  //   link.download = `downloaded_file.${fileExtension}`; // e.g., 'downloaded_file.jpg', 'downloaded_file.pdf'

  //   // Append the link to the document body and trigger the download
  //   // document.body.appendChild(link);
  //   // link.click();
  //   // document.body.removeChild(link);
  // }


  downloadImage1(co_IDProofImage: string) {
    debugger;
  
    // Check if the image data is provided
    if (!co_IDProofImage) {
      console.error('No image data available for download.');
      return;
    }
  
    // Extract MIME type from the base64 string
    const mimeType = co_IDProofImage.split(';')[0].split(':')[1]; // e.g., "image/jpeg", "image/jfif", etc.
  
    // Map MIME types to file extensions
    const mimeToExtensionMap: { [key: string]: string } = {
      'image/jpeg': 'jpg',
      'image/png': 'png',
      'image/gif': 'gif',
      'image/jfif': 'jfif',  // Added jfif
      'image/pjpeg': 'pjpeg', // Added pjpeg
      'image/pjp': 'pjp',     // Added pjp
      'application/pdf': 'pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
      // Add more mappings as needed
    };
  
    // Get the file extension from the MIME type
    const fileExtension = mimeToExtensionMap[mimeType] || 'file'; // Default to 'file' if the MIME type is not recognized
  
    // Create a link element
    const link = document.createElement('a');
    // link.href = co_IDProofImage;
    // link.download = `downloaded_file.${fileExtension}`; // e.g., 'downloaded_file.jpg', 'downloaded_file.pdf'
  

    link.href = co_IDProofImage;
    const newTab = window.open(co_IDProofImage, '_blank');
    link.download = `downloaded_file.${fileExtension}`; // e.g., 'downloaded_file.jpg', 'downloaded_file.pdf'

    // Trigger the download
    // link.click();
  }
  


  
  

}

