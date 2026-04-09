import { useState, useEffect } from "react";

import naruto from "./imagens/slide1.png";
import onepiece from "./imagens/slide2.png";
import aot from "./imagens/slide3.png";

const imagens = [naruto, onepiece, aot];

function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndex((prev) => (prev + 1) % imagens.length);
    }, 3000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="slideshow">
      <img src={imagens[index]} alt="slide" />
    </div>
  );
}

export default Slideshow;