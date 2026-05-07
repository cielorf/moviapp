import { Link } from "react-router-dom";
import { Container, Row, Col, Navbar, Nav, NavDropdown } from "react-bootstrap";


export default function Dashboard() {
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
                            <NavDropdown.Item as={Link} to="/sesiones">
                                Sesiones
                            </NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/">
                                Cerrar Sesión
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Container>
            </Navbar>

            <Container fluid>
                <Row>
                    <Col
                        md={2}
                        className="bg-dark text-white min-vh-100 py-4 px-3"
                    >
                        <p className="text-uppercase text-secondary small mb-2">
                            Dashboard
                        </p>

                        <Nav className="flex-column mb-4">
                            <Nav.Link
                                as={Link}
                                to="/dashboard"
                                className="text-white p-0 mb-2"
                            >
                                Dashboard
                            </Nav.Link>
                        </Nav>

                        <p className="text-uppercase text-secondary small mb-2">
                            Catálogos
                        </p>

                        <Nav className="flex-column">
                            <Nav.Link
                                as={Link}
                                to="/peliculas"
                                className="text-white p-0 mb-2"
                            >
                                Películas
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/series"
                                className="text-white p-0 mb-2"
                            >
                                Series
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/generos"
                                className="text-white p-0 mb-2"
                            >
                                Géneros
                            </Nav.Link>

                            <Nav.Link
                                as={Link}
                                to="/actores"
                                className="text-white p-0 mb-2"
                            >
                                Actores
                            </Nav.Link>
                        </Nav>
                    </Col>

                    <Col md={10} className="bg-light p-4">
                        <div className="bg-secondary-subtle text-info p-2">
                            Dashboard
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    );
}