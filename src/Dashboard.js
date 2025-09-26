// src/DashboardRouter.js
import React from 'react';
import { useUser } from './UserContext';
import { Navigate } from 'react-router-dom';

function DashboardRouter() {
  const { user, loading } = useUser();

  if (loading) return <p>Loading...</p>;

  if (!user) return <Navigate to="/login" />;

  // Check subscription status
  const isPremium = user.subscription === 'premium';

  return isPremium ? <Navigate to="/premium-dashboard" /> : <Navigate to="/dashboard" />;
}

export default DashboardRouter;
