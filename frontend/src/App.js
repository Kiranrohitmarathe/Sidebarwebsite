import React, { useState } from "react";
import "./App.css";
import Sidebar from "./Component/Sidebar";
import Support from "./Component/Support";
import Service from "./Component/Service";
import About from "./Component/About";

function App() {
  const [activePage, setActivePage] = useState("support");

  const renderPage = () => {
    if (activePage === "support") return <Support />;
    if (activePage === "service") return <Service />;
    if (activePage === "about") return <About />;
  };

  return (
    <div className="app">
      <Sidebar setActivePage={setActivePage} />
      <div className="main">{renderPage()}</div>
    </div>
  );
}

export default App;
