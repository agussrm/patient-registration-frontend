import { Link } from 'react-router-dom';
import styles from './NavBar.module.css';

function NavBar() {
  return (
    <nav className={styles.nav}>
      <img src="/favicon.svg" alt="Patient Registration" width={30} height={30}/>
      <Link to="/" className={styles.link}>Home</Link>|
      <Link to="/patients/new" className={styles.link}>Create patient</Link>
    </nav>
  );
}

export default NavBar;
