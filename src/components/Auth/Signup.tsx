import React, { useState } from 'react';
import { Form, Button, Container, Row, Col, Card, Alert } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../../assets/img/logo.svg';
import icon from '../../assets/img/upload-icon.svg';
import './Signup.css';
import { authAPI } from '../../services/api';

const Signup: React.FC = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        profileImage: null as File | null
    });

    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        try {
            const response = await authAPI.register(formData);

            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
                navigate('/dashboard');
            }
        } catch (err: any) {
            setError(err.response?.data?.msg );
        } finally {
            // setLoading(false);
        }
        // const users = JSON.parse(localStorage.getItem('users') || '[]');

        // if (users.find((user: any) => user.email === formData.email)) {
        //     setError('Email already exists');
        //     return;
        // }

        // const newUser = {
        //     id: Date.now(),
        //     firstName: formData.firstName,
        //     lastName: formData.lastName,
        //     email: formData.email,
        //     password: formData.password,
        //     profileImage: formData.profileImage ? URL.createObjectURL(formData.profileImage) : null,
        //     createdAt: new Date().toISOString()
        // };

        // users.push(newUser);
        // localStorage.setItem('users', JSON.stringify(users));

        // localStorage.setItem('isLoggedIn', 'true');
        // localStorage.setItem('currentUser', JSON.stringify(newUser));

        navigate('/dashboard');
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, profileImage: e.target.files[0] });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <Container fluid className="signup-container">
            <Row className="w-100 justify-content-center">
                <Col xs={12} sm={10} md={8} lg={6} xl={5}>
                    <Card className="signup-card">
                        <Card.Body className="p-4 p-lg-5">
                            <div className="text-center mb-4">
                                <img src={logo} alt="Sign up" className="company-logo" />
                                <h4 className="signup-title">SIGN UP</h4>
                                <p className="signup-subtitle">
                                    Fill in the following fields to create an account.
                                </p>
                            </div>
                            {error && <Alert variant="danger">{error}</Alert>}
                            <Form onSubmit={handleSubmit} className="signup-form">
                                <Form.Group className="mb-3">
                                    <Form.Label className="form-label">Name</Form.Label>
                                    <Row>
                                        <Col>
                                            <Form.Control
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                placeholder="First Name"
                                                required
                                                className="form-control-custom"
                                            />
                                        </Col>
                                        <Col>
                                            <Form.Control
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                placeholder="Last Name"
                                                required
                                                className="form-control-custom"
                                            />
                                        </Col>
                                    </Row>
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label className="form-label">Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                        className="form-control-custom"
                                    />
                                </Form.Group>
                                <Form.Group className="mb-3">
                                    <Form.Label className="form-label">Password</Form.Label>
                                    <Row>
                                        <Col>
                                            <Form.Control
                                                type="password"
                                                name="password"
                                                value={formData.password}
                                                onChange={handleChange}
                                                placeholder="Enter password"
                                                required
                                                className="form-control-custom"
                                            />
                                        </Col>
                                        <Col>
                                            <Form.Control
                                                type="password"
                                                name="confirmPassword"
                                                value={formData.confirmPassword}
                                                onChange={handleChange}
                                                placeholder="Re-enter your password"
                                                required
                                                className="form-control-custom"
                                            />
                                        </Col>
                                    </Row>
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="form-label">Profile Image</Form.Label>
                                    <div
                                        className="image-upload-box"
                                        onClick={() => document.getElementById('profileImageInput')?.click()}
                                    >
                                        {formData.profileImage ? (
                                            <img
                                                src={URL.createObjectURL(formData.profileImage)}
                                                alt="Preview"
                                                className="image-preview"
                                            />
                                        ) : (
                                            <div className="image-upload-placeholder">
                                                <img
                                                    src={icon}
                                                    alt="Upload Icon"
                                                    className="upload-icon-img"
                                                />
                                            </div>
                                        )}
                                        <input
                                            id="profileImageInput"
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageChange}
                                            style={{ display: 'none' }}
                                        />
                                    </div>
                                </Form.Group>
                                <Button
                                    variant="primary"
                                    type="submit"
                                    className="signup-btn w-100"
                                >
                                    SIGN UP
                                </Button>
                            </Form>
                            <div className="text-center mt-4 pt-2">
                                <p className="login-link">
                                    Do you have an account?
                                    <Link to="/login" className="login-link-text"> Sign in </Link>
                                </p>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Signup;
