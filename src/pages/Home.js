import React, { useState } from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import Header from '../components/Header.js';
import './Home.css';
import video from '../assets/video.mp4';

function Home() {
  const [visibleCount, setVisibleCount] = useState(6);

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 4, products.length));
  };

  return (
    <>
      <Header />

      <div className="video-container">
        <video autoPlay loop muted playsInline>
          <source src={video} type="video/mp4" />
          Seu navegador não suporta o vídeo.
        </video>
      </div>

      <div className="intro-text">
        <h1>Exclusividade e Estilo em Cada Passo</h1>
        <p>
          Descubra nossa coleção única de tênis cuidadosamente selecionados para quem busca conforto, design e autenticidade.
        </p>
      </div>

      <div className="home-container">
        <div className="product-grid">
          {products.slice(0, visibleCount).map(prod => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>

        {visibleCount < products.length && (
          <button className="load-more" onClick={loadMore}>
            Carregar mais produtos
          </button>
        )}
      </div>
    </>
  );
}

export default Home;
