import { Component, OnInit } from '@angular/core';
import {IonButton, IonContent, IonIcon} from "@ionic/angular/standalone";
import {addIcons} from "ionicons";
import {chevronBackOutline} from "ionicons/icons";

@Component({
  selector: 'app-button-back',
  templateUrl: './button-back.component.html',
  styleUrls: ['./button-back.component.scss'],
  imports: [
    IonIcon,
    IonButton
  ]
})
export class ButtonBackComponent {

  constructor() {
    addIcons({chevronBackOutline})
  }

  btnReturn(){

  }

}
