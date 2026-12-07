import { clearJwt, getJwt } from "../api/localStorage";
import styles from "../styles/nav.module.css";
import { Link } from "react-router";

function Navbar({ loggedIn, setLoggedIn }) {

  function logout() {
    console.log(getJwt());

    clearJwt();
    alert("You have been logged out");
    setLoggedIn(false);
  }
  return (
    <nav className={styles["nav-bar"]}>
      <h1>
        <Link to="/" className={styles["link-style"]}>
          Yomu
        </Link>
      </h1>

      <div className={styles["button-wrapper"]}>
        {!loggedIn ? (
          <>
            <button>
              <Link to="/login" className={styles["link-style"]}>
                Login
              </Link>
            </button>
            <button>Get Started</button>
          </>
        ) : (
          <button onClick={logout}>Logout</button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
