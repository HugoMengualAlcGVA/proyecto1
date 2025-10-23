import { Routes } from '@angular/router';
import { Practica3 } from './components/practica3/practica3';
import { Ejercicio2 } from './components/ejercicio2/ejercicio2';
import { ErrorComponent } from './components/error-component/error-component';

export const routes: Routes = [
    {path: '', component: Practica3},
    {path: 'cards', component: Practica3},
    {path: 'ej2', component: Ejercicio2},
    {path: '**', component: ErrorComponent}
];
