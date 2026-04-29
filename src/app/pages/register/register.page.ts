import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonContent, IonIcon,
  IonImg,
  IonInput, IonLabel, IonThumbnail
} from '@ionic/angular/standalone';

import {addIcons} from "ionicons";
import {arrowForwardCircleOutline} from "ionicons/icons";
import {Router, RouterLink} from "@angular/router";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonImg, IonThumbnail, IonInput, IonButton, IonLabel, IonIcon, RouterLink]
})
export class RegisterPage implements OnInit {

  public nombres: string = "";
  public apellidos: string = "";
  public email: string = "";
  public celular: string = "";
  public dni: string = "";
  public password: string = "";

  constructor(private router: Router, private authService: AuthService) {
    addIcons({arrowForwardCircleOutline})
  }

  ngOnInit() {


  }

  OnRegister() {
    if (this.nombres && this.apellidos && this.email && this.celular && this.dni && this.password) {
      this.authService.Register(this.nombres, this.apellidos, this.email, this.celular, this.dni, this.password)
        .subscribe({
          next: (res: any) => {
            // 1. Verificación de seguridad: ¿Vino el ID?
            if (!res.user || res.user.id === undefined || res.user.id === null) {
              console.error("❌ El servidor no envió el ID del usuario correctamente:", res);
              alert("Error crítico: El servidor no asignó un ID.");
              return;
            }

            // 2. Forzado manual (Para asegurar disponibilidad inmediata)
            localStorage.setItem('token', res.token);
            localStorage.setItem('user', JSON.stringify(res.user));

            console.log("✅ Registro exitoso. ID asignado:", res.user.id);

            // 3. Navegación con respiro para el LocalStorage
            setTimeout(() => {
              // Leemos directamente del objeto de respuesta 'res' para evitar latencia de disco
              const ruta = res.user.roles === 'admin' ? '/admin/home' : '/user/home';
              this.router.navigateByUrl(ruta, { replaceUrl: true });
            }, 300);
          },
          error: (err) => {
            console.error("Error en registro:", err);
            alert("No se pudo completar: " + (err.error?.message || "Error de red"));
          }
        });
    } else {
      alert("Por favor, completa todos los campos.");
    }
  }

}
