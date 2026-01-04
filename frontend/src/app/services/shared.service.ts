import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
import { MessageDialogComponent } from '../message-dialog/message-dialog.component';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor(private dialog: MatDialog) { }


  private OwnerMenu = new BehaviorSubject<boolean>(false);
  showOwnerMenu$ = this.OwnerMenu.asObservable();
  showOwnerMenu(value: boolean) { this.OwnerMenu.next(value); }

  private TouristMenu = new BehaviorSubject<boolean>(false);
  showTouristMenu$ = this.TouristMenu.asObservable();
  showTouristMenu(value: boolean) { this.TouristMenu.next(value); }

  private AdminMenu = new BehaviorSubject<boolean>(false);
  showAdminMenu$ = this.AdminMenu.asObservable();
  showAdminMenu(value: boolean) { this.AdminMenu.next(value); }

  private GuestMenu = new BehaviorSubject<boolean>(false);
  showGuestMenu$ = this.GuestMenu.asObservable();
  showGuestMenu(value: boolean) { this.GuestMenu.next(value); }


  messageBox(message:string, option:boolean): Observable<any> {
    const dialogRef = this.dialog.open(MessageDialogComponent, {
      disableClose: true,
      width: '600px',
      height: '250px',
      data: {
        message: message,
        showYES: option ? true : false,
        showOK: option ? false : true,
        showNO: option ? true : false
      }
    });

   return dialogRef.afterClosed();
  }

}

