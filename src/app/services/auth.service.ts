import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {tap} from "rxjs";

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private API = 'http://192.168.18.174:3000/api/auth';

  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<any>(`${this.API}/login`, {
      email,
      password
    }).pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  Register(nombres:string, apellidos: string, email: string, celular: string, dni: string, password: string) {
    return this.http.post<any>(`${this.API}/register`, {
      nombres,
      apellidos,
      email,
      celular,
      dni,
      password
    }).pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      })
    );
  }

  getUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
  }

  getUserId(): number | null {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;

    try {
      const user = JSON.parse(userStr);
      // Si user.id no existe, Number(undefined) es NaN
      const id = Number(user.id);
      return isNaN(id) ? null : id;
    } catch {
      return null;
    }
  }

  getUserRol(): string | null {
    const user = localStorage.getItem('user');
    if (!user) return null;
    return JSON.parse(user).roles;
  }
}
