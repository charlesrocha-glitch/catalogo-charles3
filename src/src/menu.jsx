function Navbar({ setPagina, setBusca }) {
  return (
    <header className="navbar">
      <h1>Catálogo de Mangás</h1>

      <nav>
        <button onClick={() => setPagina("home")}>Home</button>
        <button onClick={() => setPagina("catalogo")}>Catálogo</button>
        <button onClick={() => setPagina("favoritos")}>Favoritos</button>
      </nav>

      <input
        type="text"
        placeholder="Buscar por gênero..."
        onChange={(e) => setBusca(e.target.value)}
      />
    </header>
  );
}

export default Navbar;