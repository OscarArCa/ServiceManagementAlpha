import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonButton, IonContent, IonIcon, IonImg, IonInput, IonLabel, IonThumbnail} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowForwardCircleOutline
} from 'ionicons/icons';
import {RouterLink} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonThumbnail, IonImg, IonInput, IonButton, IonLabel, IonIcon, RouterLink]
})
export class LoginPage {

  constructor() {

    addIcons({
      arrowForwardCircleOutline
    });
  }

}
