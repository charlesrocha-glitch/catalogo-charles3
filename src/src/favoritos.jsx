function Favoritos({ favoritos }) {
  return (
    <div className="lista">
      {favoritos.length === 0 ? (
        <p>Nenhum mangá favoritado ainda.</p>
      ) : (
        favoritos.map((manga) => (
          <div key={manga.id} className="card">
            <img src={manga.imagem} alt={manga.titulo} />
            <h2>{manga.titulo}</h2>
          </div>
        ))
      )}
    </div>
  );
}

export default Favoritos;