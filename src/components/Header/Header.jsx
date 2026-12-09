import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './Header.module.css';

const Header = () => {
  const { items } = useSelector((state) => state.cart);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>GreenShop</Link>
        <nav className={styles.nav}>
          <Link to="/">Main Page</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/products">All products</Link>
        </nav>
        <Link to="/cart" className={styles.cartBtn}>
          🛒 Cart {totalItems > 0 && `(${totalItems})`}
        </Link>
      </div>
    </header>
  );
};

export default Header;