import { Component } from '@angular/core';
import { ARTICULOS } from '../../Modelos/datos';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-practica3',
  imports: [FormsModule],
  templateUrl: './practica3.html',
  styleUrl: './practica3.css'
})
export class Practica3 {
  articulos = ARTICULOS
  articulo = this.articulos[3]
  id = ""

  buscar(){
    let miArticulo=this.articulos.find(a=>a.id==this.id)
    if(miArticulo==undefined){
      alert("No existe mi articulo")
    }else 
      this.articulo=miArticulo
  }

  sumar(){
    this.articulo.unidades++
  }

  restar(){
    if(this.articulo.unidades>0)
    this.articulo.unidades--
  }

  modificar(uds:number){
    if(this.articulo.unidades>0)
    this.articulo.unidades += uds
  }

  verArticulos(){
    
  }
  /*metodo(){
   this.frutas.forEach((a) => console.log(a.nombre+" "+a.precio))

    let miArticulo = this.articulos.find((a, p) => {
      console.log(p)
      return a.nombre == "Galaxy S22"
    } )
    console.log(miArticulo)

  }*/  
}
