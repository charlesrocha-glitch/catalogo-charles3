import { useState } from "react";
import Navbar from "./menu";
import Slideshow from "./slideshow";
import MangaLista from "./manga_lista";
import Favoritos from "./favoritos";
import "./App.css";

function App() {
  const [pagina, setPagina] = useState("home");
  const [busca, setBusca] = useState("");
  const [favoritos, setFavoritos] = useState([]);

  function adicionarFavorito(manga) {
    if (!favoritos.find((m) => m.id === manga.id)) {
      setFavoritos([...favoritos, manga]);
    }
  }

  return (
    <>
      <Navbar setPagina={setPagina} setBusca={setBusca} />

      {pagina === "home" && <Slideshow />}

      {pagina === "catalogo" && (
        <MangaLista
          busca={busca}
          adicionarFavorito={adicionarFavorito}
        />
      )}

      {pagina === "favoritos" && (
        <Favoritos favoritos={favoritos} />
      )}
    </>
  );
}

export default App;