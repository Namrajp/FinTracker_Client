import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { FaSignInAlt } from "react-icons/fa";
import { ImExit } from "react-icons/im";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { TfiDashboard } from "react-icons/tfi";
import { TbTransactionBitcoin } from "react-icons/tb";
export const Header = () => {
  return (
    <Navbar expand="lg" variant='dark' className="bg-body-dark">
      <Container>
        <Link to="/" className='nav-link'><MdOutlineDashboardCustomize />FT</Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link to="/signup" className='nav-link'><ImExit style={{ marginRight: 5+"px"}}/>Signup</Link>
            <Link to="/" className='nav-link'><FaSignInAlt style={{ marginRight: 5+"px"}}/>Login</Link>
            <Link to="/dashboard" className='nav-link'><TfiDashboard style={{ marginRight: 5+"px"}}/>Dashboard</Link>
            <Link to="/transaction" className='nav-link'><TbTransactionBitcoin style={{ marginRight: 5+"px"}}/>Transaction</Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

