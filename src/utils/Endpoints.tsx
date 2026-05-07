const apiURL = process.env.REACT_APP_API_URL;

export const urlPeliculas = `${apiURL}/Pelicula/VerPeliculas`;
export const urlPeliculasPost = `${apiURL}/Pelicula/Agregar`;
export const urlPeliculasPut = `${apiURL}/Pelicula/Editar`;
export const urlPeliculasDelete = `${apiURL}/Pelicula/Eliminar`;

/*
export const urlUsuarios = `${apiURL}/Usuario/VerUsuarios`;
export const urlUsuariosPost = `${apiURL}/Usuario/Agregar`;
export const urlUsuariosPut = `${apiURL}/Usuario/Editar`;
export const urlUsuariosDelete = `${apiURL}/Usuario/Eliminar`;
*/

export const urlUsuarios = "https://localhost:7128/api/Usuario/VerUsuarios";
export const urlUsuariosPost = "https://localhost:7128/api/Usuario/Agregar";
export const urlUsuariosPut = "https://localhost:7128/api/Usuario/Editar";
export const urlUsuariosDelete = "https://localhost:7128/api/Usuario/Eliminar";

export const urlSesiones = "https://localhost:7128/api/Sesion/VerSesiones";
export const urlSesionesPost = "https://localhost:7128/api/Sesion/Registrar";
export const urlSesionesPut = "https://localhost:7128/api/Sesion/Editar";
export const urlSesionesDelete = "https://localhost:7128/api/Sesion/Eliminar";

