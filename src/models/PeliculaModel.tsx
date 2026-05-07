export interface PeliculaModel {
    nombre: string;
}

export interface PeliculaDTO {
    idPelicula: number;
    titulo: string;
    director: string;
    duracion: number;
    resumen: string;
    poster: string;
    precioRecaudacion: number;
    anioEstreno: number;
    estado: number;
    

}