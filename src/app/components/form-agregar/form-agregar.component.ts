import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Cancion from '../../models/Cancion';

@Component({
  selector: 'app-form-agregar',
  imports: [ReactiveFormsModule],
  templateUrl: './form-agregar.component.html',
  styleUrl: './form-agregar.component.css'
})
export class FormAgregarComponent {
  inputNombre : FormControl
  inputAutor : FormControl
  inputDuracion : FormControl
  inputAlbum : FormControl
  formCanciones : FormGroup

  cancion = output<Cancion>()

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
  }

  agregarCancion(){
    this.cancion.emit(new Cancion(0,this.inputNombre.value,
                                    this.inputAutor.value,this.inputDuracion.value, this.inputAlbum.value))
}


}
