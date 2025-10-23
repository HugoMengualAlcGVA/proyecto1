import { Component } from '@angular/core';
import { ARTICULOS } from '../../Modelos/datos';
import { Router } from '@angular/router';

@Component({
  selector: 'app-ejercicio2',
  imports: [],
  templateUrl: './ejercicio2.html',
  styleUrl: './ejercicio2.css'
})
export class Ejercicio2 {
  articulos = ARTICULOS
  categorias: String[] = []

  constructor( private router: Router ) {}

  findCategorias(){
    this.articulos.forEach(element => {
      if(this.categorias.findIndex( (i) => i == element.categoria) != -1){
        this.categorias.push(element.categoria);
      }
    });

    console.log(this.articulos);
    
    console.log(this.categorias);
  }

  volverInicio(){
    this.router.navigate(['']);
  }
}
