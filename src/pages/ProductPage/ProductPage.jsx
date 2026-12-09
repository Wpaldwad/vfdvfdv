import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import Button from '../../components/Button/Button';
import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.products);
  
  // Находим товар по ID из URL
  const product = items.find(p => p.id === parseInt(id));

  if (!product) return <h2>Товар не найден</h2>;

  return (
    <div className={styles.productPage}>
      <div className={styles.imageContainer}>
         <img 
            src={product.image ? `http://localhost:3333${product.image}` : "https://via.placeholder.com/400"} 
            alt={product.title} 
          />
      </div>
      <div className={styles.info}>
        <h1>{product.title}</h1>
        <div className={styles.priceRow}>
          <span className={styles.price}>{product.price} ₽</span>
          {product.discont_price && <span className={styles.oldPrice}>{product.discont_price} ₽</span>}
        </div>
        <p className={styles.description}>{product.description || "Описание товара отсутствует."}</p>
        <Button onClick={() => dispatch(addToCart(product))}>Add to cart</Button>
      </div>
    </div>
  );
};

export default ProductPage;