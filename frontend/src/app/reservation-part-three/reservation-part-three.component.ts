import { Component } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CommonModule } from '@angular/common';
import { CalendarOptions, DateSelectArg, EventApi, EventClickArg } from '@fullcalendar/core/index.js';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import listPlugin from '@fullcalendar/list';
import interactionPlugin from '@fullcalendar/interaction';
import { ReservationService } from '../services/reservation.service';
import { Router } from '@angular/router';
import { Reservation, ReservationStatus } from '../models/reservation';
import { FormsModule } from '@angular/forms';
import { SharedService } from '../services/shared.service';
import { AuthService } from '../Guard/auth.service';

@Component({
  selector: 'app-reservation-part-three',
  standalone: true,
  imports: [CommonModule, FullCalendarModule, FormsModule],
  templateUrl: './reservation-part-three.component.html',
  styleUrl: './reservation-part-three.component.css'
})
export class ReservationPartThreeComponent {

rezervacije: { id: string; created: string, start: string; end: string; status: string }[] = [];

currentUserId!:String;
pocetak!:String;
kraj!:String;
r:Reservation=new Reservation();
reservationData!:any;
totalPerson!:number;
totalChild!:number;
calendarVisible = true;

constructor(private router: Router, private reservationService : ReservationService, private shared:SharedService, private authService: AuthService) {}

ngOnInit(): void {

    setTimeout(() => { this.shared.showTouristMenu(true); });
    setTimeout(() => { this.shared.showOwnerMenu(false); });
    setTimeout(() => { this.shared.showAdminMenu(false); });
    setTimeout(() => { this.shared.showGuestMenu(false); });
    const storageData = localStorage.getItem('reservationData');
    if (storageData) this.reservationData = JSON.parse(storageData);
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser)  this.currentUserId = JSON.parse(currentUser).id;

    this.getCurrentReservation();
}

//#region Methodes
getCurrentReservation(){
    this.reservationService.getCurrentReservation(this.reservationData.cottage.id).subscribe(data=>{
    if (data) {
          this.rezervacije = data.map(r => ({
              id: r.id.toString(),
              created: r.touristId.toString(),
              start: r.start,
              end: r.end,
              status: r.status,
          }));

    this.calendarOptions.events = data.map(r => ({
    timezone: 'local',
    id: r.id.toString(),
    title: r.touristId.toString(),
    start: r.start,
    end: r.end,
    backgroundColor: r.status === ReservationStatus.REQUEST ? '#e7eb16' : '#7edf0f',
    borderColor: r.status == 'REQUEST' ? '#c4c800' : '#5fbf00',
    textColor: '#000000'
    }))
   }
   else{
        this.shared.messageBox("<br/>Data has not been loaded! Check the connection to the database.<br/>",false)
   }
   })
  }


makeReservation(){
 if ((this.pocetak !=null) && (this.totalPerson >0 || this.totalPerson >=100) &&  (this.totalChild >0 || this.totalChild >=100)){

   this.reservationData.reservation = {
       touristid: this.reservationData.tourist.id,
       start: this.pocetak,
       end: this.kraj,
       person: this.totalPerson,
       child: this.totalChild,
       status: ReservationStatus.REQUEST,
      }
      localStorage.setItem('reservationData', JSON.stringify(this.reservationData));
      this.authService.setToken('authTokenRP4', 'abc123secure');
      this.authService.clearToken('authTokenRP3');
      this.router.navigate(["/tourist/Payment"]);
 }

else{
    this.shared.messageBox("<br/>Not all data has been entered correctly!<br/>", false)
}
}


//#endregion

//#region FullCalendar

currentEvents: EventApi[] = [];

calendarOptions: CalendarOptions = {

    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    initialView: 'dayGridMonth',
    selectAllow: this.forbidenDays.bind(this),
    slotMinTime: '06:00:00',
    slotMaxTime: '22:00:00',
    timeZone: 'local',
    weekends: true,
    editable: false,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    select: this.handleDateSelect.bind(this),
    eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this),
    events: []
  };

  forbidenDays(selectInfo: any): boolean {
  selectInfo.start.setHours(selectInfo.start.getHours() + 14);
  selectInfo.end.setHours(selectInfo.end.getHours() + 10);

  const noviStart = new Date(selectInfo.start);
  const noviEnd = new Date(selectInfo.end);
  const preklapa = this.rezervacije.some(r => {
  const postojeciStart = new Date(r.start);
  const postojeciEnd = new Date(r.end);
  return ((noviStart < postojeciEnd && noviEnd > postojeciStart) || (noviStart < new Date())) ;
  });

  if (preklapa) {
    return false;
  }
  return true;
  }

  handleCalendarToggle() {
    this.calendarVisible = !this.calendarVisible;
  }

  handleWeekendsToggle() {
    const { calendarOptions } = this;
    calendarOptions.weekends = !calendarOptions.weekends;
  }

  handleDateSelect(selectInfo: DateSelectArg) {
    const calendarApi = selectInfo.view.calendar;
    calendarApi.unselect(); // clear date selection
    this.rezervacije = this.rezervacije.filter(r => r.id !== '0');
    calendarApi.getEvents().forEach(event => { if ( event.id == '0' && event.title === this.currentUserId.toString()) event.remove(); });

    const start = new Date(selectInfo.start);
    const end = new Date(selectInfo.end);

    start.setHours(start.getHours() + 14);
    end.setHours(end.getHours() + 10);

   this.pocetak=start.toISOString().slice(0, 19);
   this.kraj=end.toISOString().slice(0, 19);
    this.rezervacije.push({
    id:'0',
    created: this.currentUserId.toString(),
    start: start.toISOString().slice(0, 19),
    end: end.toISOString().slice(0, 19),
    status: ReservationStatus.REQUEST
  });

   calendarApi.addEvent({ id: '0',  title: this.currentUserId.toString(), start: start, end: end, backgroundColor: '#e7eb16' });

}

  handleEventClick(clickInfo: EventClickArg) {

      if (clickInfo.event.title == this.currentUserId.toString() &&  clickInfo.event.id == '0') {
        clickInfo.event.remove();
        this.rezervacije = this.rezervacije.filter(r => r.id !== '0');
        this.pocetak='';
        this.kraj='';
     }
}

  handleEvents(events: EventApi[]) {
    this.currentEvents = events;
}
//#endregion

}




