export interface UsuarioModel {
    nombre: string;
}

export interface UsuarioDTO {
    idUsuario: number;
    nombre: string;
    apellidoPaterno: string;
    apellidoMaterno: string;
    telefono: number;
    correo: string;
    estado: number;
    idRol: number;
    

}