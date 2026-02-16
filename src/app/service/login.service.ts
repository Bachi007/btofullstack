import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http:HttpClient) { }

  register(obj:any){
  return this.http.post('http://localhost:4300/users/registration',obj)
  }

  login(user:any){
    return this.http.post("http://localhost:4300/users/login",user);
  }

  isTokenValid(token:any){
      const decode=jwtDecode(token);
      var currentTime=Date.now()/1000;
      console.log(decode.exp);
      if(decode.exp){
          return decode.exp>currentTime;
      }
      else{
        return true;
      }
  }




}
