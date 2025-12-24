import React, { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

function Success() {
    const [showCheck, setShowCheck] = useState(false);
    const [showConfetti, setShowConfetti] = useState(true);

    useEffect(() => {
        const checkTimer = setTimeout(() => {
            setShowCheck(true);
        }, 300);

        const confettiTimer = setTimeout(() => {
            setShowConfetti(false);
        }, 5000); // Confetti lasts for 5 seconds

        return () => {
            clearTimeout(checkTimer);
            clearTimeout(confettiTimer);
        };
    }, []);

    // Get window size for confetti
    const { innerWidth: width, innerHeight: height } = window;

    return (
        <div style={styles.page}>
            {/* Confetti Animation */}
            {showConfetti && (
                <Confetti
                    width={width}
                    height={height}
                    numberOfPieces={400}
                    recycle={false}
                    gravity={0.3}
                />
            )}

            {/* Inline Keyframes */}
            <style>{`
                @keyframes fadeInCard {
                    0% { transform: scale(0.9); opacity: 0; }
                    100% { transform: scale(1); opacity: 1; }
                }
                @keyframes popIn {
                    0% { transform: scale(0); opacity: 0; }
                    80% { transform: scale(1.2); opacity: 1; }
                    100% { transform: scale(1); }
                }
            `}</style>

            <div style={styles.card}>
                <div style={styles.checkmarkWrapper}>
                    {showCheck && (
                        <div style={styles.checkmark}>
                            ✅
                        </div>
                    )}
                </div>
                <h1 style={styles.title}>Payment Successful!</h1>
                <p style={styles.subtitle}>
                    Thank you for your order at <span style={styles.brand}>KwakwaChicken</span>! 🐔🍟
                </p>
                <p style={styles.message}>
                    Your delicious meal is being prepared — get ready to feast! 😋🍴
                </p>
            </div>
        </div>
    );
}

const styles = {
    page: {
        minHeight: '100vh',
        width: '100vw',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        overflow: 'hidden',
        padding: '20px',
        boxSizing: 'border-box',
        position: 'relative',
    },
    card: {
        backgroundColor: '#ffffff',
        padding: '50px 30px',
        borderRadius: '20px',
        boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '100%',
        animation: 'fadeInCard 1s ease forwards',
        zIndex: 2,
    },
    checkmarkWrapper: {
        marginBottom: '20px',
        height: '60px',
    },
    checkmark: {
        fontSize: '50px',
        color: '#4caf50',
        animation: 'popIn 0.5s ease forwards',
    },
    title: {
        fontSize: '32px',
        color: '#333333',
        marginBottom: '15px',
    },
    subtitle: {
        fontSize: '20px',
        color: '#555555',
        marginBottom: '10px',
    },
    brand: {
        color: '#ff9800',
        fontWeight: 'bold',
    },
    message: {
        fontSize: '16px',
        color: '#777777',
        marginTop: '10px',
    },
};

export default Success;
