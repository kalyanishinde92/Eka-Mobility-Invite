import { Injectable, EventEmitter } from '@angular/core';
import { HttpClient, HttpRequest, HttpEventType, HttpEvent, HttpHeaders } from "@angular/common/http";
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from "../../environments/environment";
import { map } from 'rxjs/operators';
@Injectable({
  providedIn: 'root'
})
export class DataService {
  // apiUrl='http:192.168.10.115:8085/api/Appointment/GetAppointmentDeatilsByDate';
 
  //Online Api
  header;
  baseUrl=environment.HostUrl;
  constructor(private httpService:HttpClient) {
    this.header = new HttpHeaders().set(
      "Authorization",
       sessionStorage.getItem("token")
    );
  }


// getAll(url:string) {

//     return this.httpService.get<any[]>(`${this.baseUrl + url}`);
// }

// getById(id: number) {
//     return this.httpService.get<any>(`${environment.HostUrl}/users/${id}`);
// }

// getHost(deptIDValue: string, branchid: string): Observable<any> {
//   const url = `Appointment/GetHostList?deptID=${deptIDValue}&branchid=${branchid}`;
//   return this.getRecordsNoFilter(url); // Ensure this returns an Observable
// }

getHost(deptIDValue: string, branchid: string, empid?: string): Observable<any> {
  let url = `Appointment/GetHostList?dept=${deptIDValue}&branchid=${branchid}`;
  
  // Append Empid if it's provided
  if (empid) {
    url += `&Empid=${empid}`;
  }

  return this.getRecordsNoFilter(url); // Ensure this returns an Observable
}



  getRecordsNoFilter(url: string): Observable<any>
  {
   
    return this.httpService.get(`${this.baseUrl + url}`);
    //return this.httpService.get(`${'https://localhost:44365/api/' + url}`);
  }

  getRecordsNoFilter3(url: string,data:any): Observable<any>
  {
   
    return this.httpService.post(this.baseUrl + url,data);
    //return this.httpService.get(`${'https://localhost:44365/api/' + url}`);
  }

  // getRecordsNoFilter1(url: string,url1): Observable<any>
  // {
   
  //   return this.httpService.get(`${this.baseUrl + url}`);
  //   //return this.httpService.get(`${'https://localhost:44365/api/' + url}`);
  // }



  // getUserCount(url: string):Observable<any>
  // {
  //   return this.httpService.get<any>(this.baseUrl+url);
  // }
  createRecord(url:string,data:any):Observable<any>
  {
    return this.httpService.post<any>(this.baseUrl+url,data);
  }

  createRecord1(url:string,data:any):Observable<any>
  {
    return this.httpService.post<any>(this.baseUrl+url,data);
  }


  postRecord(url:string,data:any) {
    return this.httpService.post<any>(this.baseUrl+url, data)

  }
  deleteRecord(url:string,data:any):Observable<any>
  {
  return this.httpService.post<any>(this.baseUrl+url, data)
  }
  load(){
    setTimeout(this.getLoad, 300);
  }
  getLoad(){
    location.reload();
    // console.log("fds")
  }

  Knockdata(url:string,data:any):Observable<any>{
    return this.httpService.post<any>(this.baseUrl+url,data)
  }

}
