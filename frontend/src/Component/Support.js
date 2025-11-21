import React, { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

const Support = () => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="page">
      <h2>Support Section</h2>
      <div className="form-switch">
        <button onClick={() => setShowLogin(true)}>Login</button>
        <button onClick={() => setShowLogin(false)}>Register</button>
      </div>
      {showLogin ? <LoginForm /> : <RegisterForm />}
    </div>
  );
};

export default Support;
