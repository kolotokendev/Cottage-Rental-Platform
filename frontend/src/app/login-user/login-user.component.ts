import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User, Status, Visitor } from '../models/user';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../services/shared.service';
import { AuthService } from '../Guard/auth.service';


@Component({
  selector: 'app-login-user',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login-user.component.html',
  styleUrl: './login-user.component.css'
})
export class LoginUserComponent implements OnInit  {

  user : User = new User();

    constructor(private userService : UserService, private router: Router, private shared: SharedService, private authService: AuthService ) { }
  ngOnInit(): void {

      setTimeout(() => { this.shared.showOwnerMenu(false); });
      setTimeout(() => { this.shared.showTouristMenu(false); });
      setTimeout(() => { this.shared.showGuestMenu(false); });
      setTimeout(() => { this.shared.showAdminMenu(false); });
  }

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
          this.shared.messageBox("There is no user with these credentials! Try again.",false)
        }
        else if ((data.status == Status.ACTIVE) && (data.visitor==Visitor.OWNER)){
              currentUser.id=data.id;
              currentUser.username=data.username;
              currentUser.firstname=data.firstName;
              currentUser.lastname=data.lastName;
              currentUser.creditcard=data.creditCard;
              currentUser.visitor = data.visitor;
              currentUser.password = data.password;
              localStorage.removeItem('reservationData');
              localStorage.setItem('currentUser', JSON.stringify(currentUser));
              this.authService.setToken('authTokenOwner', 'abc123secure');
              this.router.navigate(["/owner/Profile"]);
              setTimeout(() => { this.shared.showOwnerMenu(true); });
        }
        else if ((data.status == Status.ACTIVE) && (data.visitor==Visitor.TOURIST)){
              currentUser.id=data.id;
              currentUser.username=data.username;
              currentUser.firstname=data.firstName;
              currentUser.lastname=data.lastName;
              currentUser.creditcard=data.creditCard;
              currentUser.visitor = data.visitor;
              currentUser.password = data.password;
              localStorage.removeItem('reservationData');
              localStorage.setItem('currentUser', JSON.stringify(currentUser));
              this.authService.setToken('authTokenTourist', 'abc123secure');
              this.router.navigate(["/tourist/Profile"]);
              setTimeout(() => { this.shared.showTouristMenu(true); });
        }
        else if ((data.status == Status.ACTIVE) && (data.visitor==Visitor.ADMINISTRATOR)){
              this.shared.messageBox("The user with these credentials has an administrative role!",false)
              this.router.navigate(["/login-admin"]);
        }
        else if ((data.status == Status.DEACTIVE)){
              this.shared.messageBox("The user is deactivated! To activate, contact the administrator.",false)
        }
        else{
              this.shared.messageBox("The user is not active! To activate, contact the administrator.",false)
        }
        })
  }


  guest(){
      this.router.navigate(["/guest"]);
  }

  //#endregion

  }
