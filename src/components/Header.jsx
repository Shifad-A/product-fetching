import React from 'react'
import { Button } from 'react-bootstrap';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { TiShoppingCart } from "react-icons/ti";
import { Link } from 'react-router-dom';


function Header() {
    return (
        <div>
            <Navbar expand="lg" className="bg-dark">
                <Container>
                    <Navbar.Brand className='text-light fw-bold' href="#home"><TiShoppingCart /><span className='p-2'>ShopNShop</span></Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto d-flex gap-2">
                            <Link className='text-light' to="#">
                                <Button variant="outline-light">Home</Button>
                            </Link>
                            <Link className='text-light' to="/Products">
                                <Button variant="outline-light">AllProducts</Button>
                            </Link>
                            <Link className='text-light' to="/cart">
                                <Button variant="outline-light">cart</Button>

                            </Link>
                            <Link className='text-light' to="/wishlist">
                                <Button variant="outline-light">wishlist</Button>

                            </Link>

                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}

export default Header