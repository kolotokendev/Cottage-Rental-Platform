import { Component, OnInit, ViewChild } from '@angular/core';
import { Status, User, UserManage } from '../models/user';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SharedService } from '../services/shared.service';
import { AuthService } from '../Guard/auth.service';



@Component({
  selector: 'app-user-manage',
  standalone: true,
  imports: [CommonModule,
            FormsModule,
            MatTableModule,
            MatSortModule,
            MatButtonModule,
            MatIconModule
          ],
  templateUrl: './user-manage.component.html',
  styleUrl: './user-manage.component.css'
})
export class UserManageComponent implements OnInit {

  user:User = new User();
  constructor(private router: Router, private userService : UserService, private shared: SharedService, private authService: AuthService) { }

ngOnInit(): void {
    setTimeout(() => { this.shared.showAdminMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showTouristMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
   this.getAllUsers();
}

//#region Angular Material Table

 dataSource!:MatTableDataSource<UserManage>;
 filterUsername!: string;
 filterFirstname!: string;
 filterLastname!: string;
 filterAddress!: string;

displayedColumns: string[] = ['username', 'firstname', 'lastname', 'address', 'view', 'details' ];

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

 getRowClass(row: any): string {
  return row.status == 'REQUEST' ? 'row-request' : '';
}

//#endregion

//#region Methodes
getAllUsers(){
      this.userService.getAllUsers().subscribe(data=>{
              try{
               this.dataSource = new MatTableDataSource<UserManage>(data);
               if (this.dataSource)this.dataSource.sort = this.sort;
              }
              catch (error) {
                this.shared.messageBox("Reading data is not possible! Check the connection to the database.", false);
            }
          })
}

onView(username: string ) {
    this.authService.setToken('authTokenU1', 'abc123secure');
    this.router.navigate([`admin/User/${username}`]);
    }


changeStatus(username: string, status:string) {
    status:Status;
    this.user.username = username;

    if (status=='ACTIVE') this.user.status=Status.ACTIVE; else this.user.status = Status.DEACTIVE;
    this.userService.updateUserStatus(this.user).subscribe(data=>{
         if(data>0){
         //Ovo prvo ide na praznu rutu (bez menjanja URL-a), pa se vraća na trenutnu — što forsira ponovno učitavanje.
         this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
         this.router.navigate(["/admin/Manage-Users"]);
        });
    }
    else{
        this.shared.messageBox("The data has not been updated! Check the connection to the database.", false)
    }
    })
  }

//#endregion

}
