import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Spinner from 'react-bootstrap/Spinner';
import Alert from 'react-bootstrap/Alert';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductFilters from './ProductFilters';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('');

  useEffect(() => {
    getProducts()
      .then(data => {
        setProducts(data);
      })
      .catch(error => {
        setError('Something went wrong while loading products.');
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'all' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts];

  if (sort === 'low') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sort === 'high') {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sort === 'rating') {
    sortedProducts.sort((a, b) => b.rating - a.rating);
  }

  function clearFilters() {
    setSearch('');
    setCategory('all');
    setSort('');
  }

  return (
    <Container id="products">
      <h2 className="section-title">Our Products</h2>

      {!loading && !error && (
        <ProductFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          onClear={clearFilters}
        />
      )}

      {loading && (
        <div className="text-center">
          <Spinner animation="border" variant="secondary" />
          <p>Loading products...</p>
        </div>
      )}

      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}

      {!loading && !error && (
        <>
          {sortedProducts.length === 0 ? (
            <p className="text-center">No products found.</p>
          ) : (
            <Row>
              {sortedProducts.map(product => (
                <Col xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <Card className="product-card">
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

                      <Link
                        to={`/product/${product.id}`}
                        className="btn product-button"
                      >
                        View Details
                      </Link>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </>
      )}
    </Container>
  );
}

export default ProductList