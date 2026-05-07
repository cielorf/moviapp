import { Button, Container, Modal, ModalBody, ModalFooter, ModalHeader, Nav, Navbar, NavDropdown, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { SesionDTO } from "../models/SesionModel";
import { useEffect, useState } from "react";
import axios from "axios";
import { urlSesiones, urlSesionesPost, urlSesionesPut, urlSesionesDelete, urlUsuarios } from "../utils/Endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import Confirmar from "../utils/Confirmar";
import Form from 'react-bootstrap/Form';

interface Usuario {
    idUsuario: number;
    nombre: string;
    apellidoPaterno: string;
}

export default function Sesiones() {
    const [data, setData] = useState<SesionDTO[]>([]);
    const [listaUsuarios, setListaUsuarios] = useState<Usuario[]>([]);
    const [modalAgregar, setModalAgregar] = useState(false);
    const [modalEditar, setModalEditar] = useState(false);

    const [gestorSeleccionado, setGestorSeleccionado] = useState<any>({
        idSesion: 0,
        nickname: '',
        contraseña: '',
        idUsuario: 0
    });

    const abrirCerrarModalAgregar = () => setModalAgregar(!modalAgregar);
    const abrirCerrarModalEditar = () => setModalEditar(!modalEditar);

    const peticionesGet = async () => {
        try {
            const response = await axios.get(urlSesiones);
            setData(response.data);
        } catch (error) {
            console.error("Error al obtener sesiones:", error);
        }
    };

    const obtenerUsuarios = async () => {
        try {
            const response = await axios.get(urlUsuarios);
            setListaUsuarios(response.data);
        } catch (error) {
            console.error("Error al obtener usuarios:", error);
        }
    };

    useEffect(() => {
        peticionesGet();
        obtenerUsuarios();
    }, []);

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setGestorSeleccionado((prevState: any) => ({
            ...prevState,
            [name]: (name === "idSesion" || name === "idUsuario")
                ? Number(value)
                : value,
        }));
    };

    const peticionesPost = async () => {
        const objetoEnviar = {
            nickname: gestorSeleccionado.nickname,
            contraseña: gestorSeleccionado.contraseña,
            idUsuario: Number(gestorSeleccionado.idUsuario)
        };

        try {
            await axios.post(urlSesionesPost, objetoEnviar);
            abrirCerrarModalAgregar();
            peticionesGet();
        } catch (error: any) {
            console.error("Error en POST:", error.response?.data);
        }
    };

    const peticionesPut = async () => {
        const id = gestorSeleccionado.idSesion;

        const objetoEnviar = {
            idSesion: Number(id),
            nickname: gestorSeleccionado.nickname,
            contraseña: gestorSeleccionado.contraseña,
            idUsuario: Number(gestorSeleccionado.idUsuario),
            idUsuarioNavigation: null
        };

        try {

            const response = await axios.put(`${urlSesionesPut}/${id}`, objetoEnviar);

            console.log("Actualización exitosa:", response.data);
            alert("Sesión actualizada correctamente");

            abrirCerrarModalEditar();
            peticionesGet(); // Recargar la tabla
        } catch (error: any) {
            console.error("Error al actualizar:", error.response?.data || error.message);
            alert("Error al actualizar: " + (error.response?.data || "Servidor no disponible"));
        }
    };

    async function borrar(idSesion: number) {
        try {
            console.log("BORRANDO ID:", idSesion);
            const response = await axios.delete(`${urlSesionesDelete}/${idSesion}`);
            console.log("RESPUESTA DELETE:", response.data);
            peticionesGet();
        } catch (error) {
            console.log("ERROR AL BORRAR:", error);
        }
    }
    const seleccionarGestor = (gestor: any, caso: string) => {
        setGestorSeleccionado(gestor);
        (caso === "Editar") && abrirCerrarModalEditar();
    };

    return (
        <>
            <Navbar bg="dark" variant="dark">
                <Container fluid>
                    <Navbar.Brand as={Link} to="/dashboard">PELÍCULAS Y SERIES</Navbar.Brand>
                    <Nav className="ms-auto">
                        <NavDropdown title="Administrador" align="end">
                            <NavDropdown.Item as={Link} to="/">Cerrar Sesión</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Container>
            </Navbar>

            <Container className="mt-4">
                <h1 className="text-center">Sesiones</h1>
                <Button onClick={abrirCerrarModalAgregar} variant="primary">
                    <FontAwesomeIcon icon={faPlus} /> Agregar
                </Button>
                <br /><br />

                <Table striped hover size="sm">
                    <thead>
                        <tr>
                            <th className="text-center">#</th>
                            <th className="text-center">Nickname</th>
                            <th className="text-center">Contraseña</th>
                            <th className="text-center">ID Usuario</th>
                            <th className="text-center">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((gestor) => (
                            <tr key={gestor.idSesion}>
                                <td className="text-center">{gestor.idSesion}</td>
                                <td className="text-center">{gestor.nickname}</td>
                                <td className="text-center">{gestor.contraseña}</td>
                                <td className="text-center">{gestor.idUsuario}</td>
                                <td className="text-center">
                                    <Button variant="warning" className="me-2" onClick={() => seleccionarGestor(gestor, "Editar")}>
                                        <FontAwesomeIcon icon={faPencil} />
                                    </Button>
                                    <Button variant="danger" onClick={() => Confirmar(() => borrar(gestor.idSesion))}>
                                        <FontAwesomeIcon icon={faTrash} />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>

            <Modal show={modalAgregar} onHide={abrirCerrarModalAgregar}>
                <ModalHeader closeButton>Agregar Sesión</ModalHeader>
                <ModalBody>
                    <Form.Group className="mb-3">
                        <Form.Label>Nickname</Form.Label>
                        <Form.Control name="nickname" type="text" onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control name="contraseña" type="password" onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Usuario</Form.Label>
                        <Form.Select name="idUsuario" onChange={handleChange}>
                            <option value="0">Selecciona un usuario</option>
                            {listaUsuarios.map(u => (
                                <option key={u.idUsuario} value={u.idUsuario}>{u.nombre} {u.apellidoPaterno}</option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </ModalBody>
                <ModalFooter>
                    <Button variant="secondary" onClick={abrirCerrarModalAgregar}>Cancelar</Button>
                    <Button variant="primary" onClick={peticionesPost}>Guardar</Button>
                </ModalFooter>
            </Modal>

            <Modal show={modalEditar} onHide={abrirCerrarModalEditar}>
                <ModalHeader closeButton>Editar Sesión</ModalHeader>
                <ModalBody>
                    <Form.Group className="mb-3">
                        <Form.Label>Nickname</Form.Label>
                        <Form.Control name="nickname" type="text" value={gestorSeleccionado.nickname} onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control name="contraseña" type="text" value={gestorSeleccionado.contraseña} onChange={handleChange} />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Label>Usuario</Form.Label>
                        <Form.Select
                            name="idUsuario"
                            onChange={handleChange}
                            value={gestorSeleccionado.idUsuario}
                        >
                            <option value="0">Selecciona un usuario</option>
                            {listaUsuarios.map(u => (
                                <option key={u.idUsuario} value={u.idUsuario}>
                                    {u.nombre} {u.apellidoPaterno}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </ModalBody>
                <ModalFooter>
                    <Button variant="secondary" onClick={abrirCerrarModalEditar}>Cancelar</Button>
                    <Button variant="primary" onClick={peticionesPut}>Actualizar</Button>
                </ModalFooter>
            </Modal>
        </>
    );
}