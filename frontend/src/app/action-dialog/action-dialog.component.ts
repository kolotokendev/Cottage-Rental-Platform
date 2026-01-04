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
import { ReservationStatus } from '../models/reservation';

@Component({
  selector: 'app-action-dialog',
  standalone: true,
  imports: [MatDialogModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule],
  templateUrl: './action-dialog.component.html',
  styleUrl: './action-dialog.component.css'
})
export class ActionDialogComponent {
note!: string;
id!:number

constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<ActionDialogComponent>) {
this.id = data;
}

accept(){
        const result= { id: this.id, action: ReservationStatus.ACCEPT, note : '' };
        this.dialogRef.close(result);
  }

reject(){
  if (this.note != null ){
        const result= { id: this.id, action: ReservationStatus.REJECT, note : this.note };
        this.dialogRef.close(result);
  }
  else{
    return;
  }
}

}

