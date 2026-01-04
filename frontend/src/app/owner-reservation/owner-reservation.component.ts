import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

import { MatSort, MatSortModule } from '@angular/material/sort';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../services/shared.service';
import { ReservationService } from '../services/reservation.service';
import { OwnerReservation, Reservation, ReservationStatus } from '../models/reservation';
import { CalendarOptions, DateSelectArg, EventApi, EventClickArg } from '@fullcalendar/core/index.js';


import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import { FullCalendarModule } from '@fullcalendar/angular';
import { MatDialog } from '@angular/material/dialog';
import { ActionDialogComponent } from '../action-dialog/action-dialog.component';

@Component({
  selector: 'app-owner-reservation',
  standalone: true,
  imports: [RouterModule, FullCalendarModule, FormsModule, CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatSortModule, MatSort],
  templateUrl: './owner-reservation.component.html',
  styleUrl: './owner-reservation.component.css'
})
export class OwnerReservationComponent {

calendarVisible = true;
currentUserId!:String;
rezervacije: { id: string; created: string, start: string; end: string; status: string }[] = [];


    constructor(private router: Router, private dialog: MatDialog, private reservationService : ReservationService, private shared: SharedService) { }

     ngOnInit(): void {
      setTimeout(() => { this.shared.showOwnerMenu(true); });
      setTimeout(() => { this.shared.showTouristMenu(false); });
      setTimeout(() => { this.shared.showGuestMenu(false); });
      setTimeout(() => { this.shared.showAdminMenu(false); });

      this.getOwnerReservation(JSON.parse(localStorage.getItem('currentUser')!).id);

      const currentUser = localStorage.getItem('currentUser');
      if (currentUser)  this.currentUserId = JSON.parse(currentUser).id;
    }

//#region Angular Material Table

  dataSource!:MatTableDataSource<OwnerReservation>;
  filterName!: string;
  filterPlace!: string;
  displayedColumns: string[] = ['name', 'place', 'start', 'end', 'tourist', 'person','child','additionalRequest','action'];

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
      if (row.status == 'REQUEST') return 'row-yellow';
      if (row.status == 'ACCEPT') return 'row-green';
      return '';
  }

//#endregion

//#region FullCalendar

calendarOptions: CalendarOptions = {

    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    initialView: 'dayGridMonth',
    slotMinTime: '06:00:00',
    slotMaxTime: '22:00:00',
    timeZone: 'local',
    weekends: true,
    editable: false,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this),
    events: []
  };

  currentEvents: EventApi[] = [];

  handleCalendarToggle() {
    this.calendarVisible = !this.calendarVisible;
  }

  handleWeekendsToggle() {
    const { calendarOptions } = this;
    calendarOptions.weekends = !calendarOptions.weekends;
  }

  handleEventClick(clickInfo: EventClickArg) {
  if(clickInfo.event.extendedProps['status'] == ReservationStatus.REQUEST)
  this.action(Number(clickInfo.event.id))

}

  handleEvents(events: EventApi[]) {
    this.currentEvents = events;
}


//#endregion

//#region Methodes

  getOwnerReservation(id:number){
        this.reservationService.getOwnerReservation(id).subscribe(data=>{
          try{
               const filteredData = data.filter(reservation => reservation.status === 'REQUEST');
               if (filteredData) {

                     const updatedData = filteredData.map(item => ({
                        ...item,
                        start: new Date(item.start.endsWith('Z') ? item.start : item.start + 'Z').toISOString(),
                        end: new Date(item.end.endsWith('Z') ? item.end : item.end + 'Z').toISOString()
                    }));

               this.dataSource = new MatTableDataSource<OwnerReservation>(updatedData);


               if (this.dataSource) this.dataSource.sort = this.sort;
               this.rezervacije = data.map(r => ({
               id: r.id.toString(),
               created: r.tourist.toString(),
               start: r.start + "Z",
               end: r.end + "Z",
               status: r.status,
          }));


          this.calendarOptions.events = data.map(r => ({
          timezone: 'local',
          id: r.id.toString(),
          title: r.name.toString() + " / " + r.tourist.toString(),
          start: r.start + "Z",
          end: r.end + "Z",

          backgroundColor: r.status === ReservationStatus.REQUEST ? '#e7eb16' : '#7edf0f',
          borderColor: r.status == 'REQUEST' ? '#c4c800' : '#5fbf00',
          textColor: '#000000',
          extendedProps: {
              status: r.status
          }
        }))
        }
        else{
                this.shared.messageBox("Reading data is not possible! Check the connection to the database.", false);
        }
          }
          catch (error) {
            console.log(error);
        }
      })
    }



action(id:number){

const dialogRef  = this.dialog.open(ActionDialogComponent, {
  disableClose: false,
  width: '400px',
  height: '400px',
  data: id
   });


    dialogRef.afterClosed().subscribe(result => {
    if (result) {
    const r = new Reservation ()
    r.id = result.id;
    r.status = result.action;
    r.note = result.note;


    this.reservationService.updateReservation(r).subscribe(data=>{
            try{
               this.getOwnerReservation(JSON.parse(localStorage.getItem('currentUser')!).id);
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
