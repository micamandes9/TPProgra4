import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CancionesService } from '../../service/canciones.service';
import Cancion from '../../models/Cancion';

@Component({
  selector: 'app-detalle-cancion',
  imports: [],
  templateUrl: './detalle-cancion.component.html',
  styleUrl: './detalle-cancion.component.css'
})
export class DetalleCancionComponent {
  cancionEncontrada ?: Cancion

    constructor(private route : ActivatedRoute, private cService : CancionesService){
        const cancionId = route.snapshot.params["idCancion"]
        this.cancionEncontrada = cService.getCancionByID(cancionId)
    }
}
