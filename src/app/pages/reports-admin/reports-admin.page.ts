import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader, IonLabel,
  IonMenuButton,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";

@Component({
  selector: 'app-reports-admin',
  templateUrl: './reports-admin.page.html',
  styleUrls: ['./reports-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, SearchComponent, IonCard, IonLabel, IonButton]
})
export class ReportsAdminPage {

  constructor( private router:Router) { }

  btnClick(){
    this.router.navigate(['/admin/report-details']);
  }

}
