import React, { useEffect, useState } from 'react'
import { Button, Card, Col, Row, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { decrementQuantity, deleteFromCart, incrementQuantity } from '../redux/slices/cartSlice'
import Products from './Products'

function Cart() {

    const dispatch=useDispatch()
    const [product,setProduct]=useState([])
    const cartArray= useSelector((state)=>state.cart)
    console.log(cartArray);

    useEffect(()=>{
        setProduct(cartArray.items)   
    })
    
    return (
        <div className='vh-100'>
            <div className=' d-flex p-5'>
                <Col className=''>
                    <h3>Product Details</h3>
                    <Card className='p-2'>
                        <Table className="table table-borderless ">
                            <thead>
                                <tr>
                                    <th>id</th>
                                    <th colSpan={2}>Title</th>
                                    <th>Image</th>
                                    <th>Quantity</th>
                                    <th>price</th>
                                    <th>Action</th>
                                </tr>
                            </thead> 
                            <tbody >
                                {
                                    product.length>0?
                                    product.map((item)=>(
                                        <tr>
                                    <td>{item.id}</td>
                                    <td colSpan={2}>{item.title}</td>
                                    <td>
                                        <img src={item.thumbnail} width={'50px'} alt="" />
                                    </td>
                                    <td>
                                        <div className='d-flex justify-content-between'>
                                            <Button onClick={()=>dispatch(decrementQuantity(item))}>-</Button>
                                            <Card className='p-2'>{item.quantity}</Card>
                                            <Button onClick={()=>dispatch(incrementQuantity(item))}>+</Button>
                                        </div>
                                    </td>
                                    <td>{item.totalPrice}</td>
                                    <td>
                                       <Button onClick={()=>dispatch(deleteFromCart(item.id))}  variant='' >
                                         <img src="https://cdn-icons-png.flaticon.com/512/3405/3405244.png" width={'30px'} alt="" />
                                       </Button>
                                    </td>
                                </tr>
                                    ))  
                                :
                                <tr>
                                    <td>nodata</td>
                                </tr>
                                }
                            </tbody>
                        </Table>
                    </Card>

                </Col>
                <Col className='d-flex justify-content-center align-items-center '>
                    <Card style={{ width: '300px', height: '200px', padding: "10px" }}>
                        <div className='text-center p-2 d-flex flex-column gap-3 '>
                            <h5>Cart Summery</h5>
                            <h4>TOTAL :{
                                Math.ceil(cartArray.items.reduce((sum,item)=>sum+item.totalPrice,0))
                                }</h4>
                            <Button>Buy Now</Button>
                        </div>
                    </Card>
                </Col>
            </div>

        </div>
    )
}

export default Cart