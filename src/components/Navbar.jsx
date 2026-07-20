import styles from "../styles/nav.module.css";

function Navbar() {
  return (
    <nav className={styles["nav-bar"]}>
      <h1>Yomu</h1>

      <div className={styles["button-wrapper"]}>
        <button>Login</button>
        <button>Get Started</button>
      </div>
    </nav>
  );
}

export default Navbar;
