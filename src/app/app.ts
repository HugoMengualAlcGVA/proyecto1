import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Practica3 } from "./components/practica3/practica3";
import { Ejercicio2 } from "./components/ejercicio2/ejercicio2";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Practica3, Ejercicio2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto1');
}
