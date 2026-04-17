import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonImg, IonInput, IonLabel,
  IonMenuButton, IonModal, IonSegment, IonSegmentButton, IonSelect, IonSelectOption, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {FilterServiceComponent} from "../../layouts/filter-service/filter-service.component";
import {SearchComponent} from "../../layouts/search/search.component";
import {Router} from "@angular/router";
import {addIcons} from "ionicons";
import {sendOutline} from "ionicons/icons";
import {Friend as friendService} from "../../services/friend";
import {AuthService} from "../../services/auth.service";
import {interval, of, Subscription, switchMap} from "rxjs";
import {catchError} from "rxjs/operators";

@Component({
  selector: 'app-friends',
  templateUrl: './friends.page.html',
  styleUrls: ['./friends.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, FilterServiceComponent, IonButtons, IonMenuButton, IonButton, IonCard, IonImg, IonLabel, IonThumbnail, SearchComponent, IonSegment, IonSegmentButton, IonModal, IonInput]
})
export class FriendsPage implements OnInit, OnDestroy {

  public friends: any;
  public fRequest: any;

  private refreshSub! : Subscription;

  private nameUser = "";

  public typeReques: string = 'amigos';

  constructor( private router: Router, private as : AuthService, private fService: friendService) {
    addIcons({sendOutline})
  }

  private uId = this.as.getUserId()

  public numDNI = '';

  isAddModalOpen = false;

  ngOnInit() {

    this.cargarDatos();

    this.refreshSub = interval(10000)
      .pipe(
        switchMap(() => {
          if (this.typeReques == 'amigos'){
            if (this.nameUser.trim() === "") {
              return this.fService.getMyListFriendship(Number(this.uId),this.nameUser).pipe(
                catchError(err => {
                  console.error('Error en refresco:', err);
                  return of([]);
                })
              );
            }
            return of(null);
          }
          else {
            if (this.nameUser.trim() === "") {
              return this.fService.getMyRequest(Number(this.uId),this.nameUser).pipe(
                catchError(err => {
                  console.error('Error en refresco:', err);
                  return of([]);
                })
              );
            }
            return of(null);
          }


        })
      ).subscribe({
        next: (data) => {
          if (this.typeReques == 'amigos'){
            if (data) this.friends = data;
          }else {
            if (data) this.fRequest = data;
          }
        }
      });

  }

  cargarDatos() {
    if(this.typeReques == 'amigos'){
      this.fService.getMyListFriendship(Number(this.uId),this.nameUser).subscribe({
        next: (data) => {
          this.friends = data;
        },
        error: (err) => console.error('Error inicial:', err)
      });
    }else {
      this.fService.getMyRequest(Number(this.uId),this.nameUser).subscribe({
        next: (data) => {
          this.fRequest = data;
        },
        error: (err) => {
          console.error('❌ Error cargando solicitudes:', err);
        }
      });
    }

  }

  handleSearch(termino: string) {

    this.nameUser = termino.trim();

    if (this.nameUser === "") {
      this.cargarDatos();
      return;
    }

    if (this.typeReques == 'amigos'){

      this.fService.getMyListFriendship(Number(this.uId),this.nameUser).subscribe({
        next: (data) => {
          this.friends = data;
        },
        error: (err) => {
          console.error('Error en búsqueda:', err);
        }
      });
    }else {
      this.fService.getMyRequest(Number(this.uId), this.nameUser).subscribe({
        next: (data) => {
          this.fRequest = data;
        },
        error: (err) => {
          console.error('❌ Error cargando solicitudes:', err);
        }
      });
    }

  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
    }
  }

  btnAcction( fId: number ) {
    this.router.navigate(['/user/chat',fId,Number(this.uId)]);
  }

  btnAceptar(fId: number) {
    this.fService.updateStatus(fId, Number(this.uId), 'activo').subscribe({
      next: (res: any) => {
        console.log("Respuesta del servidor:", res.message);
        location.reload();
      }
    });
  }

  btnDenegar(fId: number) {
    // Si fId o this.uId son undefined o null, el backend recibirá "undefined" como string
    console.log("Valores enviados:", { emisor: this.uId, receptor: fId });

    this.fService.updateStatus(fId, Number(this.uId), 'denegado').subscribe({
      next: (res: any) => {
        console.log("Respuesta del servidor:", res.message);
      }
    });
  }

  setAddModal(isOpen: boolean) {
    this.isAddModalOpen = isOpen;
  }

  btnAgregarAmigo() {
    // Creamos el objeto que el backend espera (req.body.dni)
    const dataenviar = { dni: this.numDNI };

    this.fService.addFriends(Number(this.uId), dataenviar).subscribe({
      next: (data) => {
        console.log("Solicitud enviada con éxito:", data);
        this.setAddModal(false); // Cierra el modal
        this.numDNI = '';       // Limpia el input
      },
      error: (err) => {
        // Aquí verás el mensaje de "No se encontró el usuario" o "Ya existe la solicitud"
        console.error("Error del servidor:", err.error.message);
      }
    });
  }

  protected readonly Number = Number;
}
