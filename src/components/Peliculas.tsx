import { Link } from "react-router-dom";
import {
    Button,
    Container,
    Modal,
    ModalBody,
    ModalFooter,
    ModalHeader,
    Nav,
    Navbar,
    NavDropdown,
    Row,
    Table,
} from "react-bootstrap";
import {
    urlPeliculas,
    urlPeliculasPost,
    urlPeliculasPut,
    urlPeliculasDelete,
} from "../utils/Endpoints";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faPencil, faTrash } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import { useState, useEffect } from "react";
import Confirmar from "../utils/Confirmar";
import { PeliculaDTO } from "../models/PeliculaModel";


export default function Peliculas() {
    const [data, setData] = useState<PeliculaDTO[]>([]);
    const [modalAgregar, setModalAgregar] = useState(false);
    const [modalEditar, setModalEditar] = useState(false);

    const peticionesGet = async () => {
        await axios
            .get(urlPeliculas)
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
        idPelicula: 0,
        titulo: "",
        director: "",
        duracion: 0,
        resumen: "",
        poster: "",
        precioRecaudacion: 0,
        anioEstreno: 0,

    });


    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setGestorSeleccionado({
            ...gestorSeleccionado,
            [name]: value,
        });
    };
    const peticionesPost = async () => {
        await axios
            .post(urlPeliculasPost, gestorSeleccionado)
            .then((response) => {
                abrirCerrarModalAgregar();
                peticionesGet();
                console.log(response.data);
            })
            .catch((error) => {
                console.error(error);
            });
    };
    const peticionesPut = async () => {
        await axios
            .put(`${urlPeliculasPut}/${gestorSeleccionado.idPelicula}`, gestorSeleccionado)
            .then((response) => {
                abrirCerrarModalEditar();
                peticionesGet();
                console.log(response.data);
            })
            .catch((error) => {
                console.error(error);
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

    async function borrar(idPelicula: number) {
        try {
            console.log("BORRANDO ID:", idPelicula);
            const response = await axios.delete(`${urlPeliculasDelete}/${idPelicula}`);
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
                            <NavDropdown.Item as={Link} to="/usuarios">
                                Usuarios
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/">
                                Cerrar Sesión
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Container>
            </Navbar>

            

            <br />
            <Container className="container-fluid">
                <h1 className="text-center">Peliculas</h1>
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
                            <th className="text-center">Titulo</th>
                            <th className="text-center">Director</th>
                            <th className="text-center">Duracion</th>
                            <th className="text-center">Resumen</th>
                            <th className="text-center">Año de Estreno</th>
                            <th className="text-center">Poster</th>
                            <th className="text-center">Precio Recaudacion</th>
                            <th className="text-center">Editar</th>
                            <th className="text-center">Eliminar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((gestor, pos) => (
                            <tr key={gestor.idPelicula}>
                                <td className="text-center">{gestor.idPelicula}</td>
                                <td className="text-center">{gestor.titulo}</td>
                                <td className="text-center">{gestor.director}</td>
                                <td className="text-center">{gestor.duracion}</td>
                                <td className="text-center">{gestor.resumen}</td>
                                <td className="text-center">{gestor.anioEstreno}</td>
                                <td className="text-center">{gestor.poster}</td>
                                <td className="text-center">{gestor.precioRecaudacion}</td>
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
                                        onClick={() => Confirmar(() => borrar(gestor.idPelicula))}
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
                <ModalHeader>Agregar Pelicula</ModalHeader>
                <ModalBody>
                    <div className="form-group">
                        <label htmlFor="titulo">Titulo</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="titulo"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="director">Director</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="director"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="duracion">Duracion</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="duracion"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="resumen">Resumen</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="resumen"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="poster">Poster</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="poster"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="precioRecaudacion">Precio Recaudacion</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="precioRecaudacion"
                            id=""
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="anioEstreno">Año Estreno</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="anioEstreno"
                            id=""
                            onChange={handleChange}
                        />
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
                <ModalHeader>Editar Pelicula</ModalHeader>
                <ModalBody>
                    <div className="form-group">
                        <label htmlFor="titulo">Titulo</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="titulo"
                            onChange={handleChange}
                            value={gestorSeleccionado.titulo}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="director">Director</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="director"
                            onChange={handleChange}
                            value={gestorSeleccionado.director}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="duracion">Duracion</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="duracion"
                            onChange={handleChange}
                            value={gestorSeleccionado.duracion}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="resumen">Resumen</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="resumen"
                            onChange={handleChange}
                            value={gestorSeleccionado.resumen}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="poster">Poster</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="poster"
                            onChange={handleChange}
                            value={gestorSeleccionado.poster}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="precioRecaudacion">Precio Recaudacion</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="precioRecaudacion"
                            onChange={handleChange}
                            value={gestorSeleccionado.precioRecaudacion}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="anioEstreno">Año Estreno</label>
                        <br />
                        <input
                            type="text"
                            className="form-control"
                            name="anioEstreno"
                            onChange={handleChange}
                            value={gestorSeleccionado.anioEstreno}
                        />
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