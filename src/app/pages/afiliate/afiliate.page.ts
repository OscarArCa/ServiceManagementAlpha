import {Component, inject, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg, IonLabel, IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {addIcons} from "ionicons";
import {helpOutline} from "ionicons/icons";
import {Service as ServiceModel} from "../../models/service.model";
import {Service} from "../../services/service";
import {AuthService} from "../../services/auth.service";
import { interval, Subscription, of } from "rxjs";
import {catchError, switchMap} from "rxjs/operators";

@Component({
  selector: 'app-afiliate',
  templateUrl: './afiliate.page.html',
  styleUrls: ['./afiliate.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonCard, IonIcon, IonImg, IonLabel, IonMenuButton, IonThumbnail, SearchComponent]
})
export class AfiliatePage implements OnInit, OnDestroy {

  public services: ServiceModel[] = [];
  private service = inject(Service);
  private refreshSub!: Subscription;
  public nameService: string = "";



  constructor( private router: Router, private as: AuthService) {
    addIcons({helpOutline})
  }

  private uId = this.as.getUserId();

  ngOnInit() {
    this.cargarDatos();

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => {
          if (this.nameService.trim() === "") {
            return this.service.getServicePublicByFriends(Number(this.uId), this.nameService).pipe(
              catchError(err => {
                console.error('Error en refresco automático:', err);
                return of([]);
              })
            );
          }
          return of(null);
        })
      ).subscribe({
        next: (data) => {
          if (data) {
            this.services = data;
          }
        }
      });
  }

  cargarDatos() {
    this.service.getServicePublicByFriends(Number(this.uId), this.nameService).subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => console.error('Error cargando datos iniciales:', err)
    });
  }

  handleSearch(termino: string) {
    this.nameService = termino.trim();

    if (this.nameService === "") {
      this.cargarDatos();
      return;
    }

    this.service.getServicePublicByFriends(Number(this.uId), this.nameService).subscribe({
      next: (data) => {
        this.services = data;
        console.log(`Resultados para "${this.nameService}":`, data.length);
      },
      error: (err) => {
        console.error('Error en la búsqueda:', err);
      }
    });
  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
      console.log('🛑 Intervalo detenido. Memoria liberada.');
    }
  }

  clickCard(id: number) {
    this.router.navigate(['/user/service-details',id]);
    this.service.setRouth("affiliate");
    console.log(this.service.getRouth())
  }

}
