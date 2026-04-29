import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Observable} from "rxjs";
import {MessageModel } from "../models/message.model";

@Injectable({
  providedIn: 'root',
})
export class Message {
  private API = 'http://192.168.18.174:3000/api/message';

  constructor(private http: HttpClient) {}

  getChat(id: number, fId: number): Observable<MessageModel[]> {
    return this.http.get<MessageModel[]>(`${this.API}/${fId}/getChat/${id}`);
  }

  setMessage(idu: number, idf: number, mensaje: string): Observable<MessageModel> {
    return this.http.post<MessageModel>(`${this.API}/setMessage/mensaje/${idu}/${idf}`,{mensaje});
  }

}
