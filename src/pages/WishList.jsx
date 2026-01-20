import React, { useEffect, useState } from 'react'
import { Card, Button } from 'react-bootstrap'
import { useSelector } from 'react-redux'

function WishList() {
    const [wishList,setWishList]=useState([])

    const wishlistArray=useSelector((state)=>state.wishlist)
    console.log(wishlistArray);

    useEffect(()=>{
        setWishList(wishlistArray.items)
    })

    
  return (
    <div>
        <div className=' d-flex justify-content-start gap-2 flex-wrap p-2 '>
                {
                    wishList.length>0?
                    wishList.map((item)=>(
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
                            <Button variant="primary">Remove From Wishlist</Button>
                            <Button variant="primary">Add To Cart</Button>
                        </div>
                    </Card.Body>
                </Card>
                    ))
                :
                <div className=' d-flex justify-content-center align-items-center vh-100'>
                    <div>
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCoaBLspLuiusYGcq2FhfQLHeQ2lah4trBtA&s" alt="" />
                    <h4>your wishList is empty !</h4>
                    </div>
                </div>

                }
            </div>
    </div>
  )
}

export default WishList