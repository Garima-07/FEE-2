import "./ProductCart.css";

function ProductCart() {
    const products = [
        {
            name: "iPhone 17",
            description: "Latest Apple smartphone with powerful performance",
            stock: 5,
            price: 80000,
            image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd"
        },
        {
            name: "Samsung Galaxy S25",
            description: "Premium Android smartphone with amazing camera",
            stock: 8,
            price: 75000,
            image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c"
        },
        {
            name: "MacBook Air",
            description: "Lightweight laptop with powerful performance",
            stock: 4,
            price: 110000,
            image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=800&q=80"
        },
        {
            
            name: "Sony Headphones",
            description: "Wireless headphones with noise cancellation",
            stock: 10,
            price: 25000,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
        }
    ];

    return (
        <div className="product-container">
            {products.map((product, index) => (
                <div className="product-card" key={index}>

                    <img
                        src={product.image}
                        alt={product.name}
                    />

                    <div className="product-details">

                        <h2>{product.name}</h2>

                        <p>{product.description}</p>

                        <p>
                            <b>Stock:</b> {product.stock}
                        </p>

                        <h3>₹{product.price}</h3>

                        <div className="buttons">
                            <button className="buy-btn">
                                Buy Now
                            </button>

                            <button className="cart-btn">
                                Add to Cart
                            </button>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default ProductCart;