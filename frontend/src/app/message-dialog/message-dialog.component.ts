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
  selector: 'app-message-dialog',
  standalone: true,
  imports: [MatDialogModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule],
  templateUrl: './message-dialog.component.html',
  styleUrl: './message-dialog.component.css'
})
export class MessageDialogComponent {

message!: string;
isYES!:boolean;
isOK!:boolean;
isNO!:boolean;
action!:string;


constructor(@Inject(MAT_DIALOG_DATA) public data: any, public dialogRef: MatDialogRef<MessageDialogComponent>) {
  this.message = this.data.message;
  this.isYES = this.data.showYES;
  this.isOK = this.data.showOK;
  this.isNO = this.data.showNO;
}

actionYES(){
  const result= { action: "YES" };
  this.dialogRef.close(result);
}

actionOK(){
const result= { action: "OK" };
  this.dialogRef.close(result);
}

actionNO(){
const result= { action: "NO" };
  this.dialogRef.close(result);
}

}


