import { Component, Input } from '@angular/core';
import Cancion from '../../models/Cancion';

@Component({
  selector: 'app-cancion',
  imports: [],
  templateUrl: './cancion.component.html',
  styleUrl: './cancion.component.css'
})
export class CancionComponent {
  @Input()
  cancion : Cancion = new Cancion(0,'','',0,'')
}
