import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/slices/productsSlice';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import { addToCart } from '../../store/slices/cartSlice';
import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';
import styles from './HomePage.module.css';

const HomePage = () => {
  const dispatch = useDispatch();
  const { items: products, status: prodStatus } = useSelector((state) => state.products);
  const { items: categories, status: catStatus } = useSelector((state) => state.categories);

  useEffect(() => {
    if (prodStatus === 'idle') dispatch(fetchProducts());
    if (catStatus === 'idle') dispatch(fetchCategories());
  }, [dispatch, prodStatus, catStatus]);

  return (
    <div className={styles.home}>
      <section className={styles.banner}>
        <div className={styles.bannerContent}>
          <h1>Amazing Discounts on Garden Products!</h1>
          <Link to="/products"><Button>Check out</Button></Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Categories</h2>
          <Link to="/categories">All categories &rarr;</Link>
        </div>
        <div className={styles.categoriesGrid}>
          {categories.slice(0, 4).map((cat) => (
            <Link to={`/products?category=${cat.id}`} key={cat.id} className={styles.categoryCard}>
              <img src={cat.image ? `http://localhost:3333${cat.image}` : "https://via.placeholder.com/150"} alt={cat.title} />
              <p>{cat.title}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.saleBanner}>
        <div className={styles.saleText}>
          <h2>5% off on the first order</h2>
          <div style={{background: 'white', padding: '20px', borderRadius: '8px', marginTop: '20px'}}>
             <input type="text" placeholder="Name" style={{display: 'block', width: '100%', marginBottom: '10px', padding: '10px'}} />
             <input type="text" placeholder="Phone number" style={{display: 'block', width: '100%', marginBottom: '10px', padding: '10px'}} />
             <Button>Get a discount</Button>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2>Sale</h2>
          <Link to="/products">All products &rarr;</Link>
        </div>
        <div className={styles.productsGrid}>
          {prodStatus === 'loading' && <p>Загрузка...</p>}
          {products.slice(0, 4).map((product) => (
            <div key={product.id} className={styles.productCard}>
              <Link to={`/product/${product.id}`}>
                <img src={product.image ? `http://localhost:3333${product.image}` : "https://via.placeholder.com/150"} alt={product.title} />
                <h3>{product.title}</h3>
              </Link>
              <p className={styles.price}>{product.price} ₽</p>
              <Button onClick={() => dispatch(addToCart(product))}>В корзину</Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;