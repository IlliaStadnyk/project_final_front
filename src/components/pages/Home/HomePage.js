import { Container } from 'reactstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import ProductCard from '../../features/ProductCard/ProductCard';
import ControlledCarousel from '../../features/Carousel/Carousel';
import Pagination from '../../features/Pagination/Pagination';
import styles from './HomePage.module.scss';
import SearchForm from '../../features/SearchForm/SearchForm';
import { getProducts } from '../../../store/ProductsRedux';

function HomePage() {
  const products = useSelector(getProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentProducts = Array.isArray(products)
    ? products.slice(indexOfFirst, indexOfLast)
    : [];

  const totalPages =
    products && products.length > 0
      ? Math.ceil(products.length / itemsPerPage)
      : 1;

  return (
    <div>
      <Container>
        <ControlledCarousel />
        <SearchForm />
        <div className='row'>
          {currentProducts.map((product, index) => (
            <div
              key={index}
              className={`col-12 col-md-4 mb-2 d-flex ${styles.productElement}`}
            >
              <div className={`h-100 w-100`}>
                <ProductCard product={product} />
              </div>
            </div>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </Container>
    </div>
  );
}

export default HomePage;
