import {Component, Input} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-message-bubble',
  standalone: true, // <--- Agrega esto
  imports: [CommonModule], // <--- Agrega esto para habilitar ngClass y date pipe
  templateUrl: './message-bubble.component.html',
  styleUrls: ['./message-bubble.component.scss'],
})
export class MessageBubbleComponent {
  @Input() mensaje: any;
  @Input() fecha: any;
  @Input() isMine: boolean = false;
  constructor() { }
}
