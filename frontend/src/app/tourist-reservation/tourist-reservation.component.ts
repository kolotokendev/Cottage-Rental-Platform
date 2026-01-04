import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { Router, RouterModule } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ReservationService } from '../services/reservation.service';
import { TouristActiveReservation, TouristPassiveReservation } from '../models/reservation';
import { MatDialog } from '@angular/material/dialog';
import { ReservationDialogComponent } from '../reservation-dialog/reservation-dialog.component';
import { Comments } from '../models/comments';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-tourist-reservation',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule],
  templateUrl: './tourist-reservation.component.html',
  styleUrl: './tourist-reservation.component.css'
})
export class TouristReservationComponent implements OnInit {

  c:Comments = new Comments();

  constructor(private router: Router, private reservationService : ReservationService, private dialog: MatDialog, private shared:SharedService) { }

  ngOnInit(): void {

    setTimeout(() => { this.shared.showTouristMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });

      this.getTouristActiveReservation();
      this.getTouristPassiveReservation();
    }


  ngAfterViewInit() {
      const interval = setInterval(() => {
      if (this.sort1 && this.sort2 && this.dataSourceActive && this.dataSourcePassive) {
          this.dataSourceActive.sort = this.sort1;
          this.dataSourcePassive.sort = this.sort2;
          clearInterval(interval);
      }
    }, 100);
 }



//#region Angular Material Table  ActiveReservation

dataSourceActive!:MatTableDataSource<TouristActiveReservation>;
filterName!: string;
filterPlace!: string;
displayedColumnsActive: string[] = ['start', 'end', 'name', 'place', 'reject'];

@ViewChild('sort1', { static: false }) sort1!: MatSort;
      columnFiltersActive: { [key: string]: string } = {};
      applyColumnFilterActive(value: string, column: string) {
          this.columnFiltersActive[column] = value.trim().toLowerCase();
          this.dataSourceActive.filterPredicate = (data, filter) => {
          const filters = JSON.parse(filter);
          return Object.keys(filters).every(key => {
              const typedKey = key as keyof typeof data;
              return data[typedKey]?.toString().toLowerCase().includes(filters[key]);
          });
        };
      this.dataSourceActive.filter = JSON.stringify(this.columnFiltersActive);
    }

//#endregion

//#region Angular Material Table  PassiveReservation
dataSourcePassive!:MatTableDataSource<TouristPassiveReservation>;
filterCottageName!:string;
filterComment!:string;
displayedColumnsPasive: string[] = ['start', 'name', 'comment', 'rating', 'addComent'];
stars: number[] = [1, 2, 3, 4, 5];

@ViewChild('sort2', { static: false }) sort2!: MatSort;
     columnFiltersPassive: { [key: string]: string } = {};
     applyColumnFilterPassive(value: string, column: string) {
          this.columnFiltersPassive[column] = value.trim().toLowerCase();
          this.dataSourcePassive.filterPredicate = (data, filter) => {
          const filters = JSON.parse(filter);
          return Object.keys(filters).every(key => {
              const typedKey = key as keyof typeof data;
              return data[typedKey]?.toString().toLowerCase().includes(filters[key]);
          });
        };
      this.dataSourcePassive.filter = JSON.stringify(this.columnFiltersPassive);
    }

    getStars(rating: number): number[] {
    return Array(Math.floor(rating)).fill(0);
    }

    getEmptyStars(rating: number): number[] {
    return Array(5 - Math.floor(rating)).fill(0);
    }

    getRowClass(row: any): string {
      if (row.status == 'REQUEST') return 'row-yellow';
      if (row.status == 'ACCEPT') return 'row-green';
      if (row.status == 'REJECT') return 'row-red';
      return '';
    }


//#endregion

//#region Methodes

getTouristActiveReservation(){
        this.reservationService.getTouristActiveReservation(JSON.parse(localStorage.getItem('currentUser')!).id).subscribe(data=>{
          try{
              if (data) {
                     const updatedData = data.map(item => ({
                        ...item,
                        start: new Date(item.start.endsWith('Z') ? item.start : item.start + 'Z').toISOString(),
                        end: new Date(item.end.endsWith('Z') ? item.end : item.end + 'Z').toISOString()
                    }));
               this.dataSourceActive = new MatTableDataSource<TouristActiveReservation>(updatedData);
              }
          }
          catch (error) {
                  this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false)
        }
      })
    }

    getTouristPassiveReservation(){
        this.reservationService.getTouristPassiveReservation(JSON.parse(localStorage.getItem('currentUser')!).id).subscribe(data=>{
          try{
              if (data) {
                     const updatedData = data.map(item => ({
                        ...item,
                        start: new Date(item.start.endsWith('Z') ? item.start : item.start + 'Z').toISOString(),
                    }));

               this.dataSourcePassive = new MatTableDataSource<TouristPassiveReservation>(updatedData);

              }

          }
          catch (error) {
            this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false)
        }
      })
    }

reject(r:TouristActiveReservation){
 let m =  r.status == 'REJECT' ?  "Reject reason : " + r.note + "<br/>Do you want to delete the selected reservation?" : "<br/>Do you want to delete the selected reservation?<br/>";
  this.shared.messageBox(m, true).subscribe(result => {
    if (result?.action === 'YES') {

      this.reservationService.reject(r.id).subscribe(data=>{
          try{
            this.getTouristActiveReservation();
          }
          catch (error) {
            this.shared.messageBox("<br/>Action is canceled! Check the connection to the database.<br/>",false);
        }
      })

    }
  });

}

addComent(r:TouristPassiveReservation){
const dialogRef  = this.dialog.open(ReservationDialogComponent, {
disableClose: false,
width: '400px',
height: '400px',
data: r.id
 });


  dialogRef.afterClosed().subscribe(result => {
  if (result) {
    this.c.reservationid = result.id;
    this.c.comment = result.comment;
    this.c.rating = result.rating;
    this.reservationService.addComment(this.c).subscribe(data=>{
          try{
            this.getTouristPassiveReservation();
          }
          catch (error) {
            this.shared.messageBox("Reading data is not possible! Check the connection to the database.", false);
        }
      })
  }
});
}

//#endregion

}
