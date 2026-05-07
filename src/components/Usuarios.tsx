import { Button, Container, Modal, ModalBody, ModalFooter, ModalHeader, Nav, Navbar, NavDropdown, Table } from "react-bootstrap";
import { Link } from "react-router";
import { UsuarioDTO } from "../models/UsuarioModel";
import { useEffect, useState } from "react";
import axios from "axios";
import { urlUsuarios, urlUsuariosDelete, urlUsuariosPost, urlUsuariosPut } from "../utils/Endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import Confirmar from "../utils/Confirmar";
import Form from 'react-bootstrap/Form';


export default function Usuarios() {

    const [data, setData] = useState<UsuarioDTO[]>([]);
    const [modalAgregar, setModalAgregar] = useState(false);
    const [modalEditar, setModalEditar] = useState(false);

    //Ver Usuarios
    const peticionesGet = async () => {
        await axios
            .get(urlUsuarios)
            .then((response) => {
                setData(response.data);
                console.log("DATOS GET:", response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };


    const abrirCerrarModalAgregar = () => {
        setModalAgregar(!modalAgregar);
    };

    const abrirCerrarModalEditar = () => {
        setModalEditar(!modalEditar);
    };

    const [gestorSeleccionado, setGestorSeleccionado] = useState({
        idUsuario: 0,
        nombre: "",
        apellidoPaterno: "",
        apellidoMaterno: 0,
        telefono: 0,
        correo: "",
        idRol: 0,
        estado: 1,
    });


    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setGestorSeleccionado((prevState: any) => ({
            ...prevState,
            [name]: (name === "idRol" || name === "estado" || name === "idUsuario")
                ? Number(value)
                : value,
        }));
    };


    const peticionesPost = async () => {
        const usuarioFinal = {
            nombre: gestorSeleccionado.nombre,
            apellidoPaterno: gestorSeleccionado.apellidoPaterno,
            apellidoMaterno: gestorSeleccionado.apellidoMaterno,
            telefono: String(gestorSeleccionado.telefono),
            correo: gestorSeleccionado.correo,
            idRol: Number(gestorSeleccionado.idRol),
            estado: 1
        };

        console.log("Dirección de envío:", urlUsuariosPost);

        try {
            const response = await axios.post(urlUsuariosPost, usuarioFinal);
            console.log("¡Éxito! Servidor respondió:", response.data);
            abrirCerrarModalAgregar();
            peticionesGet(); // Recarga la tabla para ver al nuevo usuario
        } catch (error: any) {
            // Si vuelve a fallar, esto nos dirá exactamente qué campo falta
            console.error("Error del servidor:", error.response?.data || error.message);
        }
    };

    const peticionesPut = async () => {
        const usuarioAEnviar = {
            idUsuario: Number(gestorSeleccionado.idUsuario),
            nombre: gestorSeleccionado.nombre,
            apellidoPaterno: gestorSeleccionado.apellidoPaterno,
            apellidoMaterno: gestorSeleccionado.apellidoMaterno,
            telefono: String(gestorSeleccionado.telefono),
            correo: gestorSeleccionado.correo,
            estado: Number(gestorSeleccionado.estado),
            idRol: Number(gestorSeleccionado.idRol), // Enviamos el número (1 o 2)
            idRolNavigation: null // Evitamos que el validador de C# se queje
        };
    
        await axios
            .put(`${urlUsuariosPut}/${usuarioAEnviar.idUsuario}`, usuarioAEnviar)
            .then((response) => {
                alert("Usuario actualizado");
                abrirCerrarModalEditar();
                peticionesGet();
            })
            .catch((error) => {
                console.error("Error detallado:", error.response?.data);
            });
    };


    const seleccionarGestor = (gestor: any, caso: any) => {
        console.log("OBJETO EDITAR:", gestor);
        setGestorSeleccionado(gestor);
        caso === "Editar" && abrirCerrarModalEditar();
    };

    useEffect(() => {
        peticionesGet();
    }, []);

    async function borrar(idUsuario: number) {
        try {
            console.log("BORRANDO ID:", idUsuario);
            const response = await axios.delete(`${urlUsuariosDelete}/${idUsuario}`);
            console.log("RESPUESTA DELETE:", response.data);
            peticionesGet();
        } catch (error) {
            console.log("ERROR AL BORRAR:", error);
        }
    }
    return (
        <>
            <Navbar bg="dark" variant="dark">
                <Container fluid>
                    <Navbar.Brand as={Link} to="/dashboard">
                        PELÍCULAS Y SERIES
                    </Navbar.Brand>

                    <Nav className="ms-auto">
                        <NavDropdown title="Administrador" align="end">
                            <NavDropdown.Item as={Link} to="/">
                                Cerrar Sesión
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Container>
            </Navbar>

            <br />

            <Container className="container-fluid">
                <h1 className="text-center">Usuarios</h1>
                <section>
                    <button
                        onClick={() => abrirCerrarModalAgregar()}
                        className="btn btn-primary"
                    >
                        <span>
                            <FontAwesomeIcon icon={faPlus} />
                        </span>
                        &nbsp; Agregar
                    </button>
                </section>
                <br />
                <br />
                <Table striped size="sm" className="table table-hover">
                    <thead>
                        <tr>
                            <th className="text-center">#</th>
                            <th className="text-center">Nombre</th>
                            <th className="text-center">Apellido Paterno</th>
                            <th className="text-center">Apellido Materno</th>
                            <th className="text-center">Telefono</th>
                            <th className="text-center">Correo</th>
                            <th className="text-center">Rol</th>
                            <th className="text-center">Editar</th>
                            <th className="text-center">Eliminar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((gestor, pos) => (
                            <tr key={gestor.idUsuario}>
                                <td className="text-center">{gestor.idUsuario}</td>
                                <td className="text-center">{gestor.nombre}</td>
                                <td className="text-center">{gestor.apellidoPaterno}</td>
                                <td className="text-center">{gestor.apellidoMaterno}</td>
                                <td className="text-center">{gestor.telefono}</td>
                                <td className="text-center">{gestor.correo}</td>
                                <td className="text-center">
                                    {gestor.idRol === 1 ? "Administrador" : gestor.idRol === 2 ? "Cliente" : "Sin Rol"}
                                </td>
                                <td className="text-center">
                                    <Button
                                        className="btn btn-warning"
                                        onClick={() => seleccionarGestor(gestor, "Editar")}
                                    >
                                        <FontAwesomeIcon icon={faPencil} />
                                    </Button>
                                </td>
                                <td className="text-center">
                                    <Button
                                        className="btn btn-danger"
                                        onClick={() => Confirmar(() => borrar(gestor.idUsuario))}
                                    >
                                        <FontAwesomeIcon icon={faTrash} />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>

            <Modal show={modalAgregar}>
                <ModalHeader>Agregar Usuario</ModalHeader>
                <ModalBody>
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="nombre"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="director">Apellido Paterno</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="apellidoPaterno"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="apellidoMaterno">Apellido Materno</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="apellidoMaterno"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="resumen">Telefono</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="telefono"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="poster">Correo</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="correo"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Rol</label>
                        <Form.Select
                            name="idRol"
                            onChange={handleChange}
                            value={gestorSeleccionado.idRol}
                        >
                            <option value={0}>Selecciona</option>
                            <option value={1}>Administrador</option>
                            <option value={2}>Cliente</option>
                        </Form.Select>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <button
                        className="btn btn-danger"
                        onClick={() => abrirCerrarModalAgregar()}
                    >
                        Cancelar
                    </button>
                    <button className="btn btn-primary" onClick={() => peticionesPost()}>
                        Guardar
                    </button>
                </ModalFooter>
            </Modal>

            <Modal show={modalEditar}>
                <ModalHeader>Editar Usuario</ModalHeader>
                <ModalBody>
                    <div className="form-group">
                        <label htmlFor="nombre">Nombre</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="nombre"
                            onChange={handleChange}
                            value={gestorSeleccionado.nombre}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="apellidoPaterno">Apellido Paterno</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="apellidoPaterno"
                            onChange={handleChange}
                            value={gestorSeleccionado.apellidoPaterno}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="apellidoMaterno">Apellido Materno</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="apellidoMaterno"
                            onChange={handleChange}
                            value={gestorSeleccionado.apellidoMaterno}
                        />
                    </div>


                    <div className="form-group">
                        <label htmlFor="telefono">Telefono</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="telefono"
                            onChange={handleChange}
                            value={gestorSeleccionado.telefono}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="correo">Correo</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="correo"
                            onChange={handleChange}
                            value={gestorSeleccionado.correo}
                        />
                    </div>
                    <div className="form-group">
                        <label>Rol</label>
                        <Form.Select
                            name="idRol"
                            onChange={handleChange}
                            value={gestorSeleccionado.idRol} 
                        >
                            <option value={1}>Administrador</option>
                            <option value={2}>Cliente</option>
                        </Form.Select>
                    </div>
                </ModalBody>
                <ModalFooter>
                    <button
                        className="btn btn-danger"
                        onClick={() => abrirCerrarModalEditar()}
                    >
                        Cancelar
                    </button>
                    <button className="btn btn-primary" onClick={() => peticionesPut()}>
                        Guardar
                    </button>
                </ModalFooter>
            </Modal>



        </>
    );
}