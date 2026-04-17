import {Component, Input} from '@angular/core';
import {
  IonButton,
  IonContent,
  IonHeader, IonIcon, IonLabel,
  IonModal,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {
  optionsOutline
} from 'ionicons/icons';
import {NgIf} from "@angular/common";

@Component({
  selector: 'app-filter-service',
  templateUrl: './filter-service.component.html',
  styleUrls: ['./filter-service.component.scss'],
  imports: [
    IonModal,
    IonButton,
    IonIcon,
    NgIf,
    IonLabel
  ]
})
export class FilterServiceComponent {

  @Input() typeFilter: any = '';

  constructor() {
    addIcons({
      optionsOutline
    });
  }

}
