import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../../components/Layout/Sidebar";
import "./AddItem.css";

const AddItem = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from || "/";
    const [image, setImage] = useState<File | null>(null);
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };
    return (
        <div className="d-flex">
            <Sidebar />
            <div className="additem-wrapper">
                <button className="back-btn" onClick={() => navigate(from)}>
                    ←
                </button>
                <h1 className="additem-title">ADD NEW ITEM</h1>
                <Container fluid className="additem-container">
                    <Row>
                        <Col md={4}>
                            <Form.Group className="mb-4">
                                <Form.Label className="field-label">Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter the product name"
                                    className="input-field"
                                />
                            </Form.Group>

                            <Form.Group className="mb-4">
                                <Form.Label className="field-label">Price</Form.Label>
                                <Form.Control
                                    type="number"
                                    placeholder="Enter the product price"
                                    className="input-field"
                                    min={0}
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-4">
                                <Form.Label className="field-label">Image</Form.Label>

                                <div
                                    className="image-box"
                                    onClick={() =>
                                        document.getElementById("uploadImg")?.click()
                                    }
                                >
                                    {image ? (
                                        <img
                                            src={URL.createObjectURL(image)}
                                            alt="preview"
                                            className="preview-img"
                                        />
                                    ) : (
                                        <div className="upload-icon">
                                            <svg
                                                width="70"
                                                height="70"
                                                viewBox="0 0 24 24"
                                                stroke="#F9A602"
                                                fill="none"
                                                strokeWidth="2"
                                            >
                                                <path d="M12 17V7M12 7l-4 4M12 7l4 4" />
                                                <path d="M20 16.5A4.5 4.5 0 0015.5 12h-7A4.5 4.5 0 004 16.5 3.5 3.5 0 007.5 20h9a3.5 3.5 0 003.5-3.5z" />
                                            </svg>
                                        </div>
                                    )}
                                </div>

                                <input
                                    type="file"
                                    id="uploadImg"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                    style={{ display: "none" }}
                                />
                            </Form.Group>
                        </Col>
                    </Row>
                    <div className="text-center">
                        <Button className="save-btn">Save</Button>
                    </div>
                </Container>
            </div>
        </div>
    );
};

export default AddItem;
