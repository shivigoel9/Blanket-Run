export default function Navbar({ activePage, setMobileOpen }) {
  return (
    <header className="navbar">
      <button onClick={() => setMobileOpen(true)}>☰</button>
      <h2>{activePage}</h2>
      <span>Admin 👤</span>
    </header>
  );
}