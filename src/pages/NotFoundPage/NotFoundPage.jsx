import { Link } from 'react-router-dom';
import Button from '../../components/Button/Button';

const NotFoundPage = () => {
  return (
    <div style={{ textAlign: 'center', padding: '100px 0' }}>
      <h1 style={{ fontSize: '120px', color: '#339933', margin: 0 }}>404</h1>
      <h2>Page Not Found</h2>
      <Link to="/"><Button>Go to Home</Button></Link>
    </div>
  );
};

export default NotFoundPage;