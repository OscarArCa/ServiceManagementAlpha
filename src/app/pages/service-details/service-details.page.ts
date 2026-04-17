import {Component, OnDestroy, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {Service} from "../../services/service";
import {
  IonButton,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonImg, IonInput, IonLabel,
  IonMenuButton, IonModal, IonSelect, IonSelectOption, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {ActivatedRoute, Router} from "@angular/router";
import {addIcons} from "ionicons";
import {returnUpBackOutline} from "ionicons/icons";
import {Report} from "../../services/report";
import {AuthService} from "../../services/auth.service";
import {count, interval, of, startWith, Subscription} from "rxjs";

@Component({
  selector: 'app-service-details',
  templateUrl: './service-details.page.html',
  styleUrls: ['./service-details.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonMenuButton, IonButton, IonCard, IonImg, IonLabel, IonThumbnail, IonSelect, IonSelectOption, IonInput, IonModal]
})
export class ServiceDetailsPage implements OnInit, OnDestroy {

  service: any;
  afiliados: any;
  NumAfiliados: any;
  NumReportes: any;
  pay: any;
  pagar: any = {
    tipoTarjeta: '',
    banco: '',
    numTarjeta: ''
  };
  isOwner: boolean = false;
  buttonBool = false;
  private refreshSub!: Subscription;

  constructor(private router: Router, private route: ActivatedRoute, private idService: Service, private rpt: Report, private au: AuthService) {
    addIcons({returnUpBackOutline})
  }

  public MyId = this.au.getUserId()

  private id = this.route.snapshot.paramMap.get('id');

  public op = this.idService.getRouth()+'';

  isModalOpen = false;



  ngOnInit() {
    this.refreshSub = interval(5000)
      .pipe(
        startWith(0)
      ).subscribe(() => {
        this.isActive();
      });

    if (this.id) {
      this.idService.getServiceById(Number(this.id)).subscribe(data => {
        this.service = data;
        this.checkOwnership();
        this.isActive()
      });

      this.idService.isRealicePay(Number(this.id), Number(this.MyId)).subscribe(data => {
        this.pay = data;
        this.isActive()
      })


      this.idService.getNumAffiliateByService(Number(this.id)).subscribe(data => {
        this.NumAfiliados = data;
      });

      this.idService.getNumReportsByService(Number(this.id)).subscribe(data => {
        this.NumReportes = data;
      });

      this.idService.getAffiliateByService(Number(this.id)).subscribe(data => {
        this.afiliados = data;
      });
    }
  }

  ngOnDestroy() {
    if (this.refreshSub) {
      this.refreshSub.unsubscribe();
    }
  }

  btnReturn() {
    if ((this.idService.getRouth() + "") === "service") {
      this.router.navigate(['/user/services']);
    } else {
      this.router.navigate(['/user/afiliate']);
    }
  }

  btnReport() {
    this.rpt.setReportService(Number(this.MyId), Number(this.id), Number(this.id), 'Mala conducta').subscribe(data => {
      console.log(data);
    })
  }

  checkOwnership() {
    const ownerId = this.service?.usuario?.id;
    const myId = Number(this.MyId);
    this.isOwner = ownerId === myId;
  }

  btnSuspender() {
    this.idService.Suspender(Number(this.id), true).subscribe(data => {
      this.router.navigate(['/user/services']);
      console.log(data);
    });
  }

  btnDisaffiliate() {
    this.idService.disaffiliate(Number(this.id), Number(this.MyId)).subscribe(data => {
      this.router.navigate(['/user/services']);
      console.log(data);
    });
  }

  btnAffiliate() {
    this.idService.setAffiliate(Number(this.id), Number(this.MyId)).subscribe(data => {
      this.router.navigate(['/user/afiliate']);
    });
  }

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  btnPagoRealizado() {
    // 1. Validar que los campos no estén vacíos
    if (!this.pagar.tipoTarjeta || !this.pagar.numTarjeta || !this.pagar.banco) {
      console.warn("Por favor complete todos los campos de pago");
      return;
    }

    // 2. Llamada al servicio
    this.idService.generateVoucher(
      Number(this.MyId),
      this.service.usuario.id,
      this.service.id,
      this.pagar
    ).subscribe({
      next: (data) => {
        this.isActive();

        // Cerramos el modal usando la variable vinculada al [isOpen]
        this.isModalOpen = false;

        // Opcional: Limpiar el objeto de pago para la próxima vez
        this.pagar = { tipoTarjeta: '', banco: '', numTarjeta: '' };
      },
      error: (err) => {
        console.error('❌ Error fatal al generar el voucher:', err);
      }
    });
  }

  isActive() {
    if (this.isOwner) {
      // Si es OWNER: El botón se habilita (false) si el servicio NO está pagado.
      // Se deshabilita (true) si el servicio YA está pagado.
      this.buttonBool = this.service?.pagoRealizado === true || this.service?.pagoRealizado === 1;
    } else {
      // Si NO es owner: El botón se habilita (false) si el afiliado NO ha pagado.
      // Se deshabilita (true) si el afiliado YA pagó.
      this.buttonBool = this.pay?.pagoRealizado === true || this.pay?.pagoRealizado === 1;
    }

    return this.buttonBool;
  }

  protected readonly Service = Service;

  protected readonly Number = Number;
  protected readonly count = count;
}
