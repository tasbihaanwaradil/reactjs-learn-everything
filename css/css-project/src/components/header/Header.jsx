import styles from "../header/Header.module.css";
import styles2 from "../button/Button.module.css";

const Header = () => {
  return (
    <div className={styles.header}>
      <h3>Tasbiha</h3>
      <button className={styles2.btn}>Header Page btn</button>
    </div>
  );
};

export default Header;
