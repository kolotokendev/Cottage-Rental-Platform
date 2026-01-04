import { Component, OnInit, ViewChild } from '@angular/core';
import { Status, User, UserManage } from '../models/user';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CottageService } from '../services/cottage.service';
import { Cottage, CottageManage } from '../models/cottage';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-cottage-manage',
  standalone: true,
  imports: [CommonModule,
            FormsModule,
            MatTableModule,
            MatSortModule,
            MatButtonModule,
            MatIconModule
          ],
  templateUrl: './cottage-manage.component.html',
  styleUrl: './cottage-manage.component.css'
})
export class CottageManageComponent implements OnInit {

  cottage:Cottage = new Cottage();

  constructor(private router: Router, private cottageService : CottageService, private shared: SharedService) { }

ngOnInit(): void {

      setTimeout(() => { this.shared.showAdminMenu(true); });
      setTimeout(() => { this.shared.showOwnerMenu(false); });
      setTimeout(() => { this.shared.showTouristMenu(false); });
      setTimeout(() => { this.shared.showGuestMenu(false); });
      this.CottageManage();

}

//#region Angular Material Table

 dataSource!:MatTableDataSource<CottageManage>;
 filterName!: string;
 filterPlace!: string;
 displayedColumns: string[] = ['name', 'place', 'rating', 'details' ];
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
  return row.last_three_rating == true  && row.forbiden == true  ? 'row-red' : '';
}


//#endregion

//#region Methodes

CottageManage(){
      this.cottageService.CottageManage().subscribe(data=>{
              try{
               this.dataSource = new MatTableDataSource<CottageManage>(data);
               if (this.dataSource) this.dataSource.sort = this.sort;
              }
              catch (error) {
                 this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false)
            }
          })
}

forbidenCottage(id: number) {

    this.cottage.id = id;
    this.cottageService.forbidenCottage(this.cottage).subscribe(data=>{
         if(data>0){
         //Ovo prvo ide na praznu rutu (bez menjanja URL-a), pa se vraća na trenutnu — što forsira ponovno učitavanje.
         this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
         this.router.navigate(["/admin/Manage-Cottages"]);
        });
    }
    else{
        this.shared.messageBox("The data has not been updated! Check the connection to the database.", false)
    }

    })
  }

//#endregion

}











