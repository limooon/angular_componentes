// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet,RouterLink, RouterLinkActive  } from '@angular/router';
import { ProductoComponent } from './producto/producto'; // <--- Verifica esta ruta
import { usuarios } from './usuarios/usuarios';
import { Servicios } from './servicios/servicios';
import { Nosostros } from './nosostros/nosostros';
import { Block } from './block/block';
import { Inicio } from './inicio/inicio';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,RouterLink,RouterLinkActive ,ProductoComponent, usuarios , Servicios , Nosostros,Block,Inicio], // <--- Aquí debe estar
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent { }
