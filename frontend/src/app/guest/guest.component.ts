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

@Component({
  selector: 'app-guest',
  standalone: true,
  imports: [RouterModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule, MatSort],
  templateUrl: './guest.component.html',
  styleUrl: './guest.component.css'
})
export class GuestComponent {

totalCottages!:number;
totalOwners!:number;
totalTourist!:number;
reservation1d!:number;
reservation7d!:number;
reservation30d!:number;

    constructor(private router: Router, private cottageService : CottageService, private shared: SharedService) { }

    ngOnInit(): void {
      setTimeout(() => { this.shared.showOwnerMenu(false); });
      setTimeout(() => { this.shared.showTouristMenu(false); });
      setTimeout(() => { this.shared.showAdminMenu(false); });
      setTimeout(() => { this.shared.showGuestMenu(true); });
      this.getAllCottage();
      this.getGuestInfo();
    }


//#region Angular Material Table

    dataSource!:MatTableDataSource<Cottage>;
    filterName!: string;
    filterPlace!: string;
    filterPriceOnSeason!: string;
    filterPriceOffSeason!: string;
    displayedColumns: string[] = ['name', 'place', 'priceOnSeason','priceOffSeason','longitude', 'latitude'];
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

 //#endregion

//#region Methodes

getAllCottage(){
        this.cottageService.getAllCottage().subscribe(data=>{
          try{
            this.dataSource = new MatTableDataSource<Cottage>(data);
             if (this.dataSource) this.dataSource.sort = this.sort;
          }
          catch (error) {
            this.shared.messageBox("Data has not been loaded! Check the connection to the database.",false)
        }
      })
    }
 getGuestInfo(){
        this.cottageService.getGuestInfo().subscribe(data=>{
          try{
            this.totalCottages = data.totalCottages;
            this.totalOwners = data.totalOwners;
            this.totalTourist = data.totalTourist;
            this.reservation1d = data.reservation1d;
            this.reservation7d = data.reservation7d;
            this.reservation30d = data.reservation30d;
          }
          catch (error) {
            this.shared.messageBox("Data has not been loaded! Check the connection to the database.",false)
        }
      })
    }

  //#endregion

}
