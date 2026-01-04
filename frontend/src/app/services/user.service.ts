import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ChangePassword, Status, User, UserManage } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }
  //ili private http = inject(HttpClient);
  private backPath = "http://localhost:8080/users"
  //private backPath = "https://109.72.98.150:8443/users"


  addUser(u:User){
      return this.http.post<number>(`${this.backPath}/addUser`, u)
  }

  updateUser(u:User){
      return this.http.post<number>(`${this.backPath}/updateUser`, u)
  }

  updateUserStatus(u:User){
      return this.http.post<number>(`${this.backPath}/updateUserStatus`, u)
  }

  getProfile(u:User){
      return this.http.post<User>(`${this.backPath}/getAProfile`, u)
  }

  getLogUser(u:User){
      return this.http.post<User>(`${this.backPath}/getLogUser`, u)
  }

   changePassword(u:ChangePassword){
      return this.http.post<number>(`${this.backPath}/changePassword`, u)
  }

   getAllUsers(){
      return this.http.get<UserManage[]>(`${this.backPath}/getAllUsers`)
  }

}
