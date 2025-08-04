import {useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import {API_URL, IMGS_URL} from "../../../config";
import {Alert, Button, Card, FormControl} from "react-bootstrap";
import {InputGroup} from "reactstrap";
import ProductCounter from "../../features/ProductCounter/ProductCounter";
import {addOrderProduct} from "../../../store/OrderRedux";
import {useDispatch} from "react-redux";
import {addToCart} from "../../../store/CartRedux";

const ProductPage = () => {
    const {id} = useParams();
    // eslint-disable-next-line
    const [product, setProduct] = useState();
    const [quantity, setQuantity] = useState(1);
    const [status, setStatus] = useState(null);
    const dispatch = useDispatch();


    useEffect(() => {
        const options = {
            method: "GET",
        }
        fetch(API_URL + "/products/" + id, options)
            .then(res => res.json())
            .then(data => setProduct(data))
            .catch(err => console.error(err));
        // eslint-disable-next-line
    }, [])
    const handleAddToCart = () => {
        try {
            dispatch(addToCart({
                productId: product.id,
            }, quantity));
            setStatus("success");
        } catch (error) {
            console.log(error)
        }

    };
    if (!product) {
        return <div>Loading...</div>;
    }

    return (
        <Card className="my-4">
            {product.imageMain && <Card.Img variant="top" src={IMGS_URL + product.imageMain} />}

            <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text>{product.description}</Card.Text>
                <Card.Text>
                    <strong>Price:</strong> ${product.price.toLocaleString()}
                </Card.Text>

                {/* Counter UI */}
                <ProductCounter quantity={quantity} setQuantity={setQuantity} />

                { status === 'success' && <Alert variant="success" className="mt-2">
                    <Alert.Heading>Success</Alert.Heading>
                    <p>You have added product(s) to your cart!</p>
                </Alert>}

                <Button variant="primary" className="mt-3" onClick={handleAddToCart}>
                    Add {quantity} to cart
                </Button>
            </Card.Body>
        </Card>

    )
}

export default ProductPage;