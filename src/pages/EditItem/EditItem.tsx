import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { itemsAPI } from '../../services/api';
import Sidebar from '../../components/Layout/Sidebar';
import type { Item } from '../../types/index';
import './EditItem.css';

const EditItem: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        image: null as File | null
    });
    const [currentImage, setCurrentImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            if (!id) {
                navigate('/');
                return;
            }

            const response = await itemsAPI.getItem(parseInt(id));
            const product: Item = response.data.data;

            setFormData({
                name: product.name,
                price: product.price.toString(),
                image: null
            });
            setCurrentImage(product.image_url);
        } catch (err) {
            console.error('Error fetching product data');
        } finally {
            setFetchLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if (!formData.name || !formData.price || !id) {
            setLoading(false);
            return;
        }

        try {
            await itemsAPI.updateItem(parseInt(id), {
                name: formData.name,
                price: parseFloat(formData.price),
                image: formData.image
            });
            navigate(`/product/${id}`);
        } catch (err) {
            console.error('Error updating product');
        } finally {
            setLoading(false);
        }
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData({ ...formData, image: e.target.files[0] });
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    if (fetchLoading) {
        return (
            <div className="d-flex">
                <Sidebar />
                <div className="dashboard-content">
                    <Container fluid className="p-4">
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    </Container>
                </div>
            </div>
        );
    }

    return (
        <div className="d-flex">
            <Sidebar />
            <div className="dashboard-content">
                <Container fluid className="p-4">
                    <Row className="mb-4">
                        <Col>
                            <div className="edit-header">
                                <h1 className="edit-title">EDIT ITEM</h1>
                            </div>
                        </Col>
                    </Row>

                    <Row>
                        <Col lg={8}>
                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-4">
                                    <Form.Label className="field-label">
                                        <strong>Name</strong>
                                    </Form.Label>
                                    <Form.Control
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-field"
                                    />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label className="field-label">
                                        <strong>Price</strong>
                                    </Form.Label>
                                    <Form.Control
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        step="0.01"
                                        min="0"
                                        className="form-field"
                                    />
                                </Form.Group>

                                <div className="form-buttons">
                                    <Button
                                        variant="primary"
                                        type="submit"
                                        disabled={loading}
                                        className="update-btn"
                                    >
                                        {loading ? 'Updating...' : 'Save'}
                                    </Button>
                                </div>
                            </Form>
                        </Col>

                        <Col lg={4}>
                            <div className="image-upload-section-column">
                                <div className="current-image-container">
                                    <img
                                        src={currentImage}
                                        alt="Current"
                                        className="current-image"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/default-phone.jpg';
                                        }}
                                    />
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    className="file-input-column"
                                />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
};

export default EditItem;
