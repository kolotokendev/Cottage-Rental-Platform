import { Status } from "./user";

export enum ReservationStatus {
    REQUEST  = 'REQUEST',
    ACCEPT = 'ACCEPT',
    REJECT = 'REJECT'
}

export class Reservation{
  id!:number;
  touristId!:number ;
  cottageId!:number ;
  start!:string;
  end!:string;
  person!:number;
  child!:number;
  status!:ReservationStatus;
  additionalRequest!:string;
  invoice!:number;
  creditCard!:string;
  note!:string;
}

export class StatisticBar{
  name!:string ;
  month!:number;
  total!:number;
}

export class StatisticPie{
  name!:string ;
  deaOfWeek!:string;
  total!:number;
}

export class TouristActiveReservation{
  id!:number;
  start!:string ;
  end!:string ;
  name!:string ;
  place!:string ;
  status!:ReservationStatus;
  note!:string;
  reject!:boolean;
}

export class TouristPassiveReservation{
  id!:number;
  start!:string ;
  name!:string ;
  comment!:string ;
  rating!:number;
  status!:ReservationStatus;
}

export class OwnerReservation{
  id!:number;
  name!:string ;
  place!:string ;
  start!:string ;
  end!:string ;
  tourist!:string ;
  person!:number;
  child!:number;
  additionalRequest!:string;
  status!:ReservationStatus;
}
