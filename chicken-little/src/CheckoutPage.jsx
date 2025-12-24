import axios from 'axios';
import { useState, useEffect } from 'react';
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

function CheckoutPage() {
    const [phone, setPhone] = useState('');
    const [amount, setAmount] = useState(0);
    const [name, setName] = useState('');
    const [tableNumber, setTableNumber] = useState('');
    const [orderType, setOrderType] = useState('eat-here');
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedAmount = localStorage.getItem('totalAmount');
        if (savedAmount) setAmount(savedAmount);

        const savedCartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
        setCartItems(savedCartItems);
        console.log("Cart items loaded from localStorage:", savedCartItems);
    }, []);

    const handlePayment = async () => {
        if (!phone || !amount || !name || !tableNumber) {
            alert('Please fill in all fields.');
            return;
        }

        setLoading(true);

        try {
            //I CHANGED THIS !!!!!
            await axios.post('https://kwakwa-backend.vercel.app/api/stkpush', { phone, amount });
            alert('STK Push sent! Check your phone.');

            await addDoc(collection(db, 'orders'), {
                name,
                tableNumber,
                orderType,
                phone,
                amount: parseFloat(amount),
                cartItems,
                createdAt: serverTimestamp(),
            });

            localStorage.removeItem('cartItems');
            window.location.href = '/Success';
        } catch (error) {
            console.error(error);
            alert('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <div style={styles.card}>

                    {/* New image added here */}
                    <img
                        src="/images/mpesa1.jpg"
                        alt="Checkout"
                        style={styles.image}
                    />

                    <h2 style={styles.title}>Checkout 🛒</h2>

                    <div style={styles.inputGroup}>
                        <input
                            type="text"
                            placeholder="Your Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={styles.input}
                        />
                        <input
                            type="text"
                            placeholder="Table Number"
                            value={tableNumber}
                            onChange={(e) => setTableNumber(e.target.value)}
                            style={styles.input}
                        />
                    </div>

                    <div style={styles.radioGroup}>
                        <label style={styles.radioLabel}>
                            <input
                                type="radio"
                                value="eat-here"
                                checked={orderType === 'eat-here'}
                                onChange={(e) => setOrderType(e.target.value)}
                                style={styles.radioInput}
                            />
                            <span style={styles.radioText}>Eat Here</span>
                        </label>
                        <label style={styles.radioLabel}>
                            <input
                                type="radio"
                                value="take-away"
                                checked={orderType === 'take-away'}
                                onChange={(e) => setOrderType(e.target.value)}
                                style={styles.radioInput}
                            />
                            <span style={styles.radioText}>Take Away</span>
                        </label>
                    </div>

                    <div style={styles.inputGroup}>
                        <input
                            type="text"
                            placeholder="M-PESA Number (0712...)"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            style={styles.input}
                        />
                        <input
                            type="number"
                            placeholder="Total Amount (KES)"
                            value={amount}
                            disabled
                            style={styles.amountInput}
                        />
                    </div>

                    <button
                        onClick={handlePayment}
                        style={styles.button}
                        disabled={loading}
                    >
                        {loading ? 'Processing...' : 'Pay Now 💳'}
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)",
        display: "flex",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflow: "hidden",
    },
    container: {
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
    },
    card: {
        background: "white",
        padding: "40px 30px",
        borderRadius: "15px",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
        width: "100%",
        maxWidth: "500px",
        textAlign: "center",
    },
    image: {
        width: "250px",
        height: "100px",
        objectFit: "cover",
        // borderRadius: "0",
        marginBottom: "20px",
    },
    title: {
        marginBottom: "30px",
        fontSize: "28px",
        color: "#333",
        fontWeight: "600",
    },
    inputGroup: {
        marginBottom: "15px",
    },
    input: {
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        fontSize: "16px",
        background: "#fafafa",
        color: "#000",
    },
    amountInput: {
        width: "100%",
        padding: "14px",
        marginBottom: "15px",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        fontSize: "16px",
        backgroundColor: "#f5f5f5",
        fontWeight: "bold",
        color: "#000",
    },
    radioGroup: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginBottom: "25px",
    },
    radioLabel: {
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
    },
    radioInput: {
        marginRight: "8px",
        accentColor: "#ff9800",
        cursor: "pointer",
    },
    radioText: {
        fontSize: "16px",
        color: "#555",
    },
    button: {
        width: "100%",
        padding: "16px",
        backgroundColor: "#ff9800",
        color: "white",
        fontSize: "18px",
        fontWeight: "600",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        transition: "all 0.3s ease",
    },
};

export default CheckoutPage;
