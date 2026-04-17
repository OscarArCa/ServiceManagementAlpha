import {Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import jsPDF from 'jspdf';
import { Capacitor } from '@capacitor/core'; // <--- Importante
import { Share } from '@capacitor/share';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonContent,
  IonHeader,
  IonImg, IonLabel, IonMenuButton, IonThumbnail,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {ButtonBackComponent} from "../../layouts/button-back/button-back.component";
import {ActivatedRoute, Router} from "@angular/router";
import {Voucher} from "../../services/voucher";

@Component({
  selector: 'app-recibo',
  templateUrl: './recibo.page.html',
  styleUrls: ['./recibo.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, ButtonBackComponent, IonButton, IonButtons, IonCard, IonImg, IonLabel, IonMenuButton, IonThumbnail]
})
export class ReciboPage implements OnInit {

  voucher:any;

  constructor( private router: Router, private route: ActivatedRoute, private idVoucher: Voucher ) { }

  ngOnInit() {
    // 1. Capturamos el ID de la URL
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      // 2. Llamamos al endpoint de detalle
      this.idVoucher.getVoucherById(Number(id)).subscribe(data => {
        this.voucher = data; // 3. ¡Ya tienes toda la info del usuario!
      });
    }
  }

  btnReturn(){
    this.router.navigate(['/user/history']);
  }

  protected readonly Voucher = Voucher;

  // NUEVO MÉTODO: Centraliza el diseño de la boleta
  generarCuerpoPDF(): jsPDF {
    const pdf = new jsPDF('p', 'mm', 'a4');
    const v = this.voucher;
    const marginX = 20;
    let currentY = 20;

    // --- 1. ENCABEZADO CON LOGO ---
    if (v?.service?.logo?.logo) {
      const imgData = `data:${v.service.logo.tipoFormato};base64,${v.service.logo.logo}`;
      pdf.addImage(imgData, 'PNG', marginX, currentY, 22, 22);
    }

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(16);
    pdf.setTextColor(44, 62, 80);
    pdf.text(v?.service?.nombre?.toUpperCase() || 'COMPROBANTE', marginX + 28, currentY + 10);

    pdf.setFontSize(9);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(127, 140, 141);
    pdf.text(`ID Transacción: #VOU-${v?.id || '000'}`, marginX + 28, currentY + 16);

    currentY += 35;
    pdf.setDrawColor(230, 233, 237);
    pdf.line(marginX, currentY, 190, currentY);
    currentY += 10;

    pdf.setFontSize(12);
    pdf.setFont("helvetica", "bold");
    pdf.setTextColor(0, 0, 0);
    pdf.text("DETALLES DE LA TRANSFERENCIA", marginX, currentY);
    currentY += 10;

    const drawRow = (label: string, value: any) => {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(10);
      pdf.text(label, marginX, currentY);
      pdf.setFont("helvetica", "normal");
      const textValue = value ? String(value) : '---';
      pdf.text(textValue, marginX + 60, currentY);
      currentY += 8;
    };

    drawRow("Banco Emisor:", v?.banco);
    const fechaStr = v?.createdAt ? new Date(v.createdAt).toLocaleString() : '---';
    drawRow("Fecha y Hora:", fechaStr);
    drawRow("Remitente:", `${v?.usuario?.nombres || ''} ${v?.usuario?.apellidos || ''}`);
    drawRow("Beneficiario:", `${v?.service?.usuario?.nombres || ''} ${v?.service?.usuario?.apellidos || ''}`);
    drawRow("Concepto:", v?.service?.naturalezaPago);
    drawRow("Modalidad:", v?.service?.modalidadPago);
    drawRow("Periodo:", v?.service?.periodoPago);

    currentY += 5;
    pdf.line(marginX, currentY, 190, currentY);
    currentY += 12;

    pdf.setFillColor(248, 249, 250);
    pdf.rect(marginX, currentY, 170, 28, 'F');

    currentY += 10;
    pdf.setFontSize(11);
    pdf.text("COMISIÓN DE SERVICIO:", marginX + 5, currentY);
    pdf.text(`S/. ${v?.comision || '0.00'}`, 185, currentY, { align: 'right' });

    currentY += 10;
    pdf.setFontSize(13);
    pdf.setFont("helvetica", "bold");
    pdf.text("TOTAL TRANSFERIDO:", marginX + 5, currentY);
    pdf.setTextColor(39, 174, 96);
    pdf.text(`S/. ${v?.monto}`, 185, currentY, { align: 'right' });

    pdf.setFontSize(8);
    pdf.setFont("helvetica", "normal");
    pdf.setTextColor(149, 165, 166);
    pdf.text("Este documento es un comprobante electrónico generado automáticamente.", 105, 285, { align: 'center' });

    return pdf; // Retornamos el objeto PDF listo
  }

  async descargarPDF() {
    try {
      const pdf = this.generarCuerpoPDF();
      pdf.save(`Recibo_${this.voucher?.id}.pdf`);
    } catch (err) {
      console.error("Error al descargar:", err);
    }
  }

  async compartirRecibo() {
    const v = this.voucher;
    const isNative = Capacitor.isNativePlatform();

    if (isNative) {
      // --- COMPORTAMIENTO EN CELULAR (Android/iOS) ---
      try {
        const pdf = this.generarCuerpoPDF();
        const pdfBase64 = pdf.output('datauristring');

        await Share.share({
          title: `Recibo ${v?.service?.nombre}`,
          text: `Hola, te envío mi comprobante de pago por S/. ${v?.monto}`,
          url: pdfBase64, // Aquí sí funciona porque Capacitor lo convierte en archivo real
          dialogTitle: 'Enviar por:',
        });
      } catch (error) {
        console.error('Error al compartir en móvil:', error);
      }
    } else {
      // --- COMPORTAMIENTO EN WEB (PC/Laptop) ---
      // Aquí NO generamos el PDF para evitar que se descargue solo.
      // Solo compartimos un texto con el resumen del pago.
      try {
        await Share.share({
          title: `Recibo de Pago - ${v?.service?.nombre}`,
          text: `Comprobante de pago realizado.\nServicio: ${v?.service?.nombre}\nMonto: S/. ${v?.monto}\nID: ${v?.id}`,
          // No enviamos URL ni Base64 para evitar el error de "Invalid URL"
        });
      } catch (error) {
        // Si el navegador bloquea el compartir incluso en texto (por no ser HTTPS)
        console.log("El navegador bloqueó el menú de compartir. Copia el texto manualmente.");
      }
    }
  }
}
