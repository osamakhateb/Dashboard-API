import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import { itemsAPI } from '../../services/api';
import type { Item } from "../../types/index";
import Sidebar from '../Layout/Sidebar';
import './ProductShow.css';

const ProductShow: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Item | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchProduct = async () => {
            const numericId = parseInt(id || '', 10);
            if (isNaN(numericId)) {
                navigate('/dashboard');
                return;
            }

            try {
                const response = await itemsAPI.getItem(numericId);
                const fetchedProduct = response.data?.data || response.data;
                setProduct(fetchedProduct);
            } catch (error) {
                console.error('Error fetching product:', error);
                setProduct({
                    id: numericId,
                    name: 'iPhone X',
                    price: 200,
                    image_url: '/default-phone.jpg',
                    created_at: '2020-12-30',
                    updated_at: '2020-12-30'
                });
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, navigate]);

    const formatDate = (dateString: string): string => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB');
    };

    if (loading) return <div className="text-center py-5">Loading...</div>;
    if (!product) return <div className="text-center py-5">Product not found</div>;

    return (
        <div className="d-flex">
            <Sidebar />
            <div className="product-page-content p-4">
                <Button variant="link" className="mb-3" onClick={() => navigate('/dashboard')}>
                    &larr; Back
                </Button>
                <h2 className="mb-4">{product.name}</h2>
                <div className="text-center mb-4">
                    <img
                        src={product.image_url}
                        alt={product.name}
                        className="product-image"
                        onError={(e) => (e.target as HTMLImageElement).src='/default-phone.jpg'}
                    />
                </div>
                <Row className="text-center">
                    <Col md={4} className="mb-2">
                        <strong>Price:</strong> ${product.price}
                    </Col>
                    <Col md={4} className="mb-2">
                        <strong>Added At:</strong> {formatDate(product.created_at)}
                    </Col>
                    <Col md={4} className="mb-2">
                        <strong>Updated At:</strong> {formatDate(product.updated_at)}
                    </Col>
                </Row>
            </div>
        </div>
    );
};

export default ProductShow;
