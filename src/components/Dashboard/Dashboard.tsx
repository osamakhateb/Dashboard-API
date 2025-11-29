import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../Layout/Sidebar';
import { itemsAPI } from '../../services/api';
import type { Item } from '../../types/index';
import './Dashboard.css';

const Dashboard: React.FC = () => {

    const location = useLocation();
    const [items, setItems] = useState<Item[]>([]);
    const [filteredItems, setFilteredItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [searchTerm, setSearchTerm] = useState<string>('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchItems();
    }, []);

    useEffect(() => {
        if (searchTerm) {
            const filtered = items.filter(item =>
                item.name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredItems(filtered);
        } else {
            setFilteredItems(items);
        }
    }, [searchTerm, items]);

    const fetchItems = async () => {
        try {
            const response = await itemsAPI.getItems();
            setItems(response.data);
        } catch (error) {
            console.error('Error fetching items:', error);
            setItems([
                {
                    id: 1,
                    name: 'iPhone X',
                    price: 200,
                    image_url: '/default-phone.jpg',
                    created_at: '2020-12-30',
                    updated_at: '2020-12-30'
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: number) => {
        navigate(`/delete-confirm/${id}`);
    };

    return (
        <div className="d-flex">
            <Sidebar />

            <div className="dashboard-content">
                <Container fluid className="p-4">
                    <Row className="mb-4">
                        <Col>
                            <Form.Control
                                type="text"
                                placeholder="Search product by name"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                        </Col>
                    </Row>
                    <Row className="mb-4">
                        <Col className="d-flex justify-content-between align-items-center">
                            <div></div>
                            <Link
                                to="/add-item"
                                state={{ from: location.pathname }}
                                className="btn add-product-btn"
                            >
                                ADD NEW PRODUCT
                            </Link>
                        </Col>
                    </Row>

                    <Row>
                        {loading ? (
                            <Col className="text-center py-5">
                                <div className="spinner-border text-primary"></div>
                            </Col>
                        ) : (
                            filteredItems.map((item) => (
                                <Col key={item.id} md={6} lg={4} xl={3} className="mb-4">
                                    <Link to={`/product/${item.id}`} className="product-box-link">
                                        <div className="product-box">
                                            <div className="product-hover-overlay">
                                                <h5 className="hover-name">{item.name}</h5>
                                                <div className="hover-actions">
                                                    <Link to={`/edit-item/${item.id}`} className="btn hover-edit">Edit</Link>
                                                    <Button className="btn hover-delete" onClick={() => handleDelete(item.id)}>
                                                        delete
                                                    </Button>
                                                </div>
                                            </div>

                                            <img
                                                src={item.image_url}
                                                className="product-img"
                                                onError={(e) => (e.target as HTMLImageElement).src = "/default-phone.jpg"}
                                            />
                                        </div>
                                    </Link>
                                </Col>
                            ))
                        )}
                    </Row>
                    {!loading && filteredItems.length === 0 && (
                        <Row>
                            <Col className="text-center py-5">
                                <h4>No products found</h4>
                                <p>{searchTerm ? 'Try a different search term' : 'Start by adding your first product!'}</p>
                                {!searchTerm && (
                                    <Link to="/add-item" className="btn add-product-btn">
                                        Add First Product
                                    </Link>
                                )}
                            </Col>
                        </Row>
                    )}
                </Container>
            </div>
        </div>
    );
};

export default Dashboard;
