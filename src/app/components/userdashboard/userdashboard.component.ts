import { Component } from '@angular/core';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-userdashboard',
  templateUrl: './userdashboard.component.html',
  styleUrl: './userdashboard.component.css'
})
export class UserdashboardComponent {

  constructor(private service:LoginService,private router:Router){}
  msg:any;
  ngOnInit(){
    if(localStorage.getItem('usession') && 
        this.service.isTokenValid(localStorage.getItem('usession')) )
    {
      this.msg="welcome to user dashboard"
    }
    else{
      this.router.navigateByUrl("/")
    }
    }


}
