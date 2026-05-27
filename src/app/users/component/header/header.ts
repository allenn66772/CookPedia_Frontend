import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  isLoggedIn:boolean=false
  loginUsername:string=""

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem("existingUser")){
      this.isLoggedIn=true
      this.loginUsername=JSON.parse(sessionStorage.getItem("existingUser") || "")?.username
    }
  }
}
