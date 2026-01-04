import { Component } from '@angular/core';
import { Status, User, Visitor } from '../models/user';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import { SharedService } from '../services/shared.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../Guard/auth.service';

@Component({
  selector: 'app-login-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-admin.component.html',
  styleUrl: './login-admin.component.css'
})
export class LoginAdminComponent {

   user : User = new User();

      constructor(private userService : UserService, private router: Router, private shared: SharedService, private authService: AuthService ) { }

//#region  Methodes

 getProfile(u:User){
     type CurrentUser = {
          id?: number;
          username?: string;
          firstname?: string;
          lastname?: string;
          creditcard?: string;
          visitor?: Visitor;
          password?: string;
     };

  const currentUser: CurrentUser = {}

      this.userService.getProfile(u).subscribe(data=>{
          if (!data) {
             this.shared.messageBox("<br/>There is no user with these credentials! Try again.<br/>",false)
          }
          else if ((data.status == Status.ACTIVE) && (data.visitor==Visitor.ADMINISTRATOR)){
                  currentUser.id=data.id;
                  currentUser.username=data.username;
                  currentUser.firstname=data.firstName;
                  currentUser.lastname=data.lastName;
                  currentUser.creditcard=data.creditCard;
                  currentUser.visitor = data.visitor;
                  currentUser.password = data.password;
                  localStorage.setItem('currentUser', JSON.stringify(currentUser));
                  this.authService.setToken('authTokenAdmin', 'abc123secure');
                  this.router.navigate(["admin/Profile"]);
                  setTimeout(() => { this.shared.showAdminMenu(true); });
                  setTimeout(() => { this.shared.showOwnerMenu(false); });
                  setTimeout(() => { this.shared.showTouristMenu(false); });
                  setTimeout(() => { this.shared.showGuestMenu(false); });
          }
          else{
                 this.shared.messageBox("The user is not active! To activate, contact the administrator.",false)
          }
          })
  }

  //#endregion

}
