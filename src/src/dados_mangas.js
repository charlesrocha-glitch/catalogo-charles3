import naruto from "./imagens/naruto.png";
import onepiece from "./imagens/onepiece.png";
import aot from "./imagens/aot.png";

const mangas = [
  {
    id: 1,
    titulo: "Naruto",
    descricao: "Um ninja que sonha em ser Hokage.",
    genero: "Ação",
    preco:  20.50,
    imagem: naruto,
  },
  {
    id: 2,
    titulo: "One Piece",
    descricao: "Piratas em busca do maior tesouro.",
    genero: "Aventura",
     preco:  30.44,
    imagem: onepiece,
  },
  {
    id: 3,
    titulo: "Attack on Titan",
    descricao: "Humanidade contra gigantes.",
    genero: "Ação",
     preco:  22.30,
    imagem: aot,
  },
];

export default mangas;