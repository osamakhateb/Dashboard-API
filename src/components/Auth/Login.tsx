import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../services/api';
import logo from '../../assets/img/logo.svg';
import './Login.css';

const Login: React.FC = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authAPI.login(formData);

            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                navigate('/dashboard');
            }
        } catch (err: any) {
            setError(err.response?.data?.msg );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container fluid className="login-container">
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={10} md={8} lg={5} xl={4}>
                    <Card className="login-card">
                        <Card.Body className="p-4 p-lg-5">
                            <div className="text-center mb-4">
                                <img
                                    src={logo}
                                    alt="focalX"
                                    className="company-logo"
                                />
                                <h4 className="login-title">SIGN IN</h4>
                                <p className="login-subtitle">
                                    Enter your credentials to access your account
                                </p>
                            </div>
                            {error && <Alert variant="danger" className="mb-3">{error}</Alert>}
                            <Form onSubmit={handleSubmit} className="login-form">
                                <Form.Group className="mb-3">
                                    <Form.Label className="form-label">Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="Enter your email"
                                        required
                                        className="form-control-custom"
                                    />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="form-label">Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="Enter your password"
                                        required
                                        className="form-control-custom"
                                    />
                                </Form.Group>
                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="login-btn"
                                    disabled={loading}
                                >
                                    {loading ? 'SIGNING IN...' : 'SIGN IN'}
                                </Button>
                            </Form>
                            <div className="text-center mt-4 pt-2">
                                <p className="register-link">
                                    Don't have an account?{' '}
                                    <a href="/signup" className="register-link-text">
                                        Create one
                                    </a>
                                </p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Login;