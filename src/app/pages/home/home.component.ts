import { Component } from '@angular/core';
import User from '../../models/User';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  logueado = false;
  user : User
  loginForm : FormGroup
  inputUser : FormControl
  inputContr : FormControl

  constructor(){
   this.inputUser = new FormControl('')
   this.inputContr = new FormControl('')

   this.loginForm = new FormGroup({
    userF : this.inputUser,
    contrF : this.inputContr
   })

   this.user = {
    userName: '',
    contra: ''
   }
  }

  changeLogueado() {
    this.logueado = !this.logueado
  }

  iniciarSesion(){
    this.user.userName = this.inputUser.value
    this.user.contra = this.inputContr.value

    this.loginForm.reset()
    this.changeLogueado()
  }

  cerrarSesion(){
    this.user.userName= ''
    this.user.contra = ''
    this.changeLogueado()
  }
}
