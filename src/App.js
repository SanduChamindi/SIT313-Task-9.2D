import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { UserProvider, useUser } from "./UserContext";
import LoginPage from "./Login";
import Plans from "./Plans";
import Payment from "./Payment";
import PremiumContent from "./PremiumContent";
import Dashboard from "./Dashboard";
import PremiumUserDashboard from "./PremiumUserDashboard";
import FreeUserDashboard from "./FreeUserDashboard";
import HomePage from "./Home";  // import your new HomePage component
import PaymentSuccess from "./PaymentSuccess";



function PrivateRoute({ children }) {
  const { user, loading } = useUser();

  if (loading) return <p>Loading...</p>;

  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <UserProvider>
      <Router>
        <Routes>
          {/* Public route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Home page after login */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <HomePage />
              </PrivateRoute>
            }
          />

          {/* Protected routes */}
          <Route
            path="/plans"
            element={
              <PrivateRoute>
                <Plans />
              </PrivateRoute>
            }
          />
          <Route
            path="/payment"
            element={
              <PrivateRoute>
                <Payment />
              </PrivateRoute>
            }
          />
          <Route
            path="/premium"
            element={
             
                <PremiumContent />
           
            }
          />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/premium-dashboard"
            element={
              
                <PremiumUserDashboard />
             
            }
          />
          <Route
            path="/free-dashboard"
            element={
              <PrivateRoute>
                <FreeUserDashboard />
              </PrivateRoute>
            }
          />
          <Route
  path="/payment-success"
  element={
    <PrivateRoute>
      <PaymentSuccess />
    </PrivateRoute>
  }
/>


          {/* Redirect all unknown routes to home page */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </UserProvider>
  );
}

export default App;
