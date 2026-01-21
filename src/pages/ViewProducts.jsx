import React from 'react'
import { Row, Col } from 'react-bootstrap';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import { useDispatch } from 'react-redux';
import { addToWishlist } from '../redux/slices/wishListSlice';
import { addToCart } from '../redux/slices/cartSlice';


function ViewProducts() {
    const dispatch=useDispatch()
    // 1. get product id from the url
    const { id } = useParams()
    // 1, Define url
    const baseUrl = `https://dummyjson.com/products/${id}`
    const [product, setProduct] = useState({})
    const getData = async () => {
        const res = await fetch(baseUrl)
        const product = await res.json()
        console.log(product);
        setProduct(product)
    }
    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <section>
                <div className='p-5 d-flex justify-content-center'>
                    <div className='p-5'>
                        <img src={product.thumbnail} alt="" width="500px" />
                    </div>
                    <div className='p-5'>
                        <div className='p-5'>
                            <h3 className='text-center p-4'>{product.title}</h3>
                            <p>{product.description}</p>
                            <h4 className='text-center'>$ {product.price}</h4>
                            <div className='d-flex justify-content-between '>
                                <Button onClick={()=>dispatch(addToWishlist(product))} variant="dark">Add To Wishlist</Button>
                                <Button onClick={()=>dispatch(addToCart(product))} variant="dark">Add To Cart</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ViewProducts