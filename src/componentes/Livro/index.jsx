import './Livro.css';

const Livro = ({ livro, corDeFundo, linkInfo }) => {
  const linkCompra = typeof linkInfo === 'string' ? linkInfo : (linkInfo?.comprar || '');
  const imagemExibida = (typeof linkInfo === 'object' && linkInfo?.imagem) ? linkInfo.imagem : livro.imagem;
  const linkSeguro = /^https:\/\//i.test(linkCompra) ? linkCompra : '';
  const imagemSegura = /^(https:\/\/|\/)/i.test(imagemExibida) ? imagemExibida : livro.imagem;

  return (
    <article className="livro">
      <div className="cabecalho" style={{ backgroundColor: corDeFundo }}>
        <img src={imagemSegura} alt={`Capa do livro ${livro.titulo}`} width="100" height="150" loading="lazy" decoding="async" />
      </div>
      <div className="rodape">
        <div className="livro-info">
          <h3>{livro.titulo}</h3>
          <p className="livro-autor">{livro.autor}</p>
        </div>
        {linkSeguro ? (
          <a
            href={linkSeguro}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="botao-comprar"
            style={{ '--hover-color': corDeFundo }}
            aria-label={`Comprar ${livro.titulo} (abre em nova aba)`}
          >
            Comprar
          </a>
        ) : (
          <button className="botao-comprar indisponivel" disabled aria-label={`Compra indisponível para ${livro.titulo}`}>
            Indisponível
          </button>
        )}
      </div>
    </article>
  );
};

export default Livro;
