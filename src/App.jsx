import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Shelters from "./pages/Shelters";
import Inventory from "./pages/Inventory";
import Donations from "./pages/Donations";
import Deliveries from "./pages/Deliveries";

import "./App.css";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const pages = {
    Dashboard: <Dashboard />,
    Shelters: <Shelters />,
    Inventory: <Inventory />,
    Donations: <Donations />,
    Deliveries: <Deliveries />
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="main-content">
        <Navbar
          activePage={activePage}
          setMobileOpen={setMobileOpen}
        />

        <div className="page-container">
          {pages[activePage]}
        </div>

        <footer className="app-footer">
          © 2026 Blanket Run. Building a warmer tomorrow.
        </footer>
      </main>
    </div>
  );
}