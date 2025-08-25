import React, {useEffect, useState} from "react";
import { Card, Row, Col, Image, Button, Form, ButtonGroup } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import ProductCounter from "../ProductCounter/ProductCounter";
import {updateOrderProductDescription } from "../../../store/OrderRedux";
import {useDispatch} from "react-redux";
import {removeFromCartRedux, updateOrderDescription, updateQuantity} from "../../../store/CartRedux";
import {IMGS_URL} from "../../../config";

function CartProductCard ({productId, id, imageUrl, title, price, count, orderDescription: initialDescription }) {
    const [description, setDescription] = useState(initialDescription || "");
    const [debouncedDescription, setDebouncedDescription] = useState(description);
    const [quantity, setQuantity] = useState(count);
    const dispatch = useDispatch();

    useEffect(() => {
        setQuantity(count);
    }, [count]);

    useEffect(() => {
        if (count !== quantity) {
            dispatch(updateQuantity(id, quantity));
        }
    }, [quantity, productId, dispatch]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedDescription(description);
        }, 500);

        return () => clearTimeout(handler);
    }, [description]);

    useEffect(() => {
        if (debouncedDescription !== initialDescription) {
            dispatch(updateOrderDescription(id, debouncedDescription));
        }
    }, [debouncedDescription, dispatch, productId, initialDescription]);

    const removeFromCart = () => {
        dispatch(removeFromCartRedux(id));
    }
    return (
        <Card className="mb-3 shadow-sm">
            <Card.Body>
                <Row className="align-items-center">
                    <Col md={4}>
                        <Image
                            src={IMGS_URL + imageUrl}
                            alt={title}
                            fluid
                            rounded
                            style={{ objectFit: "contain", width: "100%", height: "200px" }}
                        />
                    </Col>

                    <Col md={5}>
                        <div className="mb-2">
                            <strong>{title}</strong>
                        </div>
                        <div className="mb-2 text-muted">{price} zł</div>
                        <Form.Control
                            type="text"
                            placeholder="Optional description..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </Col>


                    <Col md={3} className="d-flex flex-column align-items-end">
                        <ProductCounter quantity={quantity} setQuantity={setQuantity} />
                        <Button variant="danger" className="mt-3" size="sm" onClick={removeFromCart}>
                            Remove
                        </Button>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
};

export default CartProductCard;
