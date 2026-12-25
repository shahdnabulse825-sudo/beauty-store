
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import { getProducts } from '../api/productsApi';

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');

    getProducts()
      .then(data => {
        const selectedProduct = data.find(item => item.id === Number(id));

        if (selectedProduct) {
          setProduct(selectedProduct);
        } else {
          setError('Product not found.');
        }
      })
      .catch(error => {
        setError('Something went wrong while loading the product.');
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Container className="text-center">
        <Spinner animation="border" variant="secondary" />
        <p>Loading product...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <Alert variant="danger">
          {error}
        </Alert>

        <Link to="/" className="btn back-button">
          Back to Products
        </Link>
      </Container>
    );
  }

  return (
    <Container>
      <Link to="/" className="btn back-button">
        Back to Products
      </Link>

      <div className="product-details">
        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="details-image"
          />
        </div>

        <div>
          <h2>{product.title}</h2>

          <p>{product.description}</p>

          <p>Category: {product.category}</p>

          <h4 className="product-price">
            ${product.price}
          </h4>

          <p>Rating: {product.rating}</p>
        </div>
      </div>
    </Container>
  );
}

export default ProductDetails
