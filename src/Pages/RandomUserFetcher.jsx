// RandomUserFetcher.jsx
import React, { useState, useEffect } from "react";

function RandomUserFetcher() {
  const [user, setUser] = useState(null);
  const [fetchTrigger, setFetchTrigger] = useState(0);

  useEffect(() => {
    if (fetchTrigger === 0) return; // Skip initial render
    const fetchUser = async () => {
      try {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();
        setUser(data.results[0]);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    fetchUser();
  }, [fetchTrigger]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Random User</h1>
      <button onClick={() => setFetchTrigger(prev => prev + 1)}>
        Get Random User
      </button>

      {user && (
        <div style={{ marginTop: "20px" }}>
          <img src={user.picture.large} alt="User" />
          <h2>{user.name.first} {user.name.last}</h2>
          <p>Email: {user.email}</p>
          <p>Location: {user.location.city}, {user.location.country}</p>
        </div>
      )}
    </div>
  );
}

export default RandomUserFetcher;
