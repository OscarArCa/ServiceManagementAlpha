import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import { FriendShip } from "../models/friendship.model";

// Puedes poner esto arriba de la clase en tu archivo .service.ts
interface FriendResponse {
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class Friend {

  private API = 'http://192.168.18.174:3000/api/friend';

  constructor(private http: HttpClient) {}

  getMyListFriendship(id: number, nameUser: string = ""): Observable<FriendShip[]> {
    return this.http.get<FriendShip[]>(`${this.API}/getMyListFriendship/${id}/${nameUser}`);
  }

  getMutualFriends(id: number, fId: number): Observable<FriendShip[]> {
    return this.http.get<FriendShip[]>(`${this.API}/${fId}/getMutualFriends/${id}`);
  }

  getMyRequest(id: number, nameUser: string): Observable<FriendShip[]> {
    return this.http.get<FriendShip[]>(`${this.API}/getMyRequest/${id}/${nameUser}`);
  }

  updateStatus(idf: number, idu: number, estado: string) {
    return this.http.patch(
      `${this.API}/updateStatus/${idf}/${idu}/${estado}`,
      {}
    );
  }

  addFriends(eid:number, data: any){
    return this.http.post(`${this.API}/addFriends/${eid}`, data);
  }

}
