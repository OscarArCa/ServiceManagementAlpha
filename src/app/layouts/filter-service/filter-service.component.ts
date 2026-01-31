import { Component} from '@angular/core';
import {
  IonButton,
  IonContent,
  IonHeader, IonIcon,
  IonModal,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {
  optionsOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-filter-service',
  templateUrl: './filter-service.component.html',
  styleUrls: ['./filter-service.component.scss'],
  imports: [
    IonModal,
    IonButton,
    IonIcon
  ]
})
export class FilterServiceComponent {

  constructor() {
    addIcons({
      optionsOutline
    });
  }

}
