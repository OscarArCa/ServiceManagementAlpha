import { Component, OnInit } from '@angular/core';
import {IonButton, IonContent, IonIcon, IonItem, IonLabel, IonList, IonPopover} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {notificationsOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.scss'],
  standalone: true,
  imports: [
    IonItem,
    IonList,
    IonContent,
    IonPopover,
    IonButton,
    IonIcon,
    IonLabel
  ]
})
export class NotificationsComponent {

  constructor() {
    addIcons({notificationsOutline})
  }


}
