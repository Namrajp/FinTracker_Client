import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { FaSignInAlt } from "react-icons/fa";
import { ImExit } from "react-icons/im";
import { MdOutlineDashboardCustomize } from "react-icons/md";
export const Header = () => {
  return (
    <Navbar expand="lg" variant='dark' className="bg-body-dark">
      <Container>
        <Navbar.Brand href="#home"><MdOutlineDashboardCustomize style={{ marginRight: 5+"px"}}/>FT</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link to="/signup" className='nav-link'><ImExit style={{ marginRight: 5+"px"}}/>Signup</Link>
            <Link to="/" className='nav-link'><FaSignInAlt style={{ marginRight: 5+"px"}}/>Login</Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

