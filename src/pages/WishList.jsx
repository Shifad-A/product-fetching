import React, { useEffect, useState } from 'react'
import { Card, Button } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { deleteProduct } from '../redux/slices/wishListSlice'
import { addToCart } from '../redux/slices/cartSlice'

function WishList() {
    const [wishList, setWishList] = useState([])
    const dispatch=useDispatch()
    const wishlistArray = useSelector((state) => state.wishlist)
    console.log(wishlistArray);

    useEffect(() => {
        setWishList(wishlistArray.items)
    })
    return (
        <div>
            <div className=' d-flex justify-content-center gap-2 flex-wrap p-2 '>
                {
                    wishList.length > 0 ?
                        wishList.map((item) => (
                            <Card style={{ width: '300px' }}>
                                <Card.Img variant="top" src={item.thumbnail} />
                                <Card.Body>
                                    <div className='text-center'>
                                        <Card.Title>{item.title}</Card.Title>
                                        <Card.Text>
                                            19.99
                                        </Card.Text>
                                    </div>
                                    <div className='d-flex gap-3 p-2'>
                                        <Button onClick={()=>dispatch(deleteProduct(item.id))} variant="primary">Remove From Wishlist</Button>
                                        <Button onClick={()=>dispatch(addToCart(item))} variant="primary">Add To Cart</Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        ))
                        :
                        <div className=' d-flex justify-content-center align-items-center vh-100'>
                            <div>
                                <img src="https://i.gifer.com/origin/5d/5d20a530b16e22c86347bb057bceabda.gif" alt="" width={'300px'} />
                                <h4>your wishList is empty !</h4>
                            </div>
                        </div>

                }
            </div>
        </div>
    )
}

export default WishList