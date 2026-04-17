import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonIcon, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {RouterModule} from "@angular/router";
import {addIcons} from "ionicons";
import {sendOutline} from "ionicons/icons";
import {User} from "../../models/user.model";
import {User as userService} from "../../services/user";
import {AuthService} from "../../services/auth.service";
import {interval, of, Subscription, switchMap} from "rxjs";
import {catchError} from "rxjs/operators";


@Component({
  selector: 'app-users-admin',
  templateUrl: './users-admin.page.html',
  styleUrls: ['./users-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, SearchComponent, IonCard, IonImg, IonThumbnail, IonLabel, RouterModule, IonButton, IonIcon]
})
export class UsersAdminPage implements OnInit, OnDestroy {

  public users: User[] = [];
  private userService = inject(userService);

  private nameUser: string = "";

  private refreshSub!: Subscription;


  constructor( private router: Router , private as: AuthService ) {
    addIcons({sendOutline})
  }

  private uId = this.as.getUserId();

  ngOnInit() {

    this.cargarDatos();

    this.refreshSub = interval(10000).pipe(
      switchMap(() => {
        if (this.nameUser.trim() === "") {
          return this.userService.getListUsers(Number(this.uId), this.nameUser).pipe(
            catchError(err => {
              console.error('Error en refresco:', err);
              return of([]);
            })
          );
        }
        return of(null);
      })
    ).subscribe({
      next: (data)=> {
        if (data) this.users = data;
      }
    })
  }

  cargarDatos() {
    this.userService.getListUsers(Number(this.uId), this.nameUser).subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => console.error('Error inicial:', err)
    });
  }

  handleSearch(termino: string) {
    this.nameUser = termino.trim();

    if (this.nameUser === "") {
      this.cargarDatos();
      return;
    }

    this.userService.getListUsers(Number(this.uId), this.nameUser).subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error('Error en búsqueda:', err);
      }
    });
  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
    }
  }

  btnAcction( fId:number ){
    this.router.navigate(['/admin/chat',Number(this.uId),fId]);
  }

}
