import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {Row, Col, ListGroup, Form, Button, Alert} from 'react-bootstrap';
import {clearCart} from "../../../store/CartRedux";
import {addOrder, postOrders} from "../../../store/OrderRedux";
import {useNavigate} from "react-router-dom";

function OrderPage () {
    const cart = useSelector(state => state.cart);
    const products = useSelector(state => state.products);
    const navigate = useNavigate();

    const dispatch = useDispatch();
    const [form, setForm] = useState({ name: '', email: '', phone: '',});
    const [address, setAddress] = useState('');
    const [errors, setErrors] = useState({});


    const total = cart.reduce((acc, item) => {
        const product = products.find((prod) => prod.id === item.productId);
        const price = Number(product?.price) || 0;
        const qty = Number(item.quantity) || 0;
        return acc + price * qty;
    }, 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required";
        if (!form.email.trim()) newErrors.email = "Email is required";
        if (!form.phone.trim()) newErrors.phone = "Phone number is required";
        if (!address.trim()) newErrors.address = "Address is required";

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        const order = { client: form, items: cart,address: address, total }
        dispatch(postOrders(order))
        dispatch(clearCart());
        navigate('/')
    };

    return (
        <Row>
            <Col md={6}>
                {cart.length === 0 ? (
                    <Alert variant="warning" className="mt-2 text-center">
                        <Alert.Heading>Warning</Alert.Heading>
                        <p>You dont have items to buy</p>
                    </Alert>
                ): (
                    <>
                        <h2>Your order</h2>
                        <ListGroup>
                            {cart.map((item) => {
                                const product = products.find((prod) => prod.id === item.productId);
                                return (
                                    <ListGroup.Item key={item.productId}>
                                        {product?.title} x {item.quantity} – {product?.price * item.quantity} zł
                                    </ListGroup.Item>
                                );
                            })}
                        </ListGroup>
                        <h4 className="mt-3">Total: {total} zł</h4>
                    </>
                )}
            </Col>
            <Col md={6}>
                <h2>Client data</h2>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-2">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            isInvalid={!!errors.name}
                        />
                        <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-2">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            isInvalid={!!errors.email}
                        />
                        <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-2">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                            type="tel"
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            isInvalid={!!errors.phone}
                        />
                        <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group className="mb-2">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                            value={form.address}
                            onChange={(e) => setAddress(e.target.value)}
                            isInvalid={!!errors.address}
                        />
                        <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
                    </Form.Group>

                    <Button variant="primary" className="mt-3" type="submit">
                        Make Order
                    </Button>
                </Form>
            </Col>
        </Row>
    );
}

export default OrderPage;