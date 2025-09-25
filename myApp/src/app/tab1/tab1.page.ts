import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton } from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, CommonModule],
})
export class Tab1Page {
  message: string = '';

  constructor() {}

  sayHello() {
    const greetings = [
      'Hello World! 👋',
      '¡Hola Mundo! 🌎',
      'Bonjour le Monde! 🇫🇷',
      'Hallo Welt! 🇩🇪',
      'Ciao Mondo! 🇮🇹',
      'こんにちは世界! 🇯🇵'
    ];
    
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    this.message = randomGreeting;
  }
}
