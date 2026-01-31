import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonImg, IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {RouterModule} from "@angular/router";

@Component({
  selector: 'app-history-admin',
  templateUrl: './history-admin.page.html',
  styleUrls: ['./history-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, FilterServiceComponent, IonCard, IonImg, IonLabel, IonThumbnail, SearchComponent, RouterModule]
})
export class HistoryAdminPage {

  constructor( private router:Router) { }

  clickCard(){
    this.router.navigate(['/admin/recibo']);
  }

}
