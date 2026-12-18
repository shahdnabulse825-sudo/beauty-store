import BootstrapNavbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';

import Nav from 'react-bootstrap/Nav';
function Navigation() {
  return (
    <BootstrapNavbar  expand="lg" className="navbar" >
      <Container>
        <BootstrapNavbar.Brand href="/">Beauty Store</BootstrapNavbar.Brand>

        <BootstrapNavbar.Toggle />
        <BootstrapNavbar.Collapse>
          <Nav className="ms-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="#products">Products</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}
export default Navigation;