import React from "react";
import { Navbar, Container } from "react-bootstrap";

export default function Navigation(input) {
  return (
    <div>
      <Navbar bg="dark" data-bs-theme="dark" fixed="top">
        <Container>
          <Navbar.Brand>By Dustin</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end">
            <Navbar.Text>
              Signed in as: <b>Admin</b>
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container style={{ height: "80px" }}></Container>
    </div>
  );
}
