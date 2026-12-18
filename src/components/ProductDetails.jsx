import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';

function ProductDetails(props) {
  return (
    <Container>
      <Button
        className="back-button"
        onClick={props.onBack}
      >
        Back to Products
      </Button>

      <div className="product-details">
        <div>
          <img
            src={props.product.thumbnail}
            alt={props.product.title}
            className="details-image"
          />
        </div>

        <div>
          <h2>{props.product.title}</h2>

          <p>{props.product.description}</p>

          <p>Category: {props.product.category}</p>

          <h4 className="product-price">
            ${props.product.price}
          </h4>

          <p>Rating: {props.product.rating}</p>
        </div>
      </div>
    </Container>
  );
}

export default ProductDetails;
