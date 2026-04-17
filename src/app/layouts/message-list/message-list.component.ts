import { Component, Input } from '@angular/core'; // Añadimos Input
import { IonContent } from "@ionic/angular/standalone";
import { CommonModule } from '@angular/common'; // Necesario para el *ngFor
import { MessageBubbleComponent } from "../message-bubble/message-bubble.component";

@Component({
  selector: 'app-message-list',
  templateUrl: './message-list.component.html',
  styleUrls: ['./message-list.component.scss'],
  standalone: true, // Aseguramos que sea standalone
  imports: [
    CommonModule, // ¡No olvides este para el bucle de mensajes!
    IonContent,
    MessageBubbleComponent
  ]
})
export class MessageListComponent {
  // Aquí recibimos la data del chat
  @Input() mensajes: any[] = [];
  @Input() miId!: number;

  constructor() { }
}
