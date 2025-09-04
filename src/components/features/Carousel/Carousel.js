import { useState } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import { Image } from 'react-bootstrap';
import { IMGS_URL } from '../../../config';
import styles from './Carousel.module.scss';
import { useSelector } from 'react-redux';
import { getCarousel } from '../../../store/CarouselRedux';

function ControlledCarousel() {
  const [index, setIndex] = useState(0);
  const carouselItems = useSelector(getCarousel);
  const handleSelect = (selectedIndex) => {
    setIndex(selectedIndex);
  };

  if (!Array.isArray(carouselItems)) {
    console.warn('carouselItems is not an array:', carouselItems);
    return null;
  }

  return (
    <Carousel
      activeIndex={index}
      onSelect={handleSelect}
      className={styles.carousel}
    >
      {carouselItems.map((item) => (
        <Carousel.Item>
          <Image
            src={IMGS_URL + `${item.name}`}
            alt='Product Image'
            className='carousel-img'
          />
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default ControlledCarousel;
