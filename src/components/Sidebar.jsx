export default function Sidebar({ activePage, setActivePage }) {
  const menu = ["Dashboard", "Shelters", "Inventory", "Donations", "Deliveries"];

  return (
    <aside className="sidebar">
      <h2 className="brand">❄ Blanket Run</h2>
      <p className="menu-label">MAIN MENU</p>

      {menu.map((item) => (
        <button
          key={item}
          className={`nav-item ${activePage === item ? "active" : ""}`}
          onClick={() => setActivePage(item)}
        >
          {item}
        </button>
      ))}
    </aside>
  );
}