// withAuth.js
import React from "react";

const WithAuth = (WrappedComponent) => {
  return function AuthComponent(props) {
    const token = localStorage.getItem("token");

    if (!token) {
      return <h2>Please login to view profile</h2>;
    }

    const user = {
      name: "Prajwal",
      email: "prajwal@example.com",
    };

    return <WrappedComponent {...props} user={user} />;
  };
};

export default WithAuth;