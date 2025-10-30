import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Header = () => {
  const { cart } = useContext(CartContext);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        background: "#525cf2ff",
        color: "#fff",
      }}
    >
      {/* Logo / Brand */}
      <Link to="/" style={{ textDecoration: "none", color: "#fff" }}>
        <h1 style={{ margin: 0 }}>🛍️ የሀበሻ ኩኪስ ገጽ የሙከራ ቤት </h1>
      </Link>

      {/* Navigation */}
      <nav>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "1.5rem",
            margin: 0,
            padding: 0,
          }}
        >
          <li>
            <Link to="/" style={{ textDecoration: "none", color: "#fff" }}>
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              style={{ textDecoration: "none", color: "#fff" }}
            >
              Shop
            </Link>
          </li>
          <li>
            <Link to="/login" style={{ textDecoration: "none", color: "#fff" }}>
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/register"
              style={{ textDecoration: "none", color: "#fff" }}
            >
              Register
            </Link>
          </li>
          <li>
            <Link to="/cart" style={{ textDecoration: "none", color: "#fff" }}>
              Cart 🛒 <span>({cart.length})</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;