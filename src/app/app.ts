import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./components/navbar/navbar";
import { Practica3 } from "./components/practica3/practica3";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Practica3],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proyecto1');
}
