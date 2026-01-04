import { Component, OnInit } from '@angular/core';
import { ChangePassword, Visitor } from '../models/user';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css'
})
export class ChangePasswordComponent implements OnInit {

  currentUsername: string ='';
  currentPassword: string ='';
  currentVisitor!: Visitor;


  cp:ChangePassword = new ChangePassword();

  constructor(private userService : UserService, private router: Router, private shared: SharedService) { }

  ngOnInit(): void {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
       const user = JSON.parse(userData);
       this.currentUsername=user.username;
       this.currentPassword=user.password;
       this.currentVisitor=user.visitor;
    }

    if (this.currentVisitor == Visitor.OWNER){
    setTimeout(() => { this.shared.showOwnerMenu(true); });
    setTimeout(() => { this.shared.showTouristMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    }
    else if (this.currentVisitor == Visitor.TOURIST){
    setTimeout(() => { this.shared.showTouristMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
  }
    else{
    setTimeout(() => { this.shared.showAdminMenu(true); });
    setTimeout(() => { this.shared.showTouristMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
  }
  }


changePassword(){
    this.cp.username = this.currentUsername;
    if (this.currentPassword != this.cp.oldpassword) {this.shared.messageBox("<br/>The old password is not correct!<br/>",false); return;}
    if (!this.PasswordValidate(this.cp.newpassword)) return;
    if (this.cp.oldpassword == this.cp.newpassword) {this.shared.messageBox("<br/>The old and new password must be different!<br/>",false); return;}
    if (this.cp.confirmPassword != this.cp.newpassword) {this.shared.messageBox("The new and confirmed password must be the same!",false); return;}

    this.userService.changePassword(this.cp).subscribe(data=>{
        if (data>0) {
          this.shared.messageBox("The password has been changed! Please log in again.",false)
           setTimeout(() => { this.shared.showOwnerMenu(false); });
           setTimeout(() => { this.shared.showTouristMenu(false); });
           setTimeout(() => { this.shared.showAdminMenu(false); });
           setTimeout(() => { this.shared.showGuestMenu(false); });
           if (this.currentVisitor == Visitor.ADMINISTRATOR) this.router.navigate(["/login-admin"]); else this.router.navigate(["/login-user"]);
        }
        else {
          this.shared.messageBox("Password update is failed!, Please check all input fields.",false);
        }

  })
}

  PasswordValidate(pass:string): boolean {
      if (!pass || (pass.length<6 || pass.length>10)) {
           this.shared.messageBox("New password must be between 6 and 10 characters long!",false);
           return false;
      }
      else if ((!/^((?=[A-Z])(?=(?:.*[a-z]){3,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,10})|((?=[a-z])(?=(?:.*[a-z]){3,})(?=(?:.*[A-Z]){1,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,10})$/.test(pass)) && pass.length > 0) {
           this.shared.messageBox("New password must meet complexity requirements!",false);
           return false;
      }
      return true;
  }

}
