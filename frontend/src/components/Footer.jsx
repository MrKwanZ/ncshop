import { Container } from "react-bootstrap";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <p>NCShop &copy; {currentYear}</p>
      </Container>
    </footer>
  );
};

export default Footer;
