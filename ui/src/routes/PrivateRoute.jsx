import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../components/ui/Loader";

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  if (loading) {
    return (
      <div>
        <Loader />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/signin" />;
  }

  const userRole =
    typeof user?.role === "string" ? user.role : user?.role?.name;

  if (
    allowedRoles &&
    !allowedRoles.some((role) => role.toLowerCase() === userRole?.toLowerCase())
  ) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

export default PrivateRoute;
