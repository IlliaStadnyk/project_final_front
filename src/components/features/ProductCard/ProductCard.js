import {Button, Card} from "react-bootstrap";
import {IMGS_URL} from "../../../config";
import {Link, useNavigate} from "react-router-dom";
import styles from './ProductCard.module.scss';
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faHeart} from "@fortawesome/free-solid-svg-icons";
import {useDispatch, useSelector} from "react-redux";
import {getFavorites, toggleFavorite} from "../../../store/FavoriteRedux";


function ProductCard ({product}) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const favorites = useSelector(getFavorites);
    const isFavorite = favorites.includes(product.id);


    const handleClickFavorite = (productId) => {
        console.log(productId);
        dispatch(toggleFavorite(productId))
    }
    return (
        <Card className={`h-100 ${styles.productCardWrapper}`} onClick={() => navigate(`/single-product/${product.id}`)} style={{ cursor: 'pointer' }}>
            <Card.Img variant="top" src={IMGS_URL + product.imageMain} style={{
                height: '300px',
                width: '100%',
                objectFit: 'contain',
            }}  />
            <Card.Body className="d-flex flex-column justify-content-between">
                <div>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>Price: {product.price} zł</Card.Text>
                    <Card.Text>{product.shortDesc}</Card.Text>
                </div>
            </Card.Body>
            <button
                className={`${styles.favoriteButton} btn btn-light`}
                onClick={(e) => {
                    e.stopPropagation();
                    handleClickFavorite(product.id);
                }}
            >
                <FontAwesomeIcon
                    icon={faHeart}
                    color={isFavorite ? 'lightcoral' : 'gray'}
                />
            </button>
        </Card>
    )
}

export default ProductCard;