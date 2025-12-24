import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Menu data with image paths
const menuItems = [
  { id: 1, name: "Grilled Chicken", price: 420, image: "/images/grilled-chicken.jpg", premium: true },
  { id: 2, name: "Chicken Wings", price: 350, image: "/images/chicken-wings.jpg" },
  { id: 3, name: "Special Recipe", price: 450, image: "/images/chicken-special.jpg" },
  { id: 4, name: "BBQ Chicken", price: 400, image: "/images/bbq-chicken.jpg" },
  { id: 5, name: "Family Special", price: 800, image: "/images/family-special.jpg" },
  { id: 6, name: "French Fries", price: 200, image: "/images/french-fries.jpg" },
  { id: 7, name: "Chicken Burger", price: 380, image: "/images/chicken-burger.jpg", premium: true },
  { id: 8, name: "Chicken Pizza(medium)", price: 800, image: "/images/chicken-pizza.jpg" },
  { id: 9, name: "Apple Juice", price: 120, image: "/images/apple-juice.jpeg" },
  { id: 10, name: "Mango Juice", price: 120, image: "/images/mango-juice.jpg" },
  { id: 11, name: "Mixed Special", price: 120, image: "/images/mixed-special.jpg", premium: true },
  { id: 12, name: "Soda(300ml)", price: 120, image: "/images/soda.jpg" },
  // { id: 6, name: "Ice Cream", price: 180, image: "/images/ice-cream.jpg" }
];

// Slideshow images
const slideshowImages = [
  "/images/slideshow1.jpg",
  "/images/slideshow2.jpg",
  "/images/slideshow3.jpg"
];

function App() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const addToCart = (item) => {
    setCart((prevCart) => [...prevCart, item]);
  };

  const totalAmount = cart.reduce((acc, item) => acc + item.price, 0);

  const goToCheckout = () => {
    if (cart.length === 0) {
      alert('Oops! 🛒 Your cart is empty. Let’s fill it up first!');
      return;
    }
    localStorage.setItem('totalAmount', totalAmount);
    localStorage.setItem('cartItems', JSON.stringify(cart));
    navigate('/checkout');
  };

  return (
    <div style={styles.page}>
      <div style={styles.centeredContainer}>
        <div style={styles.contentWrapper}>
          <h1 style={styles.header}>🍗 Welcome to KwakwaChicken — Where Every Bite Sings! 🎶</h1>

          {/* Slideshow */}
          <div style={styles.slideshowContainer}>
            <div style={styles.slideshow}>
              {slideshowImages.map((image, index) => (
                <div
                  key={index}
                  style={{
                    ...styles.slide,
                    opacity: index === currentSlide ? 1 : 0,
                    zIndex: index === currentSlide ? 1 : 0
                  }}
                >
                  <img
                    src={image}
                    alt={`Slide ${index + 1}`}
                    style={styles.slideImage}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/1200x400?text=Welcome+to+KwakwaChicken!';
                    }}
                  />
                </div>
              ))}
            </div>
            <div style={styles.slideshowDots}>
              {slideshowImages.map((_, index) => (
                <button
                  key={index}
                  style={{
                    ...styles.dot,
                    backgroundColor: index === currentSlide ? '#ff9800' : '#ccc'
                  }}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Menu Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>😋 Pick Your Favorites</h2>
            <div style={styles.menuGrid}>
              {menuItems.map(item => (
                <div key={item.id} style={styles.menuItem}>
                  <div style={styles.imageContainer}>
                    <img
                      src={item.image}
                      alt={item.name}
                      style={styles.foodImage}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x150?text=KwakwaChicken';
                      }}
                    />
                    {item.premium && <span style={styles.premiumBadge}>🌟 Premium</span>}
                  </div>
                  <h3 style={styles.itemName}>{item.name}</h3>
                  <p style={styles.itemPrice}>KES {item.price}</p>
                  <button onClick={() => addToCart(item)} style={styles.addButton}>
                    ➕ Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Section */}
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>🛒 Your Cart ({cart.length})</h2>
            {cart.length === 0 ? (
              <p style={styles.emptyCart}>Your cart looks hungry! 🛒 Add some joy to it!</p>
            ) : (
              <>
                <div style={styles.cartItems}>
                  {cart.map((item, index) => (
                    <div key={index} style={styles.cartItem}>
                      <div style={styles.cartItemImage}>
                        <img
                          src={item.image}
                          alt={item.name}
                          style={styles.cartImage}
                        />
                      </div>
                      <div style={styles.cartItemDetails}>
                        <span style={styles.cartItemName}>{item.name}</span>
                        <span style={styles.cartItemPrice}>KES {item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={styles.totalContainer}>
                  <h3 style={styles.totalText}>🧾 Total: KES {totalAmount}</h3>
                  <button onClick={goToCheckout} style={styles.checkoutButton}>
                    ✨ Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)",
    fontFamily: "'Poppins', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    overflowX: "hidden",
  },
  centeredContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    padding: "20px",
  },
  contentWrapper: {
    width: "100%",
    maxWidth: "1200px",
  },
  header: {
    textAlign: "center",
    color: "#222",
    marginBottom: "40px",
    fontSize: "36px",
    fontWeight: "700",
    textShadow: "1px 1px 3px rgba(0,0,0,0.1)",
  },
  slideshowContainer: {
    width: '100%',
    marginBottom: '40px',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
    position: 'relative',
  },
  slideshow: {
    width: '100%',
    height: '400px',
    position: 'relative',
  },
  slide: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    transition: 'opacity 1s ease-in-out',
  },
  slideImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  slideshowDots: {
    position: 'absolute',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    display: 'flex',
    gap: '10px',
    zIndex: 2,
  },
  dot: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  section: {
    background: "white",
    borderRadius: "20px",
    boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
    padding: "30px",
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "28px",
    color: "#333",
    marginBottom: "25px",
    textAlign: "center",
  },
  menuGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "30px",
  },
  menuItem: {
    background: "#fafafa",
    borderRadius: "15px",
    overflow: "hidden",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
  },
  imageContainer: {
    width: "100%",
    height: "160px",
    overflow: "hidden",
    position: "relative",
  },
  foodImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.4s ease",
  },
  premiumBadge: {
    position: "absolute",
    top: "10px",
    right: "10px",
    backgroundColor: "#ff9800",
    color: "white",
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "bold",
  },
  itemName: {
    fontSize: "20px",
    margin: "15px",
    fontWeight: "600",
    color: "#444",
  },
  itemPrice: {
    fontSize: "16px",
    margin: "0 15px 15px",
    color: "#888",
  },
  addButton: {
    margin: "0 15px 15px",
    padding: "10px",
    backgroundColor: "#ff9800",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s, transform 0.3s",
  },
  emptyCart: {
    textAlign: "center",
    color: "#777",
    fontStyle: "italic",
    marginTop: "15px",
  },
  cartItems: {
    marginBottom: "20px",
    maxHeight: "300px",
    overflowY: "auto",
  },
  cartItem: {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
    gap: "10px",
  },
  cartItemImage: {
    width: "50px",
    height: "50px",
    borderRadius: "10px",
    overflow: "hidden",
  },
  cartImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  cartItemDetails: {
    flex: 1,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cartItemName: {
    fontSize: "16px",
    fontWeight: "500",
    color: "#333",
  },
  cartItemPrice: {
    fontSize: "16px",
    color: "#888",
  },
  totalContainer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderTop: "1px solid #eee",
    paddingTop: "15px",
  },
  totalText: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#333",
  },
  checkoutButton: {
    padding: "12px 25px",
    backgroundColor: "#ff9800",
    color: "white",
    border: "none",
    borderRadius: "10px",
    fontWeight: "600",
    fontSize: "18px",
    cursor: "pointer",
    transition: "background-color 0.3s, transform 0.3s",
  },
};

export default App;
