import { Component} from '@angular/core';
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

@Component({
  selector: 'app-home-admin',
  templateUrl: './home-admin.page.html',
  styleUrls: ['./home-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, IonIcon, NotificationsComponent, IonLabel, IonCard]
})
export class HomeAdminPage {

  constructor() {
    addIcons({cubeOutline, personOutline, warningOutline, globeOutline, cardOutline});
  }


}
