import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import SummaryCards from "./components/SummaryCards";
import AssetTable from "./components/AssetTable";

function App() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <div className="content">
          <SummaryCards />
          <AssetTable />
        </div>
      </div>
    </div>
  );
}

export default App;


