import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function ProductFilters({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  onClear
}) {
  return (
    <Row className="mb-4">
      <Col xs={12} md={4}>
        <Form.Control
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </Col>

      <Col xs={12} md={4}>
        <Form.Select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          <option value="beauty">Beauty</option>
          <option value="skin-care">Skin Care</option>
          <option value="fragrances">Fragrances</option>
        </Form.Select>
      </Col>

      <Col xs={12} md={4}>
        <Form.Select
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </Form.Select>
      </Col>

      <Col xs={12}>
        <button
          className="btn product-button"
          onClick={onClear}
        >
          Clear
        </button>
      </Col>
    </Row>
  );
}

export default ProductFilters