import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons, IonCard,
  IonContent,
  IonHeader, IonImg,
  IonLabel,
  IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {ActivatedRoute, Router} from "@angular/router";
import {Report} from "../../services/report";
import {AuthService} from "../../services/auth.service";
import {Message} from "../../services/message";

@Component({
  selector: 'app-report-details-admin',
  templateUrl: './report-details-admin.page.html',
  styleUrls: ['./report-details-admin.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButtons, IonMenuButton, IonLabel, IonCard, IonImg, IonThumbnail, IonButton]
})
export class ReportDetailsAdminPage implements OnInit {

  report:any;
  numReport:any;

  mensaje: string = '';

  constructor( private router:Router, private route: ActivatedRoute, private idReport: Report, private au: AuthService, private msg: Message) { }

  ngOnInit() {
    // 1. Capturamos el ID de la URL
    const id = this.route.snapshot.paramMap.get('id');
    const userId = history.state.reportadoId;

    if (id) {
      // 2. Llamamos al endpoint de detalle
      this.idReport.getReportById(Number(id)).subscribe(data => {
        this.report = data; // 3. ¡Ya tienes toda la info del usuario!
      });

      this.idReport.getNumReportsByUser(Number(userId)).subscribe(data => {
        this.numReport = data;
      });
    }

  }

  btnReturn(){
    this.router.navigate(['/admin/reports']);
  }

  btnAnunciar(){
    const reportadoId = Number(history.state.reportadoId);

    if (isNaN(reportadoId)) {
      console.error("reportadoId inválido:", history.state.reportadoId);
    }

    if (this.report.tipo === 'servicio'){
      this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
        'Estimado '+ this.report.denunciado.nombres + ', se le informa que ha sido reportado por mala praxis en un servicio.'
      ).subscribe(data => {
      });

      this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
        'Servicio: ' + this.report.servicio.nombre+'.').subscribe(data => {
      });
    }else {
      this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
        'Estimado '+ this.report.denunciado.nombres + ', se le informa que ha sido reportado.'
      ).subscribe(data => {
      });
    }

    this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
      'Reportado: ' + this.report.denunciado.nombres + ' ' + this.report.denunciado.apellidos+'.').subscribe(data => {
    });

    this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
      'Denunciante: ' +this.report.denunciante.nombres+ ' ' + this.report.denunciante.apellidos+'.').subscribe(data => {
    });

    this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
      'Motivo: ' + this.report.motivo+'.').subscribe(data => {
    });

    this.msg.setMessage(Number(this.au.getUserId()),reportadoId,
      'El periodo de espera para darnos su version de los hechos son de 24h, despues de este periodo su cuenta sera sancionada.').subscribe(data => {
    });

    this.router.navigate(['/admin/chat/'+ this.au.getUserId() +'/'+history.state.reportadoId]);
  }

  btnResolver(){
    this.idReport.resuelto(this.report.id).subscribe(data => {
      console.log(data);
    })
  }

  protected readonly Report = Report;

}
