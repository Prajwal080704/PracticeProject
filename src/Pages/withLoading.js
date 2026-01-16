// withLoading.js
import React from "react";

const withLoading = (WrappedComponent) => {
  return function LoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return <h3>Loading profile...</h3>;
    }

    return <WrappedComponent {...props} />;
  };
};

export default withLoading;
