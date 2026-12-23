import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { DataService } from 'src/app/services/data.service';

import { Router } from '@angular/router';
@Component({
  selector: 'app-visitor-list',
  templateUrl: './visitor-list.component.html',
  styleUrls: ['./visitor-list.component.css']
})
export class VisitorListComponent implements OnInit {
  totalRecords: Number;
  page:Number=1;
  getMeetingData=[]
  searchTerm:any;

  constructor(

  private dataservice:DataService,
  public toastr: ToastrService,
  private router:Router
  ) { 
  
  }
  
  ngOnInit(): void {
    this.getInternalMeetingData();
  }

  pageChanged(event) {
    this.page = event;
  }
  getInternalMeetingData(){
    this.dataservice.getRecordsNoFilter('Appointment/GetMettingDeatils').subscribe(res=>{
     
      let arr=res;
      console.log("meetingData",arr)
    
      let result =arr.reduce((r, {id,mettingTitle,datefrom,fromtime,totime,conName,empDept,deptName,empName,deptID,empsrno}) => {
        r[id] = r[id] || {id, mettingTitle,datefrom,fromtime,totime,conName,empDept: [],deptName:[],empName:[],deptID:[],empsrno:[]}
        r[id].empDept.push(empDept)
        r[id].deptName.push(deptName)
        r[id].empName.push(empName)
        r[id].deptID.push(deptID)
        r[id].empsrno.push(empsrno)
        return r
      }, {})
      // console.log(Object.values(result))
      // console.log("********",result);
   
      this.getMeetingData=Object.values(result);
  
      //  console.log( arr)
  
  
    
      
      console.log("********",this.getMeetingData);
    })
  }
  add(){
    // alert();
    this.router.navigate(['auth/list/appoinment'])
  }
  edit(empid){
    this.router.navigate(['auth/list/appoinment', {id:empid}])
  }
 
}
