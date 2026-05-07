import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../utils/css/Login.css";
import cieloImg from "../utils/images/cieloapp.png";
import { Col, Button, Row, Container, Card, Form, Image, Alert } from "react-bootstrap";

export default function Login() {
    const [credentials, setCredentials] = useState({ correo: "", password: "" });
    const [error, setError] = useState("");
    const [validated, setValidated] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setCredentials({ ...credentials, [name]: value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const form = e.currentTarget;
        setError("");

        if (form.checkValidity() === false) {
            e.stopPropagation();
            setValidated(true);
            return;
        }

        try {
            const urlLogin = "https://localhost:7128/api/Usuario/Login";
            const response = await axios.post(urlLogin, credentials);
            const user = response.data; 

            const sesionData = {
                nickname: user.nombre, 
                contraseña: "---",
                idUsuario: user.idUsuario
            };
            
            try {
                await axios.post("https://localhost:7128/api/Sesion/Registrar", sesionData);
            } catch (sesionErr) {
                console.error(sesionErr);
            }

            localStorage.setItem('usuario', JSON.stringify(user));

            if (user.idRol === 1) {
                navigate("/dashboard");
            } else {
                navigate("/cliente");
            }

        } catch (err: any) {
            if (err.response?.status === 404) {
                setError("El correo electrónico no está registrado.");
            } else if (err.response?.status === 401) {
                setError("La contraseña es incorrecta.");
            } else {
                setError("Error de conexión con el servidor.");
            }
        }
    };

    

    return (
        <div className="login-page">
            <Container>
                <Row className="justify-content-center align-items-center min-vh-100">
                    <Col lg={11} xl={10}>
                        <Card className="login-card shadow-sm border-0">
                            <Card.Body className="p-0"> 
                                <Row className="align-items-center g-0">
                                    <Col md={6} className="login-image-col d-none d-md-block">
                                        <Image
                                            src={cieloImg}
                                            alt="Películas y series"
                                            fluid
                                            className="login-image"
                                            style={{ height: '100%', objectFit: 'cover' }}
                                        />
                                    </Col>

                                    <Col md={6} className="login-form-col p-5">
                                        <div className="login-form-wrapper">
                                            <h2 className="login-title mb-4">Iniciar Sesión</h2>

                                            {error && <Alert variant="danger" className="py-2 small">{error}</Alert>}

                                            <Form noValidate validated={validated} onSubmit={handleSubmit}>
                                                <Form.Group className="mb-4">
                                                    <Form.Label>Correo Electrónico</Form.Label>
                                                    <Form.Control
                                                        required
                                                        type="email"
                                                        name="correo"
                                                        placeholder="ejemplo@correo.com"
                                                        onChange={handleChange}
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        Por favor, ingresa un correo válido.
                                                    </Form.Control.Feedback>
                                                </Form.Group>

                                                <Form.Group className="mb-2">
                                                    <Form.Label>Contraseña</Form.Label>
                                                    <Form.Control
                                                        required
                                                        type="password"
                                                        name="password"
                                                        placeholder="Contraseña"
                                                        onChange={handleChange}
                                                    />
                                                    <Form.Control.Feedback type="invalid">
                                                        La contraseña es obligatoria.
                                                    </Form.Control.Feedback>
                                                </Form.Group>

                                                <div className="mb-4">
                                                    <a href="/" className="forgot-password text-decoration-none small">
                                                        ¿Olvidó su contraseña?
                                                    </a>
                                                </div>

                                                <div className="text-center">
                                                    <Button
                                                        variant="primary"
                                                        type="submit"
                                                        className="login-button w-100"
                                                    >
                                                        Entrar
                                                    </Button>
                                                </div>
                                            </Form>
                                        </div>
                                    </Col>
                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}