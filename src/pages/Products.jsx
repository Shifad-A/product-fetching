import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

function Products() {
    //1. Define URL
    const baseUrl = 'https://dummyjson.com/products'

    //4. create a state for holding products
    const [products, setProducts] = useState([])

    // 2. Define a function to fetch data from the url
    const getData = async () => {
        const response = await fetch('https://dummyjson.com/products')
        const productData = await response.json()
        console.log(productData.products);
        setProducts(productData.products)
    }

    //3. call the api function
    useEffect(() => {
        getData()
    }, [])
    console.log(products);

    return (
        <div>
            <section>
                <h1 className='text-center p-3 fw-bold'>All products</h1>
                <Row className='p-5 d-flex flex-wrap'>
                    {products.length > 0 ?
                        products.map((item) => (
                            <Col className='p-4'>
                                <Link to={`/viewProducts/${item.id}`} style={{ textDecoration: 'none' }}>
                                    <Card style={{ width: '18rem', }}>
                                        <Card.Img variant="top" src={item.thumbnail} />
                                        <Card.Body>
                                            <Card.Title>{item.title}</Card.Title>
                                            <Card.Text>
                                                ${item.price}
                                            </Card.Text>
                                            <div className='d-flex justify-content-between'>
                                                <Button variant="dark">Buy</Button>
                                                <Button variant="dark">Add To Cart</Button>
                                            </div>

                                        </Card.Body>
                                    </Card>
                                </Link>
                            </Col>

                        ))
                        : "Empty"}

                </Row>
            </section>
        </div>
    )
}

export default Products