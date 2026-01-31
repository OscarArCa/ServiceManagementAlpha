import { Component, OnInit } from '@angular/core';
import {IonButton, IonCard, IonIcon, IonInput, IonItem, IonSearchbar} from "@ionic/angular/standalone";
import { addIcons } from 'ionicons';
import { trash, searchOutline} from 'ionicons/icons';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  imports: [
    IonInput,
    IonButton,
    IonIcon
  ]
})
export class SearchComponent {

  constructor() {
    addIcons({trash, searchOutline})
  }

}
