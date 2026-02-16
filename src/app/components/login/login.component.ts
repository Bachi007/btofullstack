import { Component } from '@angular/core';
import { LoginService } from '../../service/login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  userName:any;password:any;email:any;phone:any;result:any;
  constructor(private service:LoginService,private router:Router){}
  onLogin(){

    this.service.login({"username":this.userName,"password":this.password})
    .subscribe((res)=>{
      this.result=res;
        if(this.result.token){
            if(this.result.role=="user"){
                this.router.navigateByUrl("/user")
                localStorage.setItem("usession",this.result.token);
                localStorage.setItem("uid",this.result.userId);

            }
            else{
              this.router.navigateByUrl("/admin")
                localStorage.setItem("asession",this.result.token);
                localStorage.setItem("aid",this.result.userId);
            }
        }
        else{
          alert(this.result.status);
        }
    })



  }
  user:any;
  registerNow(){
    this.user={
      "username":this.userName,
      "password":this.password,
      "email":this.email,
      "phone":this.phone,
      "role":"user"}
   this.service.register(this.user).subscribe((res)=>{
                              this.result=res;
                              alert(this.result.status);
                            })

  }

}
