import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CottageService } from '../services/cottage.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Cottage } from '../models/cottage';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../services/shared.service';
import { AuthService } from '../Guard/auth.service';

@Component({
  selector: 'app-reservation-part-one',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule, MatSort],
  templateUrl: './reservation-part-one.component.html',
  styleUrl: './reservation-part-one.component.css'
})
export class ReservationPartOneComponent implements OnInit {

  constructor(private router: Router, private cottageService : CottageService, private shared: SharedService, private authService: AuthService) { }

   ngOnInit(): void {
      setTimeout(() => { this.shared.showTouristMenu(true); });
      setTimeout(() => { this.shared.showOwnerMenu(false); });
      setTimeout(() => { this.shared.showAdminMenu(false); });
      setTimeout(() => { this.shared.showGuestMenu(false); });
      this.getAllCottage();
  }


//#region Angular Material Table

  dataSource!:MatTableDataSource<Cottage>;
  filterName!: string;
  filterPlace!: string;
  stars: number[] = [1, 2, 3, 4, 5];
  displayedColumns: string[] = ['name', 'place', 'priceOnSeason', 'priceOffSeason', 'rating'];
  @ViewChild(MatSort) sort!: MatSort;

  columnFilters: { [key: string]: string } = {};

  applyColumnFilter(value: string, column: string) {
        this.columnFilters[column] = value.trim().toLowerCase();
        this.dataSource.filterPredicate = (data, filter) => {
        const filters = JSON.parse(filter);
        return Object.keys(filters).every(key => {
            const typedKey = key as keyof typeof data;
            return data[typedKey]?.toString().toLowerCase().includes(filters[key]);
        });
      };
    this.dataSource.filter = JSON.stringify(this.columnFilters);
  }

  getStars(rating: number): number[] {
  return Array(Math.round(rating)).fill(0);
}

  getEmptyStars(rating: number): number[] {
  return Array(5 - Math.round(rating)).fill(0);
}

  getRowClass(row: any): string {
  return row.rating == 2 ? 'low-rating-row' : '';
}

//#endregion

//#region  Methodes


  getAllCottage(){
      this.cottageService.getAllCottage().subscribe(data=>{
        try{
          this.dataSource = new MatTableDataSource<Cottage>(data);
           if (this.dataSource) this.dataSource.sort = this.sort;
        }
        catch (error) {
          this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false)
      }
    })
  }


  setToken(){
  this.authService.setToken('authTokenRP2', 'abc123secure');
}

//#endregion

}
