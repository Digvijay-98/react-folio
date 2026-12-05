// import React from 'react'
import { FaStore } from "react-icons/fa6";
import { Link } from "react-router-dom";
// import CartReducer, { cartState } from "../cartReducer/CartReducer";
// import { useReducer } from "react";

const Product = ({ products, dispatch }) => {
    // const [, dispatch] = useReducer(CartReducer, cartState);
    console.log(products);
    return (
        <>

            <div className="col col-md-6 col-lg-3">

                <div className="card mt-4" style={{ width: "18rem" }}>
                    <img src={products.image} className="card-img-top" style={{ height: "250px" }} alt="..." />
                    <div className="card-body">
                        <h5 className="card-title">{products.title}</h5>
                        <h3 className='lead'><i>{products.category}</i></h3>
                        <p className='lead'>
                            Price : &#8377; {products.price}
                            <br />
                            Rating : &#9733;&#9733;&#9733;&#9733;&#9733; {products.rating.rate}
                            <br />
                            Stock: <FaStore /> {products.rating.count}
                        </p>
                        <Link to={`/dash/ProDetails/${products.id}`} className="btn btn-primary">Read More...</Link>
                        <button className="btn btn-success" onClick={() => dispatch({
                            type: "ADD_TO_CART", payload: {
                                prodId: products.id,
                                prodTitle: products.title,
                                prodPrice: products.price
                            }
                        })}>
                            Add to Cart
                        </button>
                    </div>
                </div>

            </div>

        </>
    )
}

export default Product