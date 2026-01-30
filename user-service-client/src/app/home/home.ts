import { Component } from '@angular/core';
import { Restapi } from '../restapi';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
  users: any; // list of users

  constructor(private service: Restapi) {}


  // get all users
  getUsers(){
    let resp = this.service.getUsers();
    resp.subscribe(data => {
      this.users = data;
    })
  }
}


