import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../../store/slices/categoriesSlice';
import { Link } from 'react-router-dom';
import styles from './CategoriesPage.module.css';

const CategoriesPage = () => {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.categories);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCategories());
  }, [status, dispatch]);

  return (
    <div>
      <h1 style={{ marginBottom: '30px' }}>Categories</h1>
      {status === 'loading' && <p>Загрузка...</p>}
      <div className={styles.grid}>
        {items.map((cat) => (
          <Link to={`/products?category=${cat.id}`} key={cat.id} className={styles.card}>
            <img 
              src={cat.image ? `http://localhost:3333${cat.image}` : "https://via.placeholder.com/200"} 
              alt={cat.title} 
            />
            <p>{cat.title}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;