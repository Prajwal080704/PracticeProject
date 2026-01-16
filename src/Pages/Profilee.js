// Profile.js
import React from "react";

function Profilee({ user }) {
  return (
    <div>
      <h2>Profile Page</h2>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default Profilee;
