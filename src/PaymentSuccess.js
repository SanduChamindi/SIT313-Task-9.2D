import React, { useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser  } from "./UserContext";

function PaymentSuccess() {
  const { upgradeToPremium } = useContext(useUser );
  const navigate = useNavigate();

  useEffect(() => {
    async function upgrade() {
      await upgradeToPremium();
      setTimeout(() => {
        navigate('/premium-dashboard');
      }, 1500);
    }
    upgrade();
  }, [upgradeToPremium, navigate]);

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', padding: 25, background: 'white', borderRadius: 8, boxShadow: '0 3px 12px rgba(0,0,0,0.15)', textAlign: 'center' }}>
      <h2>Payment Successful!</h2>
      <p>Thank you for upgrading to Premium.</p>
      <p>Redirecting to your Premium Dashboard...</p>
    </div>
  );
}

export default PaymentSuccess;
