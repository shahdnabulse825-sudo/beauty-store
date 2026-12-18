
import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import ProductDetails from './ProductDetails';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch('https://dummyjson.com/products/category/beauty'),
      fetch('https://dummyjson.com/products/category/skin-care'),
      fetch('https://dummyjson.com/products/category/fragrances')
    ])
      .then(responses => {
        return Promise.all(responses.map(res => res.json()));
      })
      .then(data => {
        const allProducts = data.flatMap(item => item.products);
        setProducts(allProducts);
      })
      .catch(error => console.log(error));
  }, []);

  if (selectedProduct) {
    return (
      <ProductDetails
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
      />
    );
  }

  return (
    <Container id="products">
      <h2 className="section-title">Our Products</h2>

      <div className="products-container">
        {products.map(product => (
          <Card className="product-card" key={product.id}>
            <Card.Img
              variant="top"
              src={product.thumbnail}
              alt={product.title}
            />

            <Card.Body>
              <Card.Title>{product.title}</Card.Title>

              <Card.Text>
                {product.category}
              </Card.Text>

              <h5 className="product-price">
                ${product.price}
              </h5>

              <Button
                className="product-button"
                onClick={() => setSelectedProduct(product)}
              >
                View Details
              </Button>
            </Card.Body>
          </Card>
        ))}
      </div>
    </Container>
  );
}

export default ProductList;
