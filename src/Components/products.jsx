import axios from "axios";
import styles from "../products.module.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  async function fetchProducts() {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function handleClick(id) {
    navigate(`/products/${id}`);
  }

  function Asc() {
    const sorted = [...products].sort((a, b) => a.price - b.price);
    setProducts(sorted);
  }

  function Desc() {
    const sorted = [...products].sort((a, b) => b.price - a.price);
    setProducts(sorted);
  }

  if (products.length == 0) 
    return <h1 className={styles.load}>Loading Products...</h1>;


  return (
    <>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <a className="navbar-brand">Navbar</a>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                  Price
                </a>
                <ul className="dropdown-menu">
                  <li><button className="dropdown-item" onClick={Asc}>Low to High</button></li>
                  <li><button className="dropdown-item" onClick={Desc}>High to Low</button></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <h1 style={{ textAlign: "center", backgroundColor: "aliceblue" }}>Products</h1>
      <div className={styles.container}>
        {products.map((product) => (
          <div key={product.id} className={styles.cards}>
            <img src={product.image} alt={product.title} width="200" height={"200"} />
            <h2>{product.title.slice(0, 50)}...</h2>
            <p>{product.category}</p>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => handleClick(product.id)}>View Details</button>&nbsp;
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Products;
