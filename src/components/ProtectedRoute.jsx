import React from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import LoginPage from "../pages/LoginPage";
import Loading from "./Loading";

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <LoginPage />;
  }

  return children;
}

export default ProtectedRoute;
