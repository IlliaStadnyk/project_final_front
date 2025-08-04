import { Container } from 'reactstrap';
import { useDispatch, useSelector } from 'react-redux';
import {useEffect, useState} from 'react';
import { fetchProducts } from '../../../store/ProductsRedux';
import ProductCard from '../../features/ProductCard/ProductCard';
import { Button } from 'react-bootstrap';
import ControlledCarousel from "../../features/Carousel/Carousel";

const HomePage = () => {
  const products = useSelector((state) => state.products);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(products.length / itemsPerPage);

    return (
    <div>
      <Container>
        <ControlledCarousel />
        <div className='row'>
            {currentProducts.map((product, index) => (
                <div key={index} className='col-12 col-md-4 mb-4 d-flex'>
                    <div className="h-100 w-100">
                        <ProductCard product={product} />
                    </div>
                </div>
            ))}
        </div>

        <nav>
            <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(currentPage - 1)}>
                        Previous
                    </button>
                </li>
                {[...Array(totalPages)].map((_, i) => (
                    <li
                        key={i}
                        className={`page-item ${currentPage === i + 1 ? 'active' : ''}`}
                    >
                        <button className="page-link" onClick={() => setCurrentPage(i + 1)}>
                            {i + 1}
                        </button>
                    </li>
                ))}
                <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                    <button className="page-link" onClick={() => setCurrentPage(currentPage + 1)}>
                        Next
                    </button>
                </li>
            </ul>
        </nav>
      </Container>
    </div>
  );
};

export default HomePage;
