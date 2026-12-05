// import React from 'react'
import { useEffect, useState } from 'react';
import { getProductsbyId } from '../Api/EcomApi';
import { Link, useParams } from 'react-router-dom'

const ProDetails = () => {
    const { DIG } = useParams()
    console.log(DIG);
    const [product, setproduct] = useState()
    // const [loading, setLoading] = useState(true);

    async function fetchProducts(DIG) {
        const data = await getProductsbyId(DIG)
        setproduct(data)
    }

    useEffect(()=> {
        fetchProducts()
    },[DIG])

    //   if (loading) {
    //     return (
    //         <div className="container text-center mt-5">
    //             <div className="spinner-border text-primary"></div>
    //             <p className="mt-2">Loading product...</p>
    //         </div>
    //     );
    // }

    return (
        <>

            <Link to='/dash' >Back</Link>
            <div className="container my-5">

            {/* Back Button */}
            <div className="mb-4">
                <Link to="/dash" className="btn btn-outline-secondary">
                    <i className="bi bi-arrow-left"></i> Back
                </Link>
            </div>

            <div className="card shadow-lg border-0 p-3">
                <div className="row g-4 align-items-center">

                    {/* Product Image */}
                    <div className="col-md-5 text-center">
                        <img
                            src={product?.image}
                            alt={product?.title}
                            className="img-fluid p-4"
                            style={{
                                maxHeight: '400px',
                                objectFit: 'contain'
                            }}
                        />
                    </div>

                    {/* Product Details */}
                    <div className="col-md-7">
                        <div className="card-body">

                            <span className="badge bg-primary mb-3">
                                {product?.category}
                            </span>

                            <h2 className="fw-bold mb-3">
                                {product?.title}
                            </h2>

                            <h3 className="text-success fw-bold mb-3">
                                ${product?.price}
                            </h3>

                            <p className="text-muted">
                                {product?.description}
                            </p>

                            {/* Rating */}
                            {/* <div className="mb-4">
                                <span className="text-warning">
                                    ★★★★★
                                </span>
                                <span className="ms-2">
                                    {product.rating?.rate} / 5
                                </span>
                                <span className="text-muted ms-2">
                                    ({product.rating?.count} reviews)
                                </span>
                            </div> */}

                            {/* Buttons */}
                            <div className="d-flex gap-3 flex-wrap">
                                <button className="btn btn-primary btn-lg">
                                    <i className="bi bi-cart-plus me-2"></i>
                                    Add to Cart
                                </button>

                                <Link
                                    to="/dash"
                                    className="btn btn-outline-dark btn-lg"
                                >
                                    Continue Shopping
                                </Link>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
        </>
    )
}

export default ProDetails


