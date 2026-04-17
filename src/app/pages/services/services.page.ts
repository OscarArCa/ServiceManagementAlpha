import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonIcon,
  IonImg,
  IonLabel,
  IonMenuButton,
  IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import { FilterServiceComponent } from "../../layouts/filter-service/filter-service.component";
import { SearchComponent } from "../../layouts/search/search.component";
import { Router } from "@angular/router";
import { addIcons } from "ionicons";
import { helpOutline } from "ionicons/icons";

import { Service as ServiceModel } from "../../models/service.model";
import { Service } from "../../services/service";
import { AuthService } from "../../services/auth.service";

import { interval, Subscription, of } from "rxjs";
import { switchMap, catchError } from "rxjs/operators";

@Component({
  selector: 'app-services',
  templateUrl: './services.page.html',
  styleUrls: ['./services.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule,
    FilterServiceComponent,
    IonButtons,
    IonMenuButton,
    IonCard,
    IonIcon,
    IonImg,
    IonLabel,
    IonThumbnail,
    SearchComponent,
    IonButton
  ]
})
export class ServicesPage implements OnInit, OnDestroy {

  public services: ServiceModel[] = [];
  public typeContainer: string = "";

  private service = inject(Service);
  private as = inject(AuthService);
  private router = inject(Router);

  private uId = this.as.getUserId();
  private refreshSub!: Subscription;

  constructor(private au: AuthService) {
    addIcons({ helpOutline });
  }

  public MyId = this.au.getUserId();

  ngOnInit() {
    this.cargarDatos();

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => {
          if (this.typeContainer.trim() === "") {
            return this.service.getServiceByUser(Number(this.uId)).pipe(
              catchError(err => {
                console.error('Error en refresco automático:', err);
                return of([]);
              })
            );
          }
          return of(null);
        })
      )
      .subscribe({
        next: (data) => {
          if (data) {
            this.services = data;
          }
        }
      });
  }

  cargarDatos() {
    this.service.getServiceByUser(Number(this.uId)).subscribe({
      next: (data) => {
        this.services = data;
      },
      error: (err) => console.error('Error cargando datos iniciales:', err)
    });
  }

  handleSearch(termino: string) {
    this.typeContainer = termino.trim();

    if (this.typeContainer === "") {
      this.cargarDatos();
      return;
    }

    this.service.getServiceByName(Number(this.uId), this.typeContainer).subscribe({
      next: (data) => {
        this.services = data;
        console.log(`Resultados para "${this.typeContainer}":`, data.length);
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
    this.router.navigate(['/user/service-details', id]);
    this.service.setRouth("service");
    console.log(this.service.getRouth());
  }

  btnAdd() {
    this.router.navigate(['/user/add-service']);
  }
}
