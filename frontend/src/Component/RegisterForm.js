import React from "react";

const RegisterForm = () => {
  return (
    <form className="form">
      <h3>Register</h3>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterForm;
