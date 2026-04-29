import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons, IonCard, IonCardHeader,
  IonContent,
  IonHeader, IonImg, IonInput, IonItem, IonLabel, IonList,
  IonMenuButton, IonSelect, IonSelectOption, IonTextarea, IonThumbnail,
  IonTitle, IonToggle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {Router} from "@angular/router";
import {Service} from "../../services/service";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-add-service',
  templateUrl: './add-service.page.html',
  styleUrls: ['./add-service.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton, ButtonBackComponent, IonCard, IonCardHeader, IonSelect, IonSelectOption, IonInput, IonTextarea, IonToggle, IonThumbnail, IonImg, IonButton, IonLabel]
})



export class AddServicePage implements OnInit {

  selectedLogo : number = 0;

  Categorias: any[] = [];
  SubCategorias: any[] = [];
  logos: any[] = [];

  categoria: string = "";
  subCategoria: string = "";

  sVisible: boolean = true;
  vVisible: string = "";

  sNaturaleza: boolean = true;
  vNaturaleza: string = "";

  sModalidad: boolean = true;
  vModalidad: string = "";

  sReparticion: boolean = true;
  vReparticion: string = "";

  Nombre: string = "";
  Descrip: string = "";
  Costo: number = 0;
  Periodo: number = 0;
  Porcentaje: number = 0;

  constructor(private router: Router, private srv: Service, private authService: AuthService) {}

  ngOnInit() {

    this.srv.getLogoCategori().subscribe(data => {
      this.Categorias = data;
    });

  }

  btnReturn(){
    this.router.navigate(['/user/services']);
  }

  loadSubCategorias(){

    if(!this.categoria){
      this.SubCategorias = [];
      return;
    }

    this.srv.getLogoSubCategori(this.categoria).subscribe(data => {
      console.log("subcategorias:", data);
      this.SubCategorias = data;
    });

  }

  loadLogos(){

    if(!this.categoria || !this.subCategoria){
      this.logos = [];
      return;
    }

    this.srv.getLogoByCategories(this.categoria, this.subCategoria).subscribe(data => {
      console.log("logos:", data);
      this.logos = data;
    });

  }

  visibleValue(){
    if (this.sVisible){
      this.vVisible = "publico";
      return this.vVisible;
    }else {
      this.vVisible = "privado";
      return this.vVisible;

    }
  }

  naturalezaValue(){
    if (this.sNaturaleza){
      this.vNaturaleza = "estatica";
      return this.vNaturaleza;
    }else {
      this.vNaturaleza = "variable";
      return this.vNaturaleza;
    }
  }

  modalidadValue(){
    if (this.sModalidad){
      this.vModalidad = "por periodos";
      return this.vModalidad;
    }else {
      this.vModalidad = "fecha fija";
      return this.vModalidad;
    }
  }

  reparticionValue(){
    if (this.sReparticion){
      this.vReparticion = "equitativa";
      return this.vReparticion;
    }else {
      this.vReparticion = "porcentual";
      return this.vReparticion;
    }
  }

  saveLogoId(id: number){
    this.selectedLogo = id;
    console.log(this.selectedLogo);
  }

  createService() {

    // 🔒 Validaciones
    if (!this.Nombre || !this.Costo || !this.Periodo || !this.selectedLogo) {
      console.log("Faltan campos obligatorios");
      return;
    }

    const data = {
      idUser: this.authService.getUserId(),
      idLogo: this.selectedLogo,
      nombre: this.Nombre,
      descripcion: this.Descrip || "", // opcional
      costoServicio: this.Costo,

      naturalezaPago: this.naturalezaValue(),
      modalidadPago: this.modalidadValue(),
      periodoPago: this.Periodo,
      reparticionPago: this.reparticionValue(),
      porcentaje: this.Porcentaje || 0, // opcional
      visibilidad: this.visibleValue()
    };

    this.srv.createService(data).subscribe({
      next: (res) => {
        console.log("Servicio creado:", res);
        this.router.navigate(['/user/services']);
      },
      error: (err) => {
        console.error("Error al crear servicio:", err);
      }
    });
  }
}
