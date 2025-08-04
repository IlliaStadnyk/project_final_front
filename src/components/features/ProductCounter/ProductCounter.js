import React from "react";
import { Button, InputGroup, FormControl } from "react-bootstrap";

const ProductCounter = ({ quantity, setQuantity }) => {
    const handleDecrease = () => {
        if (quantity > 1) setQuantity(quantity - 1);
    };

    const handleIncrease = () => {
        setQuantity(quantity + 1);
    };

    return (
        <InputGroup style={{ maxWidth: "200px" }}>
            <Button variant="outline-secondary" onClick={handleDecrease}>
                -
            </Button>
            <FormControl
                value={quantity}
                readOnly
                className="text-center"
                style={{ background: "#fff" }}
            />
            <Button variant="outline-secondary" onClick={handleIncrease}>
                +
            </Button>
        </InputGroup>
    );
};

export default ProductCounter;
