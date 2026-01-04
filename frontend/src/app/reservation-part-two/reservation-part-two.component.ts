import { Component, ElementRef, Host, ViewChild } from '@angular/core';
import { Cottage } from '../models/cottage';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CottageService } from '../services/cottage.service';
import * as maplibregl from 'maplibre-gl';

import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { Visitor } from '../models/user';
import { Comments } from '../models/comments';
import { ReservationStatus } from '../models/reservation';
import { SharedService } from '../services/shared.service';
import { AuthService } from '../Guard/auth.service';
@Component({
  selector: 'app-reservation-part-two',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule, MatSort],
  templateUrl: './reservation-part-two.component.html',
  styleUrl: './reservation-part-two.component.css'
})
export class ReservationPartTwoComponent {
cottage:Cottage = new Cottage();
switchButton:boolean=true;

currentId!:number;
currentUsername!:string;
currentVisitor!:Visitor;
galleryImages: string[] = [];


constructor(private router: Router, private cottageService : CottageService, private route: ActivatedRoute, private shared:SharedService, private authService: AuthService) { }

ngOnInit(): void {

    setTimeout(() => { this.shared.showTouristMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });

    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
       this.currentId = JSON.parse(currentUser).id;
       this.currentUsername = JSON.parse(currentUser).username;
       this.currentVisitor = JSON.parse(currentUser).visitor;
    }

    this.getCottage(parseInt(this.route.snapshot.paramMap.get('id')!,10));
    this.getComments(parseInt(this.route.snapshot.paramMap.get('id')!,10));
    this.initMap();

}

//#region MapLibre

map!: maplibregl.Map;
marker!: maplibregl.Marker;

initMap(){

  this.map = new maplibregl.Map({
      container: 'map',
      style: 'https://api.maptiler.com/maps/streets/style.json?key=vUZgpGq7bnWKjPGA8ZUG',
      center: [20.47, 44.77],
      zoom: 10

    });


    const interval = setInterval(() => {
      if (!isNaN(this.cottage.longitude) && !isNaN(this.cottage.latitude)){
        if (this.marker) {
        this.marker.remove();
      }
      this.marker = new maplibregl.Marker()
          .setLngLat([this.cottage.longitude, this.cottage.latitude])
          .addTo(this.map);

          this.map.flyTo({
            center: [this.cottage.longitude, this.cottage.latitude],
            zoom: 16,
            essential: true
          });

      clearInterval(interval);
      }
  }, 100);


this.map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');

}

//#endregion

//#region Methodes

getCottage(id:number){
    this.cottageService.getCottage(id).subscribe(data=>{
      try{
        this.cottage.id = data.id
        this.cottage.ownerId = data.ownerId;
        this.cottage.name = data.name;
        this.cottage.place = data.place;
        this.cottage.services = data.services;
        this.cottage.priceOnSeason = data.priceOnSeason;
        this.cottage.priceOffSeason = data.priceOffSeason;
        this.cottage.phone = data.phone;
        this.cottage.longitude = data.longitude;
        this.cottage.latitude = data.latitude;
        this.cottage.gallery = data.gallery;
        this.cottage.forbidenUntil = data.forbidenUntil;
        this.cottage.forbiden = data.forbiden;
        this.switchButton=false;
        this.galleryImages=this.cottage.gallery;
      }
      catch (error) {
        this.shared.messageBox("Reading data is not possible! Check the connection to the database.", false);
     }
  })
 }

 getComments(id:number){
    this.cottageService.getComments(id).subscribe(data=>{
      try{
          this.dataSource = new MatTableDataSource<Comments>(data);
           if (this.dataSource) this.dataSource.sort = this.sort;
      }
      catch (error) {
           this.shared.messageBox("Reading data is not possible! Check the connection to the database.", false);
      }
    })
}

makeReservation(){

  if(this.cottage.forbiden) {
    this.shared.messageBox("There is an administrator ban on reservations until " + new Date(this.cottage.forbidenUntil), false);
    return
  }

  const tourist = {
  id: 0,
  firstname: '',
  lastname: '',
  creditcard: ''
};

const cottage = {
  id: 0,
  ownerid: 0,
  name: '',
  place: '',
  priceOnSeason: 0,
  priceOffSeason: 0
};

const reservation = {
  touristid: 0,
  start: '',
  end: '',
  person:  0,
  child: 0,
  status: ReservationStatus.REQUEST,
  note: ''
};

  const storageData = {
  tourist,
  cottage,
  reservation
};


const userData = localStorage.getItem('currentUser');
    if (userData) {
       const data = JSON.parse(userData);
       storageData.tourist = {
       id:  data.id,
       firstname : data.firstname,
       lastname:  data.lastname,
       creditcard : data.creditcard
      }
    }
    storageData.cottage = {
       id : this.cottage.id,
       ownerid:  this.cottage.ownerId,
       name : this.cottage.name,
       place : this.cottage.place,
       priceOnSeason : this.cottage.priceOnSeason,
       priceOffSeason : this.cottage.priceOffSeason
    }


      localStorage.setItem('reservationData', JSON.stringify(storageData));
      this.authService.clearToken('authTokenRP2')
      this.authService.setToken('authTokenRP3', 'abc123secure');
      this.router.navigate(["/tourist/Make-Reservation"]);

}

openFullScreenImage(imageSrc: string): void {

  const imageWindow = window.open('', '_blank', 'width=1000,height=800');
  if (imageWindow) {
    imageWindow.document.write(`
      <html>
        <head>
          <title>Pregled slike</title>
          <style>
            html, body {
              margin: 0;
              padding: 0;
              height: 100%;
              background-color: #000;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            img {
              max-width: 100%;
              max-height: 100%;
              object-fit: contain;
              border-radius: 8px;
              box-shadow: 0 0 20px rgba(255,255,255,0.2);
            }
          </style>
        </head>
        <body>
          <img src="${imageSrc}" alt="Slika u punoj veličini" />
        </body>
      </html>
    `);
    imageWindow.document.close();
  }
}

//#endregion

//#region Angular Material Table

dataSource!:MatTableDataSource<Comments>;
filterComment: string = '';
filterRating: string = '';
displayedColumns: string[] = ['comment', 'rating'];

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

 stars: number[] = [1, 2, 3, 4, 5];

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


}



