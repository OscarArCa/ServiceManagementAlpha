import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons, IonCard,
  IonContent,
  IonHeader,
  IonIcon, IonLabel,
  IonMenuButton,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';

import {addIcons} from "ionicons";
import {
  cubeOutline,
  personOutline,
  warningOutline,
  globeOutline,
  cardOutline
} from 'ionicons/icons';
import {NotificationsComponent} from "../../layouts/notifications/notifications.component";
import {DashboardModel} from "../../models/dashboard.model";
import {Dashboard} from "../../services/dashboard";

@Component({
  selector: 'app-home-admin',
  templateUrl: './home-admin.page.html',
  styleUrls: ['./home-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, IonIcon, NotificationsComponent, IonLabel, IonCard]
})
export class HomeAdminPage implements OnInit {

  public dash: any;
  private dashboard = inject(Dashboard);

  constructor() {
    addIcons({cubeOutline, personOutline, warningOutline, globeOutline, cardOutline});
  }

  ngOnInit() {

    this.dashboard.getDashboardAdmin().subscribe({
      next: data => {
        this.dash = data;
      }
    });

  }

}
