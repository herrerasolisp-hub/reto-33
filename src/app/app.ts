import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MedirTiempo } from './medir-tiempo.decorator';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  minimo = 1;
  maximo = 100;
  numeroSecreto = 0;
  intentoUsuario: number | null = null;
  mensaje = '';
  intentos = 0;
  juegoTerminado = false;

  constructor() {
    this.iniciarJuego();
  }

  @MedirTiempo()
  iniciarJuego(): void {
    this.numeroSecreto =
      Math.floor(Math.random() * (this.maximo - this.minimo + 1)) + this.minimo;
    this.intentoUsuario = null;
    this.intentos = 0;
    this.juegoTerminado = false;
    this.mensaje = `Estoy pensando en un número entre ${this.minimo} y ${this.maximo}. ¡Intenta adivinarlo!`;
  }

  @MedirTiempo()
  comprobarNumero(): void {
    if (this.juegoTerminado) {
      this.mensaje = 'La partida ya terminó. Pulsa "Reiniciar juego" para jugar otra vez.';
      return;
    }

    if (
      this.intentoUsuario === null ||
      Number.isNaN(this.intentoUsuario) ||
      this.intentoUsuario < this.minimo ||
      this.intentoUsuario > this.maximo
    ) {
      this.mensaje = `Escribe un número válido entre ${this.minimo} y ${this.maximo}.`;
      return;
    }

    this.intentos++;

    if (this.intentoUsuario === this.numeroSecreto) {
      this.mensaje = `¡Correcto! Adivinaste el número ${this.numeroSecreto} en ${this.intentos} intento(s).`;
      this.juegoTerminado = true;
    } else if (this.intentoUsuario < this.numeroSecreto) {
      this.mensaje = 'El número en el que estoy pensando es MAYOR.';
    } else {
      this.mensaje = 'El número en el que estoy pensando es MENOR.';
    }
  }
}