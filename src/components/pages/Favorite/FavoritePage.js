import {useDispatch, useSelector} from "react-redux";
import {getFavoriteProducts, getFavorites} from "../../../store/FavoriteRedux";
import styles from "../Favorite/FavoritePage.module.scss";
import ProductCard from "../../features/ProductCard/ProductCard";
import {useState} from "react";
import Pagination from "../../features/Pagination/Pagination";
import {Alert, Button} from "react-bootstrap";
import {Link} from "react-router-dom";

function FavoritePage () {
    const dispatch = useDispatch();

    const favoriteProducts = useSelector(getFavoriteProducts);
    console.log(favoriteProducts);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const indexOfLast = currentPage * itemsPerPage;
    const indexOfFirst = indexOfLast - itemsPerPage;
    const currentProducts = favoriteProducts.slice(indexOfFirst, indexOfLast);

    const totalPages = Math.ceil(favoriteProducts.length / itemsPerPage);
    console.log(favoriteProducts.length);
    return (
        <div className='row'>
            {currentProducts.map((product, index) => (
                <div key={index} className={`col-12 col-md-4 mb-4 d-flex ${styles.productElement}`}>
                    <div className={`h-100 w-100`}>
                        <ProductCard product={product} />
                    </div>
                </div>
            ))}
            <div className="d-flex justify-content-center">
                {favoriteProducts.length === 0 ? (
                    <div className="d-flex justify-content-center align-items-center flex-column">
                        <Alert variant="info" className="mt-2">
                            <Alert.Heading>No favorite products</Alert.Heading>
                            <p>You have to favorite product(s)! :)</p>
                        </Alert>
                        <Button variant="primary" as={Link} to={`/`}>
                            Choose favorite products
                        </Button>
                    </div>
                ) : (
                    <Pagination currentPage={currentPage} setCurrentPage={setCurrentPage} totalPages={totalPages} />
                )}
            </div>
        </div>
    )
}

export default FavoritePage;