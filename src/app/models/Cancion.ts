export default class Cancion{
    id : number
    nombre : string
    autor : string
    duracion : number
    album : string

    constructor(id: number,nombre: string, autor: string, duracion: number, album: string){
        this.id = id,
        this.nombre = nombre,
        this.autor = autor,
        this.duracion = duracion,
        this.album = album
    }
}