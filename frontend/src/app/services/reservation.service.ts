import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OwnerReservation, Reservation, StatisticBar, StatisticPie, TouristActiveReservation, TouristPassiveReservation } from '../models/reservation';
import { Comments } from '../models/comments';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  constructor(private http: HttpClient) { }


   private backPath = "http://localhost:8080/reservation"
   //private backPath = "https://109.72.98.150:8443/reservation"


        getCurrentReservation(id:number){
            return this.http.get<Reservation[]>(`${this.backPath}/getCurrentReservation/${id}`)
        }

        addReservation(r:Reservation){
            return this.http.post<number>(`${this.backPath}/addReservation`, r)
        }

         getStatisticBar(id:number){
            return this.http.get<StatisticBar[]>(`${this.backPath}/getStatisticBar/${id}`)
        }

         getStatisticPie(id:number){
            return this.http.get<StatisticPie[]>(`${this.backPath}/getStatisticPie/${id}`)
        }

         getTouristActiveReservation(id:number){
            return this.http.get<TouristActiveReservation[]>(`${this.backPath}/getTouristActiveReservation/${id}`)
        }

         getTouristPassiveReservation(id:number){
            return this.http.get<TouristPassiveReservation[]>(`${this.backPath}/getTouristPassiveReservation/${id}`)
        }

         reject(id:number){
            return this.http.get<number>(`${this.backPath}/reject/${id}`)
        }

        addComment(c:Comments){
            return this.http.post<number>(`${this.backPath}/addComment`,c)
        }

         getOwnerReservation(id:number){
             console.log(id)
            return this.http.get<OwnerReservation[]>(`${this.backPath}/getOwnerReservation/${id}`)
        }

         updateReservation(r:Reservation){
            return this.http.post<number>(`${this.backPath}/updateReservation`,r)
        }


}

