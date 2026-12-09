import { useForm } from 'react-hook-form';
import styles from './Footer.module.css';

const Footer = () => {
  const { register, handleSubmit, reset } = useForm();
  
  const onSubmit = (data) => {
    console.log("Подписка оформлена на:", data.email);
    alert(`Вы подписались на рассылку: ${data.email}`);
    reset();
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.contacts}>
          <h2>Contact</h2>
          <p>📞 +7 (499) 350-66-04</p>
          <p>📍 Dubininskaya Ulitsa, 96, Moscow, Russia</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className={styles.subscribeForm}>
            <input {...register("email", { required: true })} placeholder="Ваш Email" />
            <button type="submit">Подписаться</button>
          </form>

        </div>
        <div className={styles.map}>
          <div style={{ background: '#e0e0e0', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             Место для карты
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;