import { useEffect, useState } from 'react';
import './Header.css';

const Header = ({ edicao, edicaoAtiva }) => {
  const [escuro, setEscuro] = useState(() => document.documentElement.dataset.tema === 'escuro');

  useEffect(() => {
    if (escuro) document.documentElement.dataset.tema = 'escuro';
    else delete document.documentElement.dataset.tema;
    try { localStorage.setItem('clube-tema', escuro ? 'escuro' : 'claro'); } catch (e) {}
  }, [escuro]);

  return (
    <header className="header-container">
      <div className="header-content">
        <a className="logo-container" href="#2026" aria-label="Clube do Livro — edição 2026">
          <img src="/imagens/logo2.webp" alt="" className="header-logo" width="260" height="48" />
        </a>
        <nav className="navigation-menu" aria-label="Edições do Clube do Livro">
          {edicao.map((ano) => {
            const anoLimpo = ano.nome.replace('Edição ', '');
            const isActive = edicaoAtiva === ano.nome;
            return (
              <a
                key={ano.nome}
                href={`#${anoLimpo}`}
                className={`menu-link ${isActive ? 'active' : ''}`}
                aria-current={isActive ? 'page' : undefined}
                style={{ '--hover-color': ano.corSecundaria }}
              >
                {anoLimpo}
              </a>
            );
          })}
        </nav>
        <button
          type="button"
          className="tema-botao"
          onClick={() => setEscuro(!escuro)}
          aria-pressed={escuro}
          aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
        >
          {escuro ? 'Tema claro' : 'Tema escuro'}
        </button>
      </div>
    </header>
  );
};

export default Header;
