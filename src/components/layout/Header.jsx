import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { FaSignInAlt } from "react-icons/fa";
import { ImExit } from "react-icons/im";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { TfiDashboard } from "react-icons/tfi";
import { TbTransactionBitcoin } from "react-icons/tb";
import { useUser } from "../../context/UserContext"

export const Header = () => {
  const { user, setUser } = useUser();
  const handleOnLogout = () => {
    // alert('logout')
    // 1. On Logout click, delete `accessJWT` TOKEN from the `localStorage`

    localStorage.removeItem("accessJWT");
    // 2. Reset user object from the state
  setUser({});
  
// 2. Redirect user to login page
  }
  return (
    <Navbar expand="lg" variant='dark' className="bg-body-dark">
      <Container>
        <Link to="/" className='nav-link'><MdOutlineDashboardCustomize />FT</Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
          {
            user?._id ? (
             <>
             <Nav.Link as={Link} to="/dashboard" className='nav-link'><TfiDashboard style={{ marginRight: 5+"px"}}/>Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/transaction" className='nav-link'><TbTransactionBitcoin style={{ marginRight: 5+"px"}}/>Transaction</Nav.Link>
            <Nav.Link as={Link} to="/" className='nav-link' onClick={handleOnLogout}><ImExit style={{ marginRight: 5+"px"}}/>Logout</Nav.Link>

            </>
             ) : ( 
            <>
                <Nav.Link as={Link} to="/signup" className='nav-link'><ImExit style={{ marginRight: 5+"px"}}/>Signup</Nav.Link>
                <Nav.Link as={Link} to="/" className='nav-link'><FaSignInAlt style={{ marginRight: 5+"px"}}/>Login</Nav.Link>
            </>
             )
          } 

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

