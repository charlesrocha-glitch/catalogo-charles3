import mangas from "./dados_mangas";
import MangaCard from "./manga_card";

function MangaLista({ busca, adicionarFavorito }) {
  const filtrados = mangas.filter((manga) =>
    manga.genero.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="lista">
      {filtrados.map((manga) => (
        <MangaCard
          key={manga.id}
          manga={manga}
          adicionarFavorito={adicionarFavorito}
        />
      ))}
    </div>
  );
}

export default MangaLista;