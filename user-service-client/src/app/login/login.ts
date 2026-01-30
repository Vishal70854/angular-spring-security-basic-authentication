import { Component, OnInit } from '@angular/core';
import { Restapi } from '../restapi';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit{
  
  username: string | any;
  password: string | any;
  message: any;
  constructor(private service: Restapi, 
    private router: Router) {}  // this we have used to route to other component from one component
  
  ngOnInit(): void {
  }

  doLogin() {
    let resp = this.service.login(this.username, this.password);
    resp.subscribe(data => {
    this.router.navigate(["/home"]) // after loggin in route to home component
    })
  }
}
