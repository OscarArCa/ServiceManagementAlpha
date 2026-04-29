import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonIcon,
  IonImg, IonInput, IonItem,
  IonLabel, IonList, IonMenuButton, IonSelect, IonSelectOption, IonText,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {addIcons} from "ionicons";
import {pencilOutline, saveOutline, ribbonOutline, locationOutline, mailOutline, phonePortraitOutline, idCardOutline, calendarOutline} from "ionicons/icons";
import {User} from "../../services/user";
import {AuthService} from "../../services/auth.service";
import {Dashboard} from "../../services/dashboard";
import {NotificationsComponent} from "../../layouts/notifications/notifications.component";
import {Profile} from "../../services/profile";

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonAvatar, IonImg, IonLabel, IonIcon, IonCard, IonInput, IonButtons, IonMenuButton, NotificationsComponent, IonSelectOption, IonSelect, IonItem, IonList]
})
export class ProfilePage implements OnInit {

  editModeOne: boolean = false;
  editModeTwo: boolean = false;

  userModel: any;
  dsModel: any;

  Country: any[] = [];
  Region: any[] = [];
  Province: any[] = [];
  District: any[] = [];

  email: string = "";
  celular: string = "";
  fechNac: string = "";

  pais: number | null = null;
  region: number | null = null;
  provincia: number | null = null;
  distrito: number | null = null;
  direccion: string = "";

  fotoPerfil: string = './../assets/Logo.png';

  iconNameData: string = 'pencil-outline';
  iconNameLocation: string = 'pencil-outline';

  constructor(
    private user: User,
    private authService: AuthService,
    private ds: Dashboard,
    private profileService: Profile
  ) {
    addIcons({
      pencilOutline,
      saveOutline,
      ribbonOutline,
      locationOutline,
      mailOutline,
      phonePortraitOutline,
      idCardOutline,
      calendarOutline
    });
  }

  ngOnInit() {

    const userId = Number(this.authService.getUserId());

    this.user.getUserById(userId).subscribe({
      next: data => {

        this.userModel = data;

        this.email = String(data.email ?? "");
        this.celular = String(data.celular ?? "");

        this.fechNac = data.fechaNacimiento
          ? new Date(data.fechaNacimiento).toISOString().split('T')[0]
          : "";

        // 🔹 CARGAR UBICACION SI EXISTE
        if (data.ubicacion) {

          this.direccion = data.ubicacion.direccion ?? "";

          this.distrito = data.ubicacion.distrito?.id ?? null;
          this.provincia = data.ubicacion.distrito?.provincia?.id ?? null;
          this.region = data.ubicacion.distrito?.provincia?.region?.id ?? null;
          this.pais = data.ubicacion.distrito?.provincia?.region?.pais?.id ?? null;

          // cargar selects encadenados
          if (this.pais) this.loadRegions();
          if (this.region) this.loadProvinces();
          if (this.provincia) this.loadDistricts();

        }

      }
    });

    this.ds.getDashboardUser(userId).subscribe({
      next: data => {
        this.dsModel = data;
      }
    });

    // cargar países
    this.profileService.getCountry().subscribe({
      next: data => {
        this.Country = data;
      }
    });

  }

  loadRegions() {

    if (!this.pais) return;

    this.profileService.getRegion(this.pais).subscribe({
      next: data => {
        this.Region = data;
      }
    });

  }

  loadProvinces() {

    if (!this.region) return;

    this.profileService.getProvincia(this.region).subscribe({
      next: data => {
        this.Province = data;
      }
    });

  }

  loadDistricts() {

    if (!this.provincia) return;

    this.profileService.getDistrito(this.provincia).subscribe({
      next: data => {
        this.District = data;
      }
    });

  }

  onFileSelected(event: any) {

    const file = event.target.files[0];

    if (!file) return;

    if (file.type.split('/')[0] !== 'image') {
      console.error('El archivo no es una imagen');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      this.fotoPerfil = reader.result as string;
    };

    reader.readAsDataURL(file);

    const id = Number(this.authService.getUserId());

    this.profileService.updatePhoto(id, file).subscribe({
      next: () => {
        window.location.reload();
      },
      error: err => console.error(err)
    });

  }

  OnEditMyData() {

    if (!this.editModeOne && !this.editModeTwo) {
      this.editModeOne = true;
      this.iconNameData = 'save-outline';
      return;
    }

    if (this.editModeOne && !this.editModeTwo) {

      if (
        String(this.email ?? "").trim() !== "" &&
        String(this.celular ?? "").trim() !== "" &&
        this.fechNac
      ) {

        const userId = Number(this.authService.getUserId());

        this.profileService.editData(userId, {
          email: this.email,
          celular: this.celular,
          fechNac: this.fechNac
        }).subscribe({

          next: () => {
            window.location.reload();
          },

          error: err => console.error(err)

        });

      }

      this.editModeOne = false;
      this.iconNameData = 'pencil-outline';
    }
  }

  OnEditMyLocation() {

    if (!this.editModeTwo && !this.editModeOne) {
      this.editModeTwo = true;
      this.iconNameLocation = 'save-outline';
      return;
    }

    if (this.editModeTwo && !this.editModeOne) {

      if (this.pais && this.region && this.provincia && this.distrito) {

        const payload = {
          userId: Number(this.authService.getUserId()),
          direccion: this.direccion,
          distritoId: this.distrito
        };

        console.log("DATOS QUE SE ENVÍAN:", payload);

        this.profileService.editLocation(payload).subscribe({

          next: (res) => {

            console.log("RESPUESTA DEL SERVER:", res);

            this.editModeTwo = false;
            this.iconNameLocation = 'pencil-outline';

            window.location.reload();

          },

          error: err => console.error(err)

        });

      }

    }

  }

}
