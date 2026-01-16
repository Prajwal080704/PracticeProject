import React, { useState, useEffect } from 'react';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (loggedIn) {
      console.log('Logged in!');
            // alert('Logged in!');
                  window.alert('Logged in!');


    }
  }, [loggedIn]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'password') {
      setLoggedIn(true);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
<div>


      <div>
        <label>Username</label>
<input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      </div>
      <div>
         <label>Password</label>
<input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        // readOnly
      />
      </div>
     
      <button type="submit">Login</button> </div>
    </form>
  );
}
export default LoginForm;