import React from "react";

const Sidebar = ({ setActivePage }) => {
  return (
    <div className="sidebar">
      <button onClick={() => setActivePage("support")}>Support</button>
      <button onClick={() => setActivePage("service")}>Service</button>
      <button onClick={() => setActivePage("about")}>About</button>
    </div>
  );
};

export default Sidebar;
