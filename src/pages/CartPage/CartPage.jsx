import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../../store/slices/cartSlice';
import Button from '../../components/Button/Button';
import styles from './CartPage.module.css';

const CartPage = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className={styles.cart}>
      <h1>Shopping cart</h1>
      {items.length === 0 ? (
        <p>Корзина пуста</p>
      ) : (
        <div className={styles.cartContent}>
          <div className={styles.itemsList}>
            {items.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <img 
  src={
    item.image 
      ? (item.image.startsWith('http') ? item.image : `http://localhost:3333${item.image}`) 
      : "https://via.placeholder.com/100"
  } 
  alt={item.title} 
  style={{ width: '100%', height: '100px', objectFit: 'contain' }} 
/>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.price} ₽ x {item.quantity}</p>
                </div>
                <Button onClick={() => dispatch(removeFromCart(item.id))}>Удалить</Button>
              </div>
            ))}
            <Button onClick={() => dispatch(clearCart())}>Очистить корзину</Button>
          </div>
          
          <div className={styles.orderDetails}>
            <h2>Order details</h2>
            <p>Total: <strong>{totalPrice} ₽</strong></p>
            <Button>Checkout</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;