import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {DashboardModel} from "../models/dashboard.model";

@Injectable({
  providedIn: 'root',
})
export class Dashboard {

  private API = 'http://192.168.18.174:3000/api/dashboard';

  constructor(private http: HttpClient) {}

  getDashboardAdmin(): Observable<DashboardModel> {
    return this.http.get<DashboardModel>(`${this.API}/getDashboardAdmin`);
  }

  getDashboardUser(id:number): Observable<DashboardModel> {
    return this.http.get<DashboardModel>(`${this.API}/getDashboardUser/${id}`);
  }

}
