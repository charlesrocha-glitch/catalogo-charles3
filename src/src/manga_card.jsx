function MangaCard({ manga, adicionarFavorito }) {
  return (
    <div className="card">
      <img src={manga.imagem} alt={manga.titulo} />
      <h2>{manga.titulo}</h2>

      <p>
        <strong>Descrição:</strong> {manga.descricao}
      </p>

      <p>
        <strong>Gênero:</strong> {manga.genero}
      </p>

      <p>
        <strong>Preço:</strong> R$ {manga.preco.toFixed(2)}
      </p>

      <button onClick={() => adicionarFavorito(manga)}>
        ⭐ Favoritar
      </button>
    </div>
  );
}

export default MangaCard;