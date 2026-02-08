import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, Links, useNavigate} from 'react-router';
import { newUser } from '../App';
import { FaCartPlus } from "react-icons/fa";

function NavBar() {

let navigate=useNavigate()

  return (
    <Navbar expand="lg" className="nav ">
      <Container fluid>
        <Navbar.Brand href="#">Navbar scroll</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px' }}
            navbarScroll
          >
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/product">Product</Nav.Link>
            <Nav.Link as={Link} to={`/login/${newUser}`}>LogIn</Nav.Link>
            <Nav.Link as={Link} to="/usEffect">UseEffect</Nav.Link>
           <Nav.Link as={Link} to="/todolist">TodoList</Nav.Link>
          <Nav.Link as={Link} to="/addProduct">AddProduct</Nav.Link>
           <Nav.Link as={Link} to="/signUp">Signup</Nav.Link>
           <Nav.Link as={Link} to="/Db">Db</Nav.Link>
          </Nav>
            <Button variant="secondary" onClick={()=>{navigate("/wishlist")}}><FaCartPlus /></Button>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
             
            />
            <Button  variant="outline-dark">Search</Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;