import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { MiPerfilComponent } from './pages/mi-perfil/mi-perfil.component';
import { MiPlaylistComponent } from './pages/mi-playlist/mi-playlist.component';
import { DetalleCancionComponent } from './pages/detalle-cancion/detalle-cancion.component';

export const routes: Routes = [
    {path: "", component : HomeComponent},
    {path: "miPerfil", component : MiPerfilComponent},
    {path: "miPlaylist", component: MiPlaylistComponent},
    {path: "miPlaylist/:idCancion", component: DetalleCancionComponent}
];
