import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Cancion from '../../models/Cancion';
import { CancionComponent } from "../../components/cancion/cancion.component";
import { FormAgregarComponent } from "../../components/form-agregar/form-agregar.component";

@Component({
  selector: 'app-mi-playlist',
  imports: [ReactiveFormsModule, CancionComponent, FormAgregarComponent],
  templateUrl: './mi-playlist.component.html',
  styleUrl: './mi-playlist.component.css'
})
export class MiPlaylistComponent {
  canciones : Array<Cancion>

  inputNombre : FormControl
  inputAutor : FormControl
  inputDuracion : FormControl
  inputAlbum : FormControl
  formCanciones : FormGroup

  constructor(){
    this.inputNombre = new FormControl('', [Validators.required, Validators.maxLength(50),Validators.minLength(1)])
    this.inputAutor = new FormControl('', [Validators.required, Validators.maxLength(50),Validators.minLength(1)])
    this.inputDuracion = new FormControl('', [Validators.max(10), Validators.min(1), Validators.required])
    this.inputAlbum = new FormControl('', [Validators.required, Validators.maxLength(50),Validators.minLength(1)])
    this.formCanciones = new FormGroup({
      nombreF : this.inputNombre,
      autorF : this.inputAutor,
      duracionF : this.inputDuracion,
      albumF : this.inputAlbum
    })

    this.canciones = []
  }

  recibirCancion(c : Cancion){
    c.id = this.canciones.length + 1
    this.canciones.push(c)
  }
}
