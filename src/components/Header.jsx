import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { TiShoppingCart } from "react-icons/ti";

function Header() {
    return (
        <div>
            <Navbar expand="lg" className="bg-dark">
                <Container>
                    <Navbar.Brand className='text-light fw-bold' href="#home"><TiShoppingCart /><span className='p-2'>ShopNShop</span></Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <Nav.Link className='text-light' href="#">Home</Nav.Link>
                            <Nav.Link className='text-light' href="/Products">AllProducts</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}

export default Header