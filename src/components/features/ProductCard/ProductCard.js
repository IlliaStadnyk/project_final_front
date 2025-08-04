import {Button, Card} from "react-bootstrap";
import {IMGS_URL} from "../../../config";
import {Link} from "react-router-dom";


const ProductCard = ({product}) => {
    return (
        <Card className="h-100">
            <Card.Img variant="top" src={IMGS_URL + product.imageMain} style={{
                height: '200px',
                width: '100%',
                objectFit: 'cover',
            }}  />
            <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>Price: {product.price} zł</Card.Text>
                    <Card.Text>{product.description}</Card.Text>
                </div>
                <div className="d-flex">
                    <Button variant="primary" as={Link} to={`/single-product/${product.id}`}>Read more</Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default ProductCard;