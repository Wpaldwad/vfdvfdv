import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import styles from './ProductsPage.module.css';

const ProductsPage = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchProducts());
  }, [status, dispatch]);

  return (
    <div>
      <h1 style={{ marginBottom: '30px' }}>All products</h1>
      {status === 'loading' && <p>Загрузка...</p>}
      <div className={styles.grid}>
        {items.map((product) => (
          <div key={product.id} className={styles.card}>
            <Link to={`/product/${product.id}`}>
              <img 
                src={product.image ? `http://localhost:3333${product.image}` : "https://via.placeholder.com/150"} 
                alt={product.title} 
              />
              <h3>{product.title}</h3>
            </Link>
            <p className={styles.price}>{product.price} ₽</p>
            <Button onClick={() => dispatch(addToCart(product))}>В корзину</Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;