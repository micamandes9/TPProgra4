import { Injectable } from '@angular/core';
import Cancion from '../models/Cancion';

@Injectable({
  providedIn: 'root'
})
export class CancionesService {
  canciones : Array<Cancion>

  constructor() { 
    this.canciones = [{
      id : 1,
      nombre : "Macarena",
      autor : "Maca",
      duracion : 100,
      album : "MacaHIts"
    }]
  }

  agregarCancion(c : Cancion){
    this.canciones.push(c)
  }

  lastId(){
    return this.canciones.length + 1
  }


  getCanciones(){
    return this.canciones
  }

  getCancionByID(id : number){
    return this.canciones.find(c=> c.id === id)
  }
}
