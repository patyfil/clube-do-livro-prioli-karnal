import Livro from '../Livro'
import './Ano.css'

const Ano = ({ ano, livros, links = {} }) => {
    return (

        livros.length > 0 && 
        <section className="ano" 
        style={{ '--ano-fundo': ano.corPrimaria, '--ano-cor': ano.corSecundaria }} aria-labelledby={`titulo-${ano.nome.replace(/\s/g, '-')}`}>
            <h2 id={`titulo-${ano.nome.replace(/\s/g, '-')}`}>{ano.nome}</h2>
            <div className='livros'>
                {livros.map((livro, indice) => {
                    const key = `${livro.titulo}-${livro.autor}`;
                    return (
                        <Livro 
                            key={`${livro.titulo}-${livro.autor}`} 
                            livro={livro} 
                            corDeFundo={ano.corSecundaria}
                            linkInfo={links[key]}
                        />
                    );
                })}
            </div>
        </section>
    )
}

export default Ano