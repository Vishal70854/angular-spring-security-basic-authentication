import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Restapi {

  constructor(private http: HttpClient) {}
  
  //login
  public login(username:string, password:string){
    // since we have enabled spring security in our spring boot app so we need to set authorization header
    // inorder to send request to our backend
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + btoa(username + ':' + password)
    });
    return this.http.get("http://localhost:8080/", {headers, responseType: 'text' as 'json'});
  }

  // get all users
  public getUsers(){
    let username = "vishal";
    let password = "jt143";
    // since we have enabled spring security in our spring boot app so we need to set authorization header
    // inorder to send request to our backend
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + btoa(username + ':' + password)
    });
    return this.http.get("http://localhost:8080/getUsers", {headers});
  }
}
