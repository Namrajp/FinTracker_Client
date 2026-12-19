import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { SigninForm } from "../components/SigninForm";

export const Login = () => {
  return (
    <Container className="p-5">
      <Row className="bg-dark p-5 rounded">
        <Col md={12}>
          <SigninForm />
        </Col>
      </Row>
    </Container>
  );
};
