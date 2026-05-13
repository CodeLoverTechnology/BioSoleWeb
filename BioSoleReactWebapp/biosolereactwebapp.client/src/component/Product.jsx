import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBiosolProductList, getProductDetails, baseurl } from "../services/productServices";
import { X, ShieldCheck, Package, Leaf, Droplets, CheckCircle2 } from "lucide-react";

export default function Product({ showAll }) {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);

    // =========================================
    // LOAD PRODUCTS
    // =========================================
    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);

            const response = await getBiosolProductList();

            console.log(response);

            // if api returns response.data
            setProducts(response);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    // =========================================
    // PRODUCT DETAILS
    // =========================================
    const handleProductDetails = async (id) => {
        try {
            const response = await getProductDetails(id);

            console.log(response);

            setSelectedProduct(response);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <>            
            <section className="products-section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-tag">
                            OUR PRODUCTS
                        </h2>

                        <p>
                            High-quality aqua products designed
                            with modern research and innovation.
                        </p>
                    </div>

                    {/* LOADING */}
                    {loading ? (
                        <div className="loading-box">
                            Loading Products...
                        </div>
                    ) : (
                        <div className="product-grid">
                                {(showAll ? products : products.slice(0, 4)).map((product, index) => (
                                <div
                                    key={index}
                                    className={`product-card ${product.color || "green"
                                        }`}
                                >
                                    {/* IMAGE */}
                                    <div className="product-image">
                                        <img
                                            src={`${baseurl}${product.productImage}`}
                                            alt={product.productName}
                                        />
                                    </div>

                                    {/* CONTENT */}
                                    <div className="product-content">
                                        <h3>
                                            {product.productName}
                                        </h3>

                                        <p>
                                            {product.productTitle}
                                        </p>                                        

                                        <button
                                            className="details-btn"
                                            onClick={() =>
                                                handleProductDetails(product.productId)}>
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {!showAll && (
                    <div className="btn-wrapper">
                        <Link to="/products" className="primary-btn">
                            Click here more Products
                        </Link>
                    </div>
                )}
            </section>

            {/* MODAL */}
            {selectedProduct && (
                <div className="product-modal-overlay">
                    <div className="product-modal">
                        {/* CLOSE BUTTON */}
                        <button
                            className="close-btn"
                            onClick={() =>
                                setSelectedProduct(null)
                            }
                        >
                            <X size={28} />
                        </button>

                        {/* LEFT */}
                        <div className="modal-left">
                            <div className="modal-image-box">
                                <img src={`${baseurl}${selectedProduct.productImage}`} alt={selectedProduct.productName}/>
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="modal-right">
                            <span className="product-badge">
                                Premium Aqua Product
                            </span>

                            <h2>
                                {
                                    selectedProduct.productName
                                }
                            </h2>

                            <p className="modal-desc">
                                {
                                    selectedProduct.productTitle
                                }
                            </p>

                            {/* INFO BOXES */}
                            <div className="info-grid">
                                <div className="info-card">
                                    <Leaf />

                                    <div>
                                        <h4>
                                            Constituents
                                        </h4>

                                        <p>
                                            {
                                                selectedProduct.constituents
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <Package />

                                    <div>
                                        <h4>
                                            Presentation
                                        </h4>

                                        <p>
                                            {
                                                selectedProduct.presentation
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <Droplets />

                                    <div>
                                        <h4>Dosage</h4>

                                        <p>
                                            {
                                                selectedProduct.dosage
                                            }
                                        </p>
                                    </div>
                                </div>

                                <div className="info-card">
                                    <ShieldCheck />

                                    <div>
                                        <h4>Storage Instructions</h4>
                                        <p>
                                            {
                                                selectedProduct.storage
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* FEATURES */}
                            <div className="features-section">
                                <h3>
                                    Key Features &
                                    Benefits
                                </h3>

                                <div className="feature-list">
                                    {selectedProduct.features && selectedProduct.features.map((item,index) => (
                                                <div className="feature-item" key={ index }>
                                                    <CheckCircle2 size={ 18 }/>
                                                    <span>
                                                        {
                                                            item
                                                        }
                                                    </span>
                                                </div>
                                            )
                                        )}
                                </div>
                            </div>

                            {/* BUTTONS */}
                            <div className="modal-buttons">
                                <Link
                                    to="/contact"
                                    className="primary-btn"
                                >
                                    Contact Now
                                </Link>


                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}