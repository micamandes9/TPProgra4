import { Component, Input } from '@angular/core';
import Cancion from '../../models/Cancion';
import { RouterLink } from "../../../../node_modules/@angular/router/router_module.d-Bx9ArA6K";

@Component({
  selector: 'app-cancion',
  imports: [RouterLink],
  templateUrl: './cancion.component.html',
  styleUrl: './cancion.component.css'
})
export class CancionComponent {
  @Input()
  cancion : Cancion = new Cancion(0,'','',0,'')
}
