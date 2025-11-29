import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { itemsAPI } from '../../services/api';
import Sidebar from '../../components/Layout/Sidebar';
import type { Item } from '../../types/index';
import './DeleteConfirm.css';

const DeleteConfirm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Item | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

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
            setProduct(response.data.data);
        } catch (err: any) {
            setError('Error fetching product data');
        }
    };

    const handleDelete = async () => {
        if (!id) return;

        setLoading(true);
        try {
            await itemsAPI.deleteItem(parseInt(id));
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error deleting product');
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        navigate(-1); // العودة للصفحة السابقة
    };

    return (
        <div className="d-flex">
            <Sidebar />
            <div className="dashboard-content">
                <Container fluid className="p-4">
                    <Row>
                        <Col lg={6} className="mx-auto">
                            <Card className="delete-confirm-card">
                                <Card.Body className="p-4 text-center">
                                    <div className="delete-icon mb-3">
                                        <i className="fas fa-exclamation-triangle"></i>
                                    </div>

                                    <h3 className="delete-title mb-3">Delete Product</h3>

                                    {product && (
                                        <div className="product-info mb-4">
                                            <p className="mb-2">Are you sure you want to delete this product?</p>
                                            <strong className="product-name">{product.name}</strong>
                                            {product.image_url && (
                                                <img
                                                    src={product.image_url}
                                                    alt={product.name}
                                                    className="product-image mt-2"
                                                    onError={(e) => {
                                                        (e.target as HTMLImageElement).src = '/default-phone.jpg';
                                                    }}
                                                />
                                            )}
                                        </div>
                                    )}

                                    {error && <Alert variant="danger">{error}</Alert>}

                                    <div className="delete-actions d-flex gap-3">
                                        <Button
                                            variant="outline-secondary"
                                            onClick={handleCancel}
                                            className="flex-fill"
                                            disabled={loading}
                                        >
                                            Cancel
                                        </Button>
                                        <Button
                                            variant="danger"
                                            onClick={handleDelete}
                                            className="flex-fill"
                                            disabled={loading}
                                        >
                                            {loading ? 'Deleting...' : 'Yes, Delete'}
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>
        </div>
    );
};

export default DeleteConfirm;