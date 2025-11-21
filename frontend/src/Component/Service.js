import React, { useState } from "react";

function Service() {
  const [activeTab, setActiveTab] = useState("register");

  return (
    <div className="content">
      <h2>Service Section</h2>
      <div>
        <button onClick={() => setActiveTab("login")}>Login</button>
        <button onClick={() => setActiveTab("register")}>Register</button>
      </div>

      {activeTab === "register" ? (
        <div>
          <h3>Register</h3>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button>Register</button>
        </div>
      ) : (
        <div>
          <h3>Login</h3>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button>Login</button>
        </div>
      )}

      <div style={{ marginTop: "20px" }}>
        <h3>Our Services</h3>
        <ul>
          <li>24/7 Customer Support</li>
          <li>Website & App Development</li>
          <li>Software Maintenance</li>
          <li>Cloud and Database Solutions</li>
        </ul>
        <p>
          We ensure that our services are tailored to your business needs and
          provide long-term technical assistance for smooth operations.
        </p>
      </div>
    </div>
  );
}

export default Service;
