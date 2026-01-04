import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Status, User } from '../models/user';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../services/shared.service';

enum Sex {
    MALE,
    FEMALE
}
enum Visitor {
    TOURIST,
    OWNER,
    ADMINISTRATOR
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{


    imageBase64!: string;
    pictureVisible:boolean=false;
    defaultPicture!:string ;

    user: User = new User();
    currentUsername!: string;
    currentPassword!: string;
    currentVisitor!: string;

    constructor(private router: Router, private userService: UserService, private shared: SharedService ) { }

  ngOnInit(): void {

    const currentUser = localStorage.getItem('currentUser');

    if (currentUser) {
       this.currentUsername=JSON.parse(currentUser).username;
       this.currentPassword=JSON.parse(currentUser).password;
       this.currentVisitor=JSON.parse(currentUser).visitor;
    }


    if (this.currentVisitor == 'OWNER'){
    setTimeout(() => { this.shared.showOwnerMenu(true); });
    setTimeout(() => { this.shared.showTouristMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
}
  else{
    setTimeout(() => { this.shared.showTouristMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
}
    this.getLogUser()

  }

//#region FileUpload

@ViewChild('fileInput') fileInput!: ElementRef;

arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

onFileSelected(event: Event):void {
   const input = event.target as HTMLInputElement;
     if (input.files && input.files.length > 0) {
        const file = input.files[0];
        const reader = new FileReader();
        reader.onload = () => {
            const arrayBuffer = reader.result as ArrayBuffer;
            const base64 = this.arrayBufferToBase64(arrayBuffer);
            this.imageBase64 = 'data:image/jpeg;base64,' + base64;
            this.user.picture=this.imageBase64;

            const img = new Image();
            img.onload = () => {
                if (img.width > 300 || img.height > 300) {
                      this.user.picture='';
                      this.imageBase64='';
                      this.pictureVisible=false;
                      this.fileInput.nativeElement.value = ''
                      this.shared.messageBox("<br/>The image must have a resolution less than 300x300 pixels!<br/>",false)
                }
                else if (img.width < 100 || img.height < 100) {
                      this.user.picture='';
                      this.imageBase64='';
                      this.pictureVisible=false;
                      this.fileInput.nativeElement.value = ''
                      this.shared.messageBox("<br/>The image must have a resolution greater than 100x100 pixels!<br/>",false)
                }
                else{
                      this.pictureVisible=true;
                }
            }
            img.src = this.imageBase64;
        }
        reader.readAsArrayBuffer(file);
    }
  }

  //#endregion

//#region Methodes

getLogUser(){
   this.user.username= this.currentUsername;
   this.userService.getLogUser(this.user).subscribe(data=>{
      try{
          this.user.username = data.username;
          this.user.password = data.password;
          this.user.firstName = data.firstName;
          this.user.lastName = data.lastName;
          this.user.sex = data.sex;
          this.user.address = data.address;
          this.user.phone = data.phone;
          this.user.email = data.email;
          this.user.creditCard = data.creditCard;
          this.user.visitor = data.visitor;
          this.user.picture = data.picture;
          this.imageBase64 = data.picture;
          this.pictureVisible=true;

          this.CreditCardValidate('blur');

          fetch('default.png')
            .then(res => res.arrayBuffer())
            .then(buffer => {
             const  byteArray = new Uint8Array(buffer);
            const base64 = btoa(String.fromCharCode(...new Uint8Array(byteArray)));
            this.defaultPicture = 'data:image/jpeg;base64,' + base64;
           });
    }
    catch (error) {
        console.log(error);
    }
    })
}

updateUser(u:User){
    if (!this.isInputValid()) {
        this.shared.messageBox("<br/>Wrong input! Please check all input fields.<br/>",false)
        return;
    }
    if(u.picture.length==0) u.picture =  this.defaultPicture;
    this.userService.updateUser(u).subscribe(data=>{
    if(data>0){
         //Ovo prvo ide na praznu rutu (bez menjanja URL-a), pa se vraća na trenutnu — što forsira ponovno učitavanje.
         this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
         if (this.currentVisitor == 'OWNER') this.router.navigate(["/owner/Profile"]); else this.router.navigate(["/tourist/Profile"]);
        });
    }
    else{
        this.shared.messageBox("<br/>Profile update is failed!, Please check all input fields.<br/>",false);
    }
    })
  }

  //#endregion

//#region  Validation

  usernameWrong:boolean=false;
  usernameWrongMessage:string=""
  isUsernameValidate:boolean=true;

  UsernameValidate(Event:string): void {
      if ((this.user.username.length<3) && (Event=='blur') && (this.user.username.length>0) ) {
          this.usernameWrong=true;
          this.usernameWrongMessage='Uaername must be 3 characters or more';
          this.isUsernameValidate=false;
      }
      else {
          this.usernameWrong=false;
          this.usernameWrongMessage='';
          this.isUsernameValidate=true;
      }
  }


  passwordWrong:boolean=false;
  passwordWrongMessage:string=""
  isPasswordValidate:boolean=true;

  PasswordValidate(Event:string): void {
      if ((this.user.password.length<6 || this.user.password.length>10) && (Event=='blur')) {
          this.passwordWrong=true;
          this.passwordWrongMessage='The password must be between 6 and 10 characters long.';
          this.isPasswordValidate=false;
      }
      else if ((!/^((?=[A-Z])(?=(?:.*[a-z]){3,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,10})|((?=[a-z])(?=(?:.*[a-z]){3,})(?=(?:.*[A-Z]){1,})(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,10})$/.test(this.user.password)) && (Event=='blur') && (this.user.password.length>0) ) {
          this.passwordWrong=true;
          this.passwordWrongMessage='Password must meet complexity requirements';
          this.isPasswordValidate=false;
      }
      else {
          this.passwordWrong=false;
          this.passwordWrongMessage='';
          this.isPasswordValidate=true;
      }
  }


  firstNameWrong:boolean=false;
  firstNameWrongMessage:string=""
  isFirstNameValidate:boolean=true;

  FirstNameValidate(Event:string): void {
      if ((!/^[a-zA-ZšđčćžŠĐČĆŽ\s]+$/.test(this.user.firstName)) && (Event=='blur') && (this.user.firstName.length>0) ) {
          this.firstNameWrong=true;
          this.firstNameWrongMessage='First name must contain only letters';
          this.isFirstNameValidate=false;
      }
      else if ((this.user.firstName.length<2) && (Event=='blur') && (this.user.firstName.length>0) ) {
          this.firstNameWrong=true;
          this.firstNameWrongMessage='First name must be 2 characters or more';
          this.isFirstNameValidate=false;
      }
      else {
          this.firstNameWrong=false;
          this.firstNameWrongMessage='';
          this.isFirstNameValidate=true;
      }
  }


  lastNameWrong:boolean=false;
  lastNameWrongMessage:string=""
  isLasttNameValidate:boolean=true;

  LastNameValidate(Event:string): void {
      if ((!/^[a-zA-ZšđčćžŠĐČĆŽ\s]+$/.test(this.user.lastName)) && (Event=='blur') && (this.user.lastName.length>0) ) {
          this.lastNameWrong=true;
          this.lastNameWrongMessage='Last name must contain only letters';
          this.isLasttNameValidate=false;
      }
      else if ((this.user.lastName.length<2) && (Event=='blur') && (this.user.lastName.length>0) ) {
          this.lastNameWrong=true;
          this.lastNameWrongMessage='Last name must be 2 characters or more';
          this.isLasttNameValidate=false;
      }
      else {
          this.lastNameWrong=false;
          this.lastNameWrongMessage='';
          this.isLasttNameValidate=true;
      }
  }


  addressWrong:boolean=false;
  addressWrongMessage:string=""
  isAddressValidate:boolean=true;

  AddressValidate(Event:string): void {
      if ((this.user.address.length<5) && (Event=='blur') && (this.user.address.length>0) ) {
          this.addressWrong=true;
          this.addressWrongMessage='Address must be 5 characters or moree';
          this.isAddressValidate=false;
      }
      else {
          this.addressWrong=false;
          this.addressWrongMessage='';
          this.isAddressValidate=true;
      }
  }


  phoneWrong:boolean=false;
  phoneWrongMessage:string=""
  isPhoneValidate:boolean=true;

  PhoneValidate(Event:string): void {
      if ((!/^\+?\d{1,4}?[-.\s]?(\(?\d{2,3}\)?)[-.\s]?\d{3}[-.\s]?\d{3,4}$/.test(this.user.phone)) && (Event=='blur') && (this.user.phone.length>0)) {
          this.phoneWrong=true;
          this.phoneWrongMessage='Phone format is not valid';
          this.isPhoneValidate=false;
      }
      else {
          this.phoneWrong=false;
          this.phoneWrongMessage='';
          this.isPhoneValidate=true;
      }
  }


  emailWrong:boolean=false;
  emailWrongMessage:string=""
  isEmailValidate:boolean=true;

  EmailValidate(Event:string): void {
      if ((!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.user.email)) && (Event=='blur') && (this.user.email.length>0)) {
          this.emailWrong=true;
          this.emailWrongMessage='Insert valid email';
          this.isEmailValidate=false;
      }
      else {
          this.emailWrong=false;
          this.emailWrongMessage='';
          this.isEmailValidate=true;
          this.isEmailValidate=true;
      }
  }


  creditCardWrong:boolean=false;
  creditCardWrongMessage:string=""
  isCreditCArdValidate:boolean=true;
  showVisa:boolean=false;
  showMasterCard:boolean=false;
  showDiners:boolean=false;

   CreditCardValidate(Event:string): void {
      if ((/^((300|301|302|303)[0-9]{12})|((36|38)[0-9]{13})/.test(this.user.creditCard)) && (this.user.creditCard.length==15)  && (Event=='blur') && (this.user.creditCard.length>0) ) {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.isCreditCArdValidate=true;
          this.showVisa=true;
      }
      else if ((/^(51|52|53|54|55)[0-9]{14}/.test(this.user.creditCard)) && (this.user.creditCard.length==16)  && (Event=='blur') && (this.user.creditCard.length>0) ) {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.isCreditCArdValidate=true;
          this.showMasterCard=true;
      }
      else if ((/^(4539|4556|4916|4532|4929|4485|4716)[0-9]{12}/.test(this.user.creditCard)) && (this.user.creditCard.length==16)  && (Event=='blur') && (this.user.creditCard.length>0) ) {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.isCreditCArdValidate=true;
          this.showDiners=true;
      }
      else if ((Event=='blur') && (this.user.creditCard.length>0) ) {
          this.creditCardWrong=true;
          this.creditCardWrongMessage='Invalid credit card number';
          this.isCreditCArdValidate=false;
          this.showVisa=false;
          this.showMasterCard=false;
          this.showDiners=false;
      }
      else {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.showVisa=false;
          this.showMasterCard=false;
          this.showDiners=false;
          this.isCreditCArdValidate=false;
      }
  }


  isSexSelected(): boolean {
      return !!this.user.sex;
  }


  isVisitorSelected(): boolean {
      return !!this.user.visitor;
  }


  isInputValid():boolean {
    return this.isUsernameValidate && this.isPasswordValidate && this.isFirstNameValidate &&
    this.isLasttNameValidate &&     this.isAddressValidate && this.isPhoneValidate &&
    this.isEmailValidate && this.isCreditCArdValidate && this.isSexSelected() &&  this.isVisitorSelected()
  }

  //#endregion
}


