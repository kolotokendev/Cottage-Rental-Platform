import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { Comments } from '../models/comments';

@Component({
  selector: 'app-reservation-dialog',
  standalone: true,
  imports: [MatDialogModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule],
  templateUrl: './reservation-dialog.component.html',
  styleUrl: './reservation-dialog.component.css'
})


export class ReservationDialogComponent {
id!: number;
c:Comments = new Comments()
 r:number=0;

constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ReservationDialogComponent>) {
  this.c.reservationid = this.data;
}

setRating(element: any, rating: number): void {
  this.c.rating = rating;
}

addCmment(){
  if (this.c.rating > 0 && this.c.comment != null ){
         const result= { id: this.c.reservationid, comment: this.c.comment, rating: this.c.rating };
        this.dialogRef.close(result);
  }
}

}

