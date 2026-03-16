import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Nosostros } from './nosostros/nosostros';
import { Servicios } from './servicios/servicios';
import { Block } from './block/block';
import { ProductoComponent } from './producto/producto';
import { usuarios } from './usuarios/usuarios';

export const routes: Routes = [

    {
       path: '',
       component:Inicio
    },
    {
       path: 'acerca',
       component:Nosostros
    },
    {
       path: 'servicios',
       component:Servicios
    },
    {
       path: 'block',
       component:Block
    },
    {
       path: 'producto',
       component:ProductoComponent
    },
     {
       path: 'usuarios',
       component:usuarios
    }
];
    
    
