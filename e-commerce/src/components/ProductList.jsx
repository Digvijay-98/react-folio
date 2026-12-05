
import { useState } from "react";
import Product from "./Product";

const ProductList = ({ products, category = [] }) => {
    const [searchIn, setSearchIn] = useState("");
    const [catSearch, setCatSearch] = useState("");

    const filteredProducts = products.filter((prod) => {
        const searchMatch = prod.title
            ?.toLowerCase()
            .includes(searchIn.toLowerCase());

        const categoryMatch = catSearch
            ? prod.category === catSearch
            : true;

        return searchMatch && categoryMatch;
    });

    const handleClear = () => {
        setSearchIn("");
        setCatSearch("");
    };

    return (
        <div className="container-fluid py-4 bg-light">
            <div className="container">

                <div className="mb-4">
                    <h2 className="fw-bold">Our Products</h2>
                    <p className="text-muted">
                        Discover products you'll love.
                    </p>
                </div>

                {/* Main Row */}
                <div className="row g-4">

                    {/* LEFT SIDEBAR */}
                    <div className="col-lg-3 col-md-4">
                        <div className="card border-0 shadow-sm p-3">

                            <h5 className="fw-bold mb-3">
                                Filter Products
                            </h5>

                            {/* Search */}
                            <label className="form-label fw-semibold">
                                Search
                            </label>

                            <input
                                type="text"
                                className="form-control mb-3"
                                placeholder="Search products..."
                                value={searchIn}
                                onChange={(e) =>
                                    setSearchIn(e.target.value)
                                }
                            />

                            {/* Category */}
                            <label className="form-label fw-semibold">
                                Category
                            </label>

                            <select
                                className="form-select mb-4"
                                value={catSearch}
                                onChange={(e) =>
                                    setCatSearch(e.target.value)
                                }
                            >
                                <option value="">
                                    All Categories
                                </option>

                                {category.map((c, i) => (
                                    <option key={i} value={c}>
                                        {c}
                                    </option>
                                ))}
                            </select>

                            {/* Clear Button */}
                            <button
                                className="btn btn-outline-dark w-100"
                                onClick={handleClear}
                            >
                                Clear Filters
                            </button>

                        </div>
                    </div>

                    {/* RIGHT PRODUCT SECTION */}
                    <div className="col-lg-9 col-md-8">

                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="fw-semibold mb-0">
                                All Products
                            </h5>

                            <span className="text-muted">
                                {filteredProducts.length} Products
                            </span>
                        </div>

                        <div className="row g-4">

                            {filteredProducts.length === 0 ? (
                                <div className="col-12">
                                    <div className="card border-0 shadow-sm text-center p-5">
                                        <h5>No Products Found!</h5>

                                        <p className="text-muted mb-3">
                                            Try changing your search or filters.
                                        </p>

                                        <button
                                            className="btn btn-dark"
                                            onClick={handleClear}
                                        >
                                            View All Products
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                filteredProducts.map((prod, i) => (
                                    <div
                                        className="col-xl-4 col-lg-6 col-sm-6 col-12"
                                        key={prod.id ?? i}
                                    >
                                        <Product products={prod} />
                                    </div>
                                ))
                            )}

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ProductList;
