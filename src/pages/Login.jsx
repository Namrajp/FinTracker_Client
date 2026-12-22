import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { SigninForm } from "../components/SigninForm";
import FinancialTips from "../components/FinancialTips";

export const Login = () => {
  return (
    <Container className="p-5">
      <Row className="bg-dark p-5 rounded">
        <Col md={6}>
          <SigninForm />
        </Col>
        <Col onMouseDown={6}>
          <FinancialTips />
        </Col>
      </Row>
    </Container>
  );
};
