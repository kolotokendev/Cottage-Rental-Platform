import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { Reservation } from '../models/reservation';
import { Router } from '@angular/router';
import { ReservationService } from '../services/reservation.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { FormsModule } from '@angular/forms';
import { OwlDateTimeModule, OwlNativeDateTimeModule } from '@danielmoncada/angular-datetime-picker';
import { CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { SharedService } from '../services/shared.service';
import { AuthService } from '../Guard/auth.service';

@Component({
  selector: 'app-reservation-part-four',
  standalone: true,
  imports: [MatFormFieldModule,
            MatInputModule,
            MatDatepickerModule,
            FormsModule,
            OwlDateTimeModule,
            OwlNativeDateTimeModule,
            CommonModule
            ],
  templateUrl: './reservation-part-four.component.html',
  styleUrl: './reservation-part-four.component.css',

})

export class ReservationPartFourComponent implements OnInit{

reservationDataTimeStart!: Date
reservationDataTimeEnd!: Date;
newReservation:Reservation = new Reservation;
currentId!:number;
currentFirstName!:string;
currentLastName!:string;
currentCreditCard!:string;
cottageName!:string;
cottagePlace!:string;
priceOnSeason!:number;
priceOffSeason!:number;
totalPerson!:number;
totalChild!:number;
additionalRequest!:string
invoice!:number;

constructor(private router: Router, private reservationService : ReservationService, private userService: UserService, private shared:SharedService, private authService: AuthService) {}

  ngOnInit(): void {
    setTimeout(() => { this.shared.showTouristMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
      const currentUser = localStorage.getItem('currentUser');
      if (currentUser)  {
        this.currentId = JSON.parse(currentUser).id;
        this.currentFirstName = JSON.parse(currentUser).firstname;
        this.currentLastName = JSON.parse(currentUser).lastname;
        this.currentCreditCard = JSON.parse(currentUser).creditcard;
        this.CreditCardValidate('blur');
      }
      const storageData = localStorage.getItem('reservationData');
      if (storageData) {
            const reservationData = JSON.parse(storageData);
            this.newReservation.touristId = reservationData.reservation.touristid;
            this.newReservation.cottageId = reservationData.cottage.id;
            this.newReservation.start = reservationData.reservation.start;
            this.newReservation.end = reservationData.reservation.end;
            this.newReservation.person = reservationData.reservation.person;
            this.newReservation.child = reservationData.reservation.child;
            this.newReservation.status = reservationData.reservation.status;
            this.newReservation.note= reservationData.reservation.note;

            this.reservationDataTimeStart= new Date(reservationData.reservation.start + 'Z');
            this.reservationDataTimeEnd=new Date(reservationData.reservation.end + 'Z');
            this.cottageName=reservationData.cottage.name;
            this.cottagePlace=reservationData.cottage.place;
            this.priceOnSeason=reservationData.cottage.priceOnSeason;
            this.priceOffSeason=reservationData.cottage.priceOffSeason;
            this.totalPerson=reservationData.reservation.person;
            this.totalChild=reservationData.reservation.child;
            this.invoiceCompute();
      }
  }

//#region Validation

  creditCardWrong:boolean=false;
  creditCardWrongMessage:string=""
  isCreditCArdValidate:boolean=true;
  showVisa:boolean=false;
  showMasterCard:boolean=false;
  showDiners:boolean=false;

  CreditCardValidate(Event:string): void {
      if ((/^((300|301|302|303)[0-9]{12})|((36|38)[0-9]{13})/.test(this.currentCreditCard)) && (this.currentCreditCard.length==15)  && (Event=='blur') && (this.currentCreditCard.length>0) ) {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.isCreditCArdValidate=true;
          this.showVisa=true;
      }
      else if ((/^(51|52|53|54|55)[0-9]{14}/.test(this.currentCreditCard)) && (this.currentCreditCard.length==16)  && (Event=='blur') && (this.currentCreditCard.length>0) ) {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.isCreditCArdValidate=true;
          this.showMasterCard=true;
      }
      else if ((/^(4539|4556|4916|4532|4929|4485|4716)[0-9]{12}/.test(this.currentCreditCard)) && (this.currentCreditCard.length==16)  && (Event=='blur') && (this.currentCreditCard.length>0) ) {
          this.creditCardWrong=false;
          this.creditCardWrongMessage='';
          this.isCreditCArdValidate=true;
          this.showDiners=true;
      }
      else if ((Event=='blur')) {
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

//#endregion

//#region Methodes

addReservation(){
    if(this.isCreditCArdValidate){
     this.newReservation.additionalRequest = this.additionalRequest;
     this.newReservation.invoice = this.invoice;
     this.newReservation.creditCard = this.currentCreditCard;

     this.reservationService.addReservation(this.newReservation).subscribe(data=>{
      if(data>0){
        this.authService.clearToken('authTokenRP3');
        localStorage.removeItem('reservationData');
         this.router.navigate(["/tourist/Cottages"]);
      }
      else{
         this.shared.messageBox("The reservation has not been confirmed! Check the connection to the database.", false)
      }
    })
  }
    else{
         this.shared.messageBox("The input data has not been entered correctly! Please check the input.", false)
    }

  }


invoiceCompute(){
    const start = new Date(this.newReservation.start);
    const end = new Date(this.newReservation.end);
    const days = this.numberDays(start, end);
    this.invoice = Math.round(Number(days.summerDays) * Number(this.priceOnSeason) * (Number(this.totalPerson) + 0.7*Number(this.totalChild)) + Number(days.otherDays) * Number(this.priceOffSeason) * (Number(this.totalPerson) + 0.7*Number(this.totalChild)));
  }


numberDays(start: Date, end: Date) {
  const summer = [4, 5, 6, 7];
  let summerDays = 0;
  let otherDays = 0;

  const current = start;
  while (current <= end ) {
    const month = current.getMonth();
    if (summer.includes(month)) {
      summerDays++;
    } else {
      otherDays++;
    }
    current.setDate(current.getDate() + 1);
  }

  return { summerDays, otherDays };
}

//#endregion


}
