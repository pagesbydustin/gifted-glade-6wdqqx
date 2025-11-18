import "./styles.css";
import "bootstrap/dist/css/bootstrap.css";
import Navigation from "./components/Navigation";
import { Container } from "react-bootstrap";
export default function App() {
  return (
    <div className="App">
      <Navigation></Navigation>
      <Container
        style={{
          color: "white",
          padding: "5px",
          width: "80VW",
          background: "gray",
        }}
      >
        <h2 className="h2">To see some magic happen stay tuned</h2>
      </Container>
    </div>
  );
}
