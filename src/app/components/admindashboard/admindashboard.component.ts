import { Component } from '@angular/core';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admindashboard',
  templateUrl: './admindashboard.component.html',
  styleUrl: './admindashboard.component.css'
})
export class AdmindashboardComponent {

constructor(private service:LoginService,private router:Router){}
  msg:any;
  ngOnInit(){
    if(localStorage.getItem('asession') && 
        this.service.isTokenValid(localStorage.getItem('asession')) )
    {
      this.msg="welcome to Admin dashboard"
    }
    else{
      this.router.navigateByUrl("/")
    }
    }

}
