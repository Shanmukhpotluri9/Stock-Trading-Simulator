import React from "react";
import Dashboard from "./components/Dashboard";
import "./styles.css";

function App(){
  return (
    <div className="app">
      <h1>Stock Trading Simulator</h1>
      <Dashboard />
    </div>
  );
}

export default App;