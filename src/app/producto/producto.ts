// src/app/producto/producto.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-producto',
  standalone: true, // <--- MUY IMPORTANTE: Esto permite usarlo en otros componentes
  imports: [],
  templateUrl: './producto.html', // <--- Asegúrate que el archivo se llame así
  styleUrl: './producto.css'     // <--- Asegúrate que el archivo se llame así
})
export class ProductoComponent { }
