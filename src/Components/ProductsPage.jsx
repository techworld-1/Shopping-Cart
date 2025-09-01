import React from "react";
import "./../Cart.css";

const ProductsPage = ({ cart, setCart }) => {
  const products = [
    { id: 1, name: "Good item name", price: 1280, originalPrice: 1500, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop", isNew: true },
    { id: 2, name: "The name of product", price: 280, originalPrice: 500, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop", isNew: true },
    { id: 3, name: "Name of product", price: 280, originalPrice: 1980, image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=300&fit=crop", isNew: true },
    { id: 4, name: "The name of product", price: 280, image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=300&h=300&fit=crop", isNew: true },
    { id: 5, name: "Steam Iron Pro", price: 150, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop", isNew: true },
    { id: 6, name: "Kitchen Mixer", price: 350, image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop", isNew: true },
    { id: 7, name: "Smart Watch", price: 420, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", isNew: true },
    { id: 8, name: "Desktop Computer", price: 1200, image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=300&h=300&fit=crop", isNew: true },
    { id: 9, name: "Desktop Computer", price: 1200, image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=300&h=300&fit=crop", isNew: true },
     { id: 10, name: "Desktop Computer", price: 1200, image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=300&h=300&fit=crop", isNew: true }
  ];

  const addToCart = (product) => {
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  return (
    <div className="products-container">
      <div className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            {product.isNew && <div className="new-badge">NEW</div>}
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <div className="product-pricing">
                <span className="current-price">${product.price}</span>
                {product.originalPrice && (
                  <span className="original-price">${product.originalPrice}</span>
                )}
              </div>
              <button className="add-btn" onClick={() => addToCart(product)}>
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
