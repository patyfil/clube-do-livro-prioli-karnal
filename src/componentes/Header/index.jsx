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
          {escuro ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
          )}
        </button>
      </div>
    </header>
  );
};

export default Header;
