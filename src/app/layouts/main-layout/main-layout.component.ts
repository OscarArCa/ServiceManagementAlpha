import {Component, Input} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {
  IonCard,
  IonContent,
  IonHeader, IonIcon, IonImg,
  IonItem, IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle, IonRouterOutlet, IonThumbnail,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {
  homeOutline, peopleOutline,settingsOutline
} from 'ionicons/icons';

@Component({
  standalone: true,
  selector: 'app-main-layout',
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss'],
  imports: [
    IonMenu,
    IonToolbar,
    IonTitle,
    IonHeader,
    IonContent,
    IonList,
    IonMenuToggle,
    IonItem,
    IonIcon,
    IonLabel,
    IonRouterOutlet,
    IonThumbnail,
    IonImg,
    IonCard,
    RouterLink
  ]
})


export class MainLayoutComponent {

  constructor() {
    addIcons({homeOutline, peopleOutline, settingsOutline});
  }

  btnRouter(){

  }

}
