import { Component, ElementRef, Host, ViewChild } from '@angular/core';
import { GalleryComponent } from '../gallery/gallery.component';
import { Cottage } from '../models/cottage';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CottageService } from '../services/cottage.service';
import * as maplibregl from 'maplibre-gl';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { Visitor } from '../models/user';
import { SharedService } from '../services/shared.service';

@Component({
  selector: 'app-add-cotage',
  standalone: true,
  imports: [GalleryComponent,
            CommonModule,
            FormsModule,
            MatTableModule,
            MatButtonModule,
            MatIconModule,
            MatSortModule,
            MatSort
          ],
  templateUrl: './cottage.component.html',
  styleUrl: './cottage.component.css'
})
export class CottageComponent {

cottage:Cottage = new Cottage();
currentId!:number;
currentUsername!:string;
currentVisitor!:Visitor;
switchButton:boolean=true;

constructor(private cottageService : CottageService, private shared: SharedService) { }

ngOnInit(): void {

    const currentUser = localStorage.getItem('currentUser');
    setTimeout(() => { this.shared.showOwnerMenu(true); });
    setTimeout(() => { this.shared.showTouristMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    if (currentUser) {
       this.currentId = JSON.parse(currentUser).id;
       this.currentUsername = JSON.parse(currentUser).username;
       this.currentVisitor = JSON.parse(currentUser).visitor;
    }
    this.getOwnerCottage();
    this.initMap()
}

//#region Methodes

addCottage(){
    if (!this.isValidate()) {
    this.shared.messageBox("<br/>Action is canceled!, Please check all input fields.<br/>",false);
    return;
  }
  this.cottage.ownerId = this.currentId;
  this.cottageService.addCottage(this.cottage).subscribe(data=>{
        if(data>0){
           this.getOwnerCottage();
           this.cottage= new Cottage();
           this.updateGallery([]);
           this.marker.remove();
           this.fileInput.nativeElement.value = ''
           this.map.flyTo({
                center: [20.47, 44.77],
                zoom: 10
           });
        }
        else{
          this.shared.messageBox("Cottage add is failed!, Please check all input fields.",false);
        }
  })
}

updateCottage(){
      if (!this.isValidate()) {
    this.shared.messageBox("<br/>Action is canceled!, Please check all input fields.<br/>",false);
    return;
  }
   this.cottageService.updateCottage(this.cottage).subscribe(data=>{
   if(data>0){
        this.getOwnerCottage();
        this.cottage = new Cottage();
        this.updateGallery([]);
        this.marker.remove();
        this.switchButton=true;
        this.fileInput.nativeElement.value = ''
        this.map.flyTo({
            center: [20.47, 44.77],
            zoom: 10
        });
    }
    else{
        this.shared.messageBox("The data has not been updated! Check the connection to the database.", false)
    }
  })
}

getOwnerCottage(){
    this.cottageService.getOwnerCottage(this.currentId).subscribe(data=>{
    try{
       this.dataSource = new MatTableDataSource<Cottage>(data);
       if (this.dataSource) this.dataSource.sort = this.sort;
    }
    catch (error) {
       this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false)
    }
  })
}

getCottage(id:number){
    this.cottageService.getCottage(id).subscribe(data=>{
    try{
        this.cottage.id = data.id;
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
        this.switchButton=false;
      }
      catch (error) {
        this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false);
      }

   })
  }

updateGallery(imageBase64: string[]): void {
      this.cottage.gallery = imageBase64;
  }

//#endregion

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

    this.map.on('click', (e) => {
      const { lng, lat } = e.lngLat;
      if (this.marker)  this.marker.remove();

     this.marker = new maplibregl.Marker().setLngLat([lng, lat]).addTo(this.map);
     this.cottage.longitude=lng;
     this.cottage.latitude=lat;
    });

    this.map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
}

//#endregion

//#region Angular Material Table

  dataSource!:MatTableDataSource<Cottage>;
  displayedColumns: string[] = ['name', 'place', 'view', 'delete'];
  filterName!: string;
  filterPlace!: string;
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

onView(id: number ) {
     this.getCottage(id);
     const interval = setInterval(() => {
      if (!isNaN(this.cottage.longitude) && !isNaN(this.cottage.latitude)){
          if (this.marker) this.marker.remove();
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
  }

onDelete(id: number) {
  this.shared.messageBox("<br/>Do you want to delete the selected cottage?<br/>", true).subscribe(result => {
    if (result?.action === 'YES') {
        this.cottageService.deleteCottage(id).subscribe(data=>{
        if(data>0){
           this.getOwnerCottage();
           this.cottage= new Cottage();
           this.updateGallery([]);
           this.marker.remove();
           this.fileInput.nativeElement.value = ''
           this.map.flyTo({
                center: [20.47, 44.77],
                zoom: 10
           });
        }
        else{
          this.shared.messageBox("Cottage delete is failed! Check the connection to the database.",false);
        }
  })

    }
  });
  }

//#endregion

//#region Load JSON file

@ViewChild('fileInput') fileInput!: ElementRef;

onFileSelected(event: Event):void {
     const input = event.target as HTMLInputElement;
     if (input.files && input.files.length > 0) {
        const file = input.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            try {

                const json = JSON.parse(reader.result as string);

                this.cottage.name = json.name;
                this.cottage.place = json.place;
                this.cottage.services = json.services;
                this.cottage.priceOnSeason = Number(json.priceOnSeason);
                this.cottage.priceOffSeason = Number(json.priceOffSeason);
                this.cottage.phone = json.phone;
                this.cottage.longitude = json.longitude;
                this.cottage.latitude = json.latitude

                const interval = setInterval(() => {
                if (!isNaN(this.cottage.longitude) && !isNaN(this.cottage.latitude)){
                    if (this.marker) this.marker.remove();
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

            }
            catch (error) {
                  this.shared.messageBox("Error parsing JSON file! Please check the format of the JSON file.",false);
            }
        };
        reader.readAsText(file);
    }
}

//#endregion

//#region Valitation

  phoneWrong:boolean=false;
  phoneWrongMessage:string=""
  isPhoneValidate:boolean=true;

  PhoneValidate(Event:string): void {
      if ((!/^\+?\d{1,4}?[-.\s]?(\(?\d{2,3}\)?)[-.\s]?\d{3}[-.\s]?\d{3,4}$/.test(this.cottage.phone)) && (Event=='blur') && (this.cottage.phone.length>0)) {
          this.phoneWrong=true;
          this.phoneWrongMessage='Phone format is not valid';
          this.isPhoneValidate=false;
      }
      else {
          this.phoneWrong=false;
          this.phoneWrongMessage='';
          this.isPhoneValidate=true;
      }
  }

  isValidate():boolean{
    if (!!this.cottage.name &&
        !!this.cottage.place &&
        !!this.cottage.services &&
        !!this.cottage.priceOnSeason &&
        !!this.cottage.priceOffSeason &&
        !!this.cottage.phone &&
        !!this.cottage.longitude &&
        !!this.cottage.latitude &&
        !!this.cottage.gallery.length ) return true
        return false;

  }
//#endregion
}



