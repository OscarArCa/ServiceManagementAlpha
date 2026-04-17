import {Component, Input, OnInit} from '@angular/core';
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
import {AuthService} from "../../services/auth.service";
import {User} from "../../services/user";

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


export class MainLayoutComponent implements OnInit{

  u:any;
  public rutaPerfil="";

  constructor( private as: AuthService, private user: User) {
    addIcons({homeOutline, peopleOutline, settingsOutline});
  }

  private uId = this.as.getUserId();

  ngOnInit(){

    this.user.getUserById(Number(this.uId)).subscribe({
      next: (data) => {
        console.log('✅ Datos recibidos del Backend:', data);
        this.u = data;

        if (this.u.length === 0) {
          console.warn('⚠️ El array llegó vacío. Revisa tu tabla en MySQL.');
        }
      },
      error: (err) => {
        console.error('❌ Error fatal en la comunicación:', err);
        if (err.status === 0) {
          console.error('Posible problema de CORS o Servidor Apagado.');
        }
      }
    });
  }

  MyRol(){
    if(this.as.getUserRol() === 'admin'){
      return 'admin';
    }else {
      return 'user';
    }
  }
}
