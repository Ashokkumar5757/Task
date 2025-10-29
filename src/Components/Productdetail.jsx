import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styles from "../productdetails.module.css"

function ProductDetails() {
  const [product, setProduct] = useState(null);
  const { id } = useParams();

  async function fetchProducts() {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setProduct(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  }

  useEffect(() => {
    fetchProducts();
  }); 

  {if (!product) 
    return <h1 className={styles.load}>Product Loading...</h1>;
    }

  return (
    <div className={styles.container}>
      <div key={product.id} className={styles.cards}>
        <img src={product.image} alt={product.title} width="200" height={"200"} />
        <h2>{product.title}</h2>
        <p><strong>Description:</strong> {product.description}</p>
        <p><strong>Category:</strong> {product.category}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <button>Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductDetails;
