import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Cottage, CottageManage, GuestInfo } from '../models/cottage';
import { Comments } from '../models/comments';

@Injectable({
  providedIn: 'root'
})
export class CottageService {

   constructor(private http: HttpClient) { }
    //ili private http = inject(HttpClient);
    private backPath = "http://localhost:8080/cottage"
    //private backPath = "https://109.72.98.150:8443/cottage"
    addCottage(c:Cottage){
        return this.http.post<number>(`${this.backPath}/addCottage`, c)
    }

    updateCottage(c:Cottage){
        return this.http.post<number>(`${this.backPath}/updateCottage`, c)
    }

    getCottage(id:number){
        return this.http.get<Cottage>(`${this.backPath}/getCottage/${id}`)
    }

    getOwnerCottage(ownerid:number){
        return this.http.get<Cottage[]>(`${this.backPath}/getOwnerCottage/${ownerid}`)
    }

    getAllCottage(){
        return this.http.get<Cottage[]>(`${this.backPath}/getAllCottage`)
    }

    getComments(id:number){
        return this.http.get<Comments[]>(`${this.backPath}/getComments/${id}`)
    }

    CottageManage(){
        return this.http.get<CottageManage[]>(`${this.backPath}/CottageManage`)
    }
    forbidenCottage(c:Cottage){
        return this.http.post<number>(`${this.backPath}/forbidenCottage`, c)
    }

    getGuestInfo(){
        return this.http.get<GuestInfo>(`${this.backPath}/getGuestInfo`)
    }

    deleteCottage(id:number){
        return this.http.get<number>(`${this.backPath}/deleteCottage/${id}`)
    }
}
