import { useState, useEffect } from 'react';
import Banner from './componentes/Banner';
import Rodape from './componentes/Rodape';
import Ano from './componentes/Ano';
import Header from './componentes/Header';

function App() {

  const edicao = [
    {
      nome: 'Edição 2026',
      corPrimaria: '#FFE8F4',
      corSecundaria: '#FE65A9'
    },
    {
      nome: 'Edição 2025',
      corPrimaria: '#FFF5D9',
      corSecundaria: '#FFBA05'
    },
    {
      nome: 'Edição 2024',
      corPrimaria: '#E8E5FF',
      corSecundaria: '#6246EA'
    },
    {
      nome: 'Edição 2023',
      corPrimaria: '#D9F7E9',
      corSecundaria: '#57C278'
    },
    {
      nome: 'Edição 2022',
      corPrimaria: '#E8F8FF',
      corSecundaria: '#82CFFA'
    },
    {
      nome: 'Edição 2021',
      corPrimaria: '#F0F8E2',
      corSecundaria: '#A6D157'
    },
    {
      nome: 'Edição 2020',
      corPrimaria: '#FDE7E8',
      corSecundaria: '#E06B69'
    },
  ];

  const livros = [
    // --- Edição 2026 ---
    {
      titulo: "Orgulho e Preconceito",
      autor: "Jane Austen",
      imagem: "/imagens/7-2026/01.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "O Dilema das Galinhas Felizes",
      autor: "Leandro Karnal e Gustavo Arns",
      imagem: "/imagens/7-2026/02.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "Ressurreição",
      autor: "Liev Tolstói",
      imagem: "/imagens/7-2026/03.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "Seremos Dados",
      autor: "Marcus Bruzzo",
      imagem: "/imagens/7-2026/04.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "A Cabeça do Brasileiro",
      autor: "Alberto Carlos Almeida",
      imagem: "/imagens/7-2026/05.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "A Nona Sinfonia",
      autor: "Harvey Sachs",
      imagem: "/imagens/7-2026/06.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "Conceição Evaristo: Voz Insubmissa",
      autor: "Yasmin Santos",
      imagem: "/imagens/7-2026/07.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "Lendo Lolita em Teerã",
      autor: "Azar Nafisi",
      imagem: "/imagens/7-2026/08.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "Fantasmas",
      autor: "Daniel Munduruku",
      imagem: "/imagens/7-2026/09.webp",
      ano: 'Edição 2026'
    },
    {
      titulo: "Bartleby, o Escrivão",
      autor: "Herman Melville",
      imagem: "/imagens/7-2026/10.webp",
      ano: 'Edição 2026'
    },

    // --- Edição 2025 ---
    {
      titulo: "Doze Contos Peregrinos",
      autor: "Gabriel García Márquez",
      imagem: "/imagens/6-2025/01.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "Autocracia S.A.",
      autor: "Anne Applebaum",
      imagem: "/imagens/6-2025/02.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "O que nos faz bons ou maus",
      autor: "Paul Bloom",
      imagem: "/imagens/6-2025/03.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "A Arte de Amar",
      autor: "Christian Dunker",
      imagem: "/imagens/6-2025/04.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "O Velho e o Mar",
      autor: "Ernest Hemingway",
      imagem: "/imagens/6-2025/05.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "Igualdade: Significado e Importância",
      autor: "Michael Sandel e Thomas Piketty",
      imagem: "/imagens/6-2025/06.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "O Sol é Para Todos",
      autor: "Harper Lee",
      imagem: "/imagens/6-2025/07.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "Factfulness",
      autor: "Hans Rosling",
      imagem: "/imagens/6-2025/08.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "Não Se Esqueça!",
      autor: "Mario Sérgio Cortella",
      imagem: "/imagens/6-2025/09.webp",
      ano: 'Edição 2025'
    },
    {
      titulo: "Tarsila: Uma Vida Doce-Amarga",
      autor: "Mary Del Priore",
      imagem: "/imagens/6-2025/10.webp",
      ano: 'Edição 2025'
    },

    // --- Edição 2024 ---
    {
      titulo: "As Meninas",
      autor: "Lygia Fagundes Telles",
      imagem: "/imagens/5-2024/01.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "A Insustentável Leveza do Ser",
      autor: "Milan Kundera",
      imagem: "/imagens/5-2024/02.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "Fora de Série (Outliers)",
      autor: "Malcolm Gladwell",
      imagem: "/imagens/5-2024/03.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "A Cor Púrpura",
      autor: "Alice Walker",
      imagem: "/imagens/5-2024/04.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "O Alienista",
      autor: "Machado de Assis",
      imagem: "/imagens/5-2024/05.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "A Fé e o Fuzil",
      autor: "Bruno Paes Manso",
      imagem: "/imagens/5-2024/06.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "Estranhos a Nós Mesmos",
      autor: "Rachel Aviv",
      imagem: "/imagens/5-2024/07.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "A Próxima Onda",
      autor: "Mustafa Suleyman e Michael Bhaskar",
      imagem: "/imagens/5-2024/08.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "Preconceito: Uma História",
      autor: "Leandro Karnal e Luiz Estevam",
      imagem: "/imagens/5-2024/09.webp",
      ano: 'Edição 2024'
    },
    {
      titulo: "Véspera",
      autor: "Carla Madeira",
      imagem: "/imagens/5-2024/10.webp",
      ano: 'Edição 2024'
    },

    // --- Edição 2023 ---
    {
      titulo: "A hora da estrela",
      autor: "Clarice Lispector",
      imagem: "/imagens/4-2023/01.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Arendt, entre o amor e o mal",
      autor: "Ann Heberlein",
      imagem: "/imagens/4-2023/02.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Capitalismo sem rivais",
      autor: "Branko Milanovic",
      imagem: "/imagens/4-2023/03.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Fahrenheit 451",
      autor: "Ray Bradbury",
      imagem: "/imagens/4-2023/04.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Ideologias",
      autor: "Gabriela Prioli",
      imagem: "/imagens/4-2023/05.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Modernidade Líquida",
      autor: "Zygmunt Bauman",
      imagem: "/imagens/4-2023/06.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "O Estrangeiro",
      autor: "Albert Camus",
      imagem: "/imagens/4-2023/07.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "O olho mais azul",
      autor: "Toni Morrison",
      imagem: "/imagens/4-2023/08.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Pecar e Perdoar",
      autor: "Leandro Karnal",
      imagem: "/imagens/4-2023/09.webp",
      ano: 'Edição 2023'
    },
    {
      titulo: "Ruído",
      autor: "Daniel Kahneman e demais autores.",
      imagem: "/imagens/4-2023/10.webp",
      ano: 'Edição 2023'
    },

    // --- Edição 2022 ---
    {
      titulo: "A Mente Moralista",
      autor: "Jonathan Haidt",
      imagem: "/imagens/3-2022/01.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "Galileu e os negadores da ciência",
      autor: "Mario Livio",
      imagem: "/imagens/3-2022/02.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "Algoritmos da destruição em massa",
      autor: "Cathy O’Neil",
      imagem: "/imagens/3-2022/03.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "O naufrágio das civilizações",
      autor: "Amin Maalouf",
      imagem: "/imagens/3-2022/04.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "Aprender a Viver: Filosofia para os novos tempos",
      autor: "Luc Ferry",
      imagem: "/imagens/3-2022/05.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "Hibisco Roxo",
      autor: "Chimamanda Ngozi",
      imagem: "/imagens/3-2022/06.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "O Avesso da Pele",
      autor: "Jeferson Tenório",
      imagem: "/imagens/3-2022/07.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "Sociedade do Cansaço",
      autor: "Byung-Chul Han",
      imagem: "/imagens/3-2022/08.webp",
      ano: 'Edição 2022'
    },
    {
      titulo: "O Anel de Giges",
      autor: "Eduardo Giannetti",
      imagem: "/imagens/3-2022/09.webp",
      ano: 'Edição 2022'
    },

    // --- Edição 2021 ---
    {
      titulo: "Humanidade",
      autor: "Rutger Bregman",
      imagem: "/imagens/2-2021/01.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "Eu sou dinamite!",
      autor: "Sue Prideaux",
      imagem: "/imagens/2-2021/02.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "Fascismo à brasileira",
      autor: "Pedro Doria",
      imagem: "/imagens/2-2021/03.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "As grandes estratégias",
      autor: "John Lewis Gaddis",
      imagem: "/imagens/2-2021/04.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "Novas formas de amar",
      autor: "Regina Navarro Lins ",
      imagem: "/imagens/2-2021/05.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "Internacionalismo ou extinção",
      autor: "Noam Chomsky",
      imagem: "/imagens/2-2021/06.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "A metamorfose",
      autor: "Franz Kafka",
      imagem: "/imagens/2-2021/07.webp",
      ano: 'Edição 2021'
    },
    {
      titulo: "O dilema do porco-espinho",
      autor: "Leandro Karnal",
      imagem: "/imagens/2-2021/08.webp",
      ano: 'Edição 2021'
    },

    // --- Edição 2020 ---
    {
      titulo: "História da Riqueza do Homem - Do Feudalismo ao Século XXI",
      autor: "Leo Huberman",
      imagem: "/imagens/1-2020/01.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "Justiça: O que é fazer a coisa certa",
      autor: "Michael J. Sandel",
      imagem: "/imagens/1-2020/02.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "Conservadorismo: Um convite a grande tradição",
      autor: "Roger Scruton",
      imagem: "/imagens/1-2020/03.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "O chamado da tribo: Grandes pensadores para o nosso tempo",
      autor: "Mario Vargas Llosa",
      imagem: "/imagens/1-2020/04.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "Caminhos da esquerda - Elementos para uma reconstrução",
      autor: "Ruy Fausto",
      imagem: "/imagens/1-2020/05.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "Sobre o autoritarismo brasileiro",
      autor: "Lilia M. Schwarcz",
      imagem: "/imagens/1-2020/06.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "O valor das ideias: Debate em tempos turbulentos",
      autor: "Marcos Lisboa e Samuel Pessôa",
      imagem: "/imagens/1-2020/07.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "O povo contra a democracia",
      autor: "Yascha Mounk",
      imagem: "/imagens/1-2020/08.webp",
      ano: 'Edição 2020'
    },
    {
      titulo: "A revolução dos bichos: Um conto de fadas",
      autor: "George Orwell",
      imagem: "/imagens/1-2020/09.webp",
      ano: 'Edição 2020'
    },
  ];

  const [edicaoAtiva, setEdicaoAtiva] = useState('Edição 2026');
  const [links, setLinks] = useState({});
  const [showAdmin, setShowAdmin] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [gitUser, setGitUser] = useState('patyfil');
  const [gitRepo, setGitRepo] = useState('clube-do-livro-prioli-karnal');
  const [gitToken, setGitToken] = useState('');
  const [loginError, setLoginError] = useState('');
  const [saveLoading, setSaveLoading] = useState({});
  const [adminSearch, setAdminSearch] = useState('');
  const [adminEditionFilter, setAdminEditionFilter] = useState('Todas');
  const [uploadedImages, setUploadedImages] = useState({});

  const RAW_LINKS_URL = 'https://raw.githubusercontent.com/patyfil/clube-do-livro-prioli-karnal/main/public/links.json';

  // Carregar links salvos
  useEffect(() => {
    fetch(`${RAW_LINKS_URL}?t=${Date.now()}`)
      .then(res => {
        if (!res.ok) throw new Error('Falha ao carregar remoto');
        return res.json();
      })
      .then(data => setLinks(data))
      .catch(() => {
        // Fallback local caso dê erro (ex: offline ou rodando antes de subir pro github)
        fetch('/links.json')
          .then(res => res.ok ? res.json() : {})
          .then(data => setLinks(data))
          .catch(() => {});
      });
  }, []);

  // Carregar login salvo no localStorage
  useEffect(() => {
    localStorage.removeItem('git_cms_credentials');
    const saved = sessionStorage.getItem('git_cms_credentials');
    if (saved) {
      try {
        const creds = JSON.parse(saved);
        if (creds.user && creds.repo && creds.token) {
          setGitUser(creds.user);
          setGitRepo(creds.repo);
          setGitToken(creds.token);
          setIsAdminLoggedIn(true);
        }
      } catch (e) {}
    }
  }, []);

  useEffect(() => {
    const aoTeclar = (e) => { if (e.key === 'Escape' && showAdmin) closeAdmin(); };
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'admin') {
        setShowAdmin(true);
        return;
      }
      
      setShowAdmin(false);
      if (hash) {
        const found = edicao.find(e => e.nome.includes(hash));
        if (found) {
          setEdicaoAtiva(found.nome);
          return;
        }
      }
      setEdicaoAtiva('Edição 2026');
      window.location.hash = '#2026';
    };

    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');
    
    if (!gitUser || !gitRepo || !gitToken) {
      setLoginError('Por favor, preencha todos os campos.');
      return;
    }
    
    // Validar token buscando informações do repositório
    fetch(`https://api.github.com/repos/${encodeURIComponent(gitUser)}/${encodeURIComponent(gitRepo)}`, {
      headers: {
        'Authorization': `Bearer ${gitToken}`
      }
    })
    .then(async res => {
      const dados = res.ok ? await res.json().catch(() => null) : null;
      if (res.ok && dados?.permissions?.push) {
        sessionStorage.setItem('git_cms_credentials', JSON.stringify({
          user: gitUser,
          repo: gitRepo,
          token: gitToken
        }));
        setIsAdminLoggedIn(true);
      } else {
        setLoginError('Token sem permissão de escrita neste repositório. Use um token fine-grained só deste repositório, com Contents: Read and write.');
      }
    })
    .catch(() => {
      setLoginError('Erro de conexão ao validar. Verifique sua conexão.');
    });
  };

  const handleLogout = () => {
    sessionStorage.removeItem('git_cms_credentials');
    localStorage.removeItem('git_cms_credentials');
    setIsAdminLoggedIn(false);
    setGitToken('');
    setLoginError('');
  };

  const convertToWebP = (file, maxWidth = 300) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          // Redimensionar mantendo a proporção original (aspect ratio)
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          // Tentar exportar como WebP comprimida (qualidade 0.8)
          try {
            const webpDataUrl = canvas.toDataURL('image/webp', 0.8);
            if (webpDataUrl.startsWith('data:image/webp')) {
              const base64Content = webpDataUrl.split(',')[1];
              resolve({ base64: base64Content, extension: 'webp' });
              return;
            }
          } catch (e) {
            console.warn("Sem suporte a WebP no Canvas do navegador, usando fallback.");
          }

          // Fallback para o formato original (PNG/JPG) se WebP não for suportado
          const isJpeg = file.type === 'image/jpeg' || file.type === 'image/jpg';
          const format = isJpeg ? 'image/jpeg' : 'image/png';
          const ext = isJpeg ? 'jpg' : 'png';
          const fallbackDataUrl = canvas.toDataURL(format, 0.8);
          const base64Content = fallbackDataUrl.split(',')[1];
          resolve({ base64: base64Content, extension: ext });
        };
        img.onerror = (err) => reject(err);
        img.src = event.target.result;
      };
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
    });
  };

  const handleImageFileChange = (e, bookKey) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 8 * 1024 * 1024) {
      alert('Escolha uma imagem de até 8 MB.');
      e.target.value = '';
      return;
    }

    // Converter para WebP comprimida (max 300px largura) no próprio navegador
    convertToWebP(file, 300)
      .then(result => {
        setUploadedImages(prev => ({
          ...prev,
          [bookKey]: result
        }));
      })
      .catch(err => {
        console.error("Erro ao converter imagem:", err);
        alert("Erro ao processar imagem. Tente outro arquivo.");
        e.target.value = '';
      });
  };

  const handleSaveBookInfo = (bookTitle, bookAutor, newLink, textImageVal, defaultImagePath) => {
    if ((newLink && !/^https:\/\//i.test(newLink)) || (textImageVal && !/^https:\/\//i.test(textImageVal))) {
      alert('Use apenas endereços começando com https://');
      return;
    }
    const bookKey = `${bookTitle}-${bookAutor}`;
    setSaveLoading(prev => ({ ...prev, [bookKey]: true }));
    
    const uploadedData = uploadedImages[bookKey];
    
    if (uploadedData) {
      // Garantir barra inicial no caminho
      const relativePath = defaultImagePath.startsWith('/') ? defaultImagePath : `/${defaultImagePath}`;
      const imagePath = `public${relativePath}`;
      const imageApiUrl = `https://api.github.com/repos/${encodeURIComponent(gitUser)}/${encodeURIComponent(gitRepo)}/contents/${imagePath.split('/').map(encodeURIComponent).join('/')}`;
      
      // 1. Obter o SHA do arquivo de imagem atual no GitHub para permitir a alteração
      fetch(imageApiUrl, {
        headers: {
          'Authorization': `Bearer ${gitToken}`
        }
      })
      .then(res => {
        if (res.status === 404) return { sha: null };
        if (!res.ok) throw new Error(`Erro ao buscar imagem no GitHub: ${res.status}`);
        return res.json();
      })
      .then(imgData => {
        // 2. Fazer o upload do arquivo binário WebP para sobrescrever o arquivo original
        return fetch(imageApiUrl, {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${gitToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message: `Sobrescrever capa: ${bookTitle} [skip ci]`,
            content: uploadedData.base64,
            sha: imgData.sha || undefined
          })
        });
      })
      .then(res => {
        if (!res.ok) throw new Error(`Erro ao fazer upload da imagem (${res.status})`);
        
        // Limpar o upload da imagem da memória
        setUploadedImages(prev => {
          const copy = { ...prev };
          delete copy[bookKey];
          return copy;
        });
        
        // Como sobrescrevemos o arquivo de imagem original, limpamos a imagem customizada no links.json
        // e salvamos apenas o link de comissão.
        return executeSaveLink(bookTitle, bookAutor, newLink, '', bookKey);
      })
      .catch(err => {
        console.error(err);
        alert(`Falha ao fazer upload da imagem: ${err.message}`);
        setSaveLoading(prev => ({ ...prev, [bookKey]: false }));
      });
    } else {
      executeSaveLink(bookTitle, bookAutor, newLink, textImageVal, bookKey);
    }
  };

  const executeSaveLink = (bookTitle, bookAutor, newLink, newImage, bookKey) => {
    const updatedLinks = { ...links };
    
    if (!newLink && !newImage) {
      delete updatedLinks[bookKey];
    } else {
      updatedLinks[bookKey] = {
        comprar: newLink || '',
        imagem: newImage || ''
      };
    }
    
    const filePath = 'public/links.json';
    const apiUrl = `https://api.github.com/repos/${encodeURIComponent(gitUser)}/${encodeURIComponent(gitRepo)}/contents/${filePath}`;
    
    return fetch(apiUrl, {
      headers: {
        'Authorization': `Bearer ${gitToken}`
      }
    })
    .then(res => {
      if (res.status === 404) return { sha: null };
      if (!res.ok) {
        return res.text().then(text => {
          let msg = text;
          try {
            const parsed = JSON.parse(text);
            msg = parsed.message || text;
          } catch (e) {}
          throw new Error(`Erro ao obter metadados do arquivo (${res.status}): ${msg}`);
        });
      }
      return res.json();
    })
    .then(fileData => {
      const sha = fileData.sha;
      const jsonContent = JSON.stringify(updatedLinks, null, 2);
      const base64Content = btoa(unescape(encodeURIComponent(jsonContent)));
      
      return fetch(apiUrl, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${gitToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: `Atualizar link: ${bookTitle} [skip ci]`,
          content: base64Content,
          sha: sha || undefined
        })
      });
    })
    .then(res => {
      if (!res.ok) {
        return res.text().then(text => {
          let msg = text;
          try {
            const parsed = JSON.parse(text);
            msg = parsed.message || text;
          } catch (e) {}
          throw new Error(`Erro ao gravar no GitHub (${res.status}): ${msg}`);
        });
      }
      return res.json();
    })
    .then(() => {
      setLinks(updatedLinks);
      alert('Dados salvos com sucesso no GitHub!');
    })
    .catch(err => {
      console.error('Erro ao salvar links:', err);
      alert(`Falha ao salvar links: ${err.message}`);
    })
    .finally(() => {
      setSaveLoading(prev => ({ ...prev, [bookKey]: false }));
    });
  };

  const handleDeleteLink = (bookTitle, bookAutor) => {
    const bookKey = `${bookTitle}-${bookAutor}`;
    if (window.confirm(`Deseja mesmo remover o link de comissão de "${bookTitle}"?`)) {
      executeSaveLink(bookTitle, bookAutor, '', '', bookKey);
    }
  };

  const closeAdmin = () => {
    setShowAdmin(false);
    const anoLimpo = edicaoAtiva.replace('Edição ', '');
    window.location.hash = `#${anoLimpo}`;
  };

  const anoAtivo = edicao.find(ano => ano.nome === edicaoAtiva) || edicao[0];

  // Filtro de livros para exibição no painel administrativo
  const livrosFiltradosAdmin = livros.filter(livro => {
    const matchesSearch = livro.titulo.toLowerCase().includes(adminSearch.toLowerCase()) || 
                          livro.autor.toLowerCase().includes(adminSearch.toLowerCase());
    const matchesEdition = adminEditionFilter === 'Todas' || livro.ano === adminEditionFilter;
    return matchesSearch && matchesEdition;
  });

  return (
    <div>
      <a className="pular-conteudo" href="#conteudo">Pular para os livros</a>
      <Header edicao={edicao} edicaoAtiva={edicaoAtiva} />
      <main id="conteudo">
      <Banner />
      <section className="intro" aria-labelledby="titulo-site">
        <h1 id="titulo-site">Clube do Livro Prioli e Karnal</h1>
        <p>Todos os livros das edições de 2020 a 2026. Escolha o ano no menu e toque em Comprar para abrir a loja.</p>
      </section>

      <section className='edicao'>
        {anoAtivo && (
          <Ano
            key={anoAtivo.nome}
            ano={anoAtivo}
            livros={livros.filter(livro => livro.ano === anoAtivo.nome)} 
            links={links}
          />
        )}
      </section>
      </main>
      <Rodape />

      {/* MODAL DO PAINEL ADMIN */}
      {showAdmin && (
        <div className="admin-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="admin-titulo">
          <div className="admin-modal-content">
            <div className="admin-modal-header">
              <h2 id="admin-titulo">Painel de Links de Comissão</h2>
              <button type="button" className="admin-btn-close-header" onClick={closeAdmin} aria-label="Fechar painel">&times;</button>
            </div>
            
            {!isAdminLoggedIn ? (
              <form onSubmit={handleLogin} className="admin-login-form">
                <p className="admin-login-desc">
                  Gerencie os links de afiliado exibidos em cada livro de forma direta e gratuita. 
                  Conecte-se com um token fine-grained só deste repositório, com permissão <strong>Contents: Read and write</strong>. O token fica só nesta aba e some ao fechar.
                </p>
                {loginError && <div className="admin-login-error">{loginError}</div>}
                
                <div className="admin-form-group">
                  <label htmlFor="admin-usuario">Usuário GitHub:</label>
                  <input 
                    type="text" id="admin-usuario" autoComplete="username"
                    value={gitUser} 
                    onChange={e => setGitUser(e.target.value)} 
                    className="admin-input"
                    placeholder="Ex: patyfil"
                    required
                  />
                </div>
                
                <div className="admin-form-group">
                  <label htmlFor="admin-repo">Repositório:</label>
                  <input 
                    type="text" id="admin-repo"
                    value={gitRepo} 
                    onChange={e => setGitRepo(e.target.value)} 
                    className="admin-input"
                    placeholder="Ex: clube-do-livro-prioli-karnal"
                    required
                  />
                </div>
                
                <div className="admin-form-group">
                  <label htmlFor="admin-token">Personal Access Token (PAT):</label>
                  <input 
                    type="password" id="admin-token"
                    value={gitToken} 
                    onChange={e => setGitToken(e.target.value)} 
                    className="admin-input"
                    placeholder="Cole seu token" autoComplete="off"
                    required
                  />
                  <small className="admin-token-help">
                    <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">
                      Gerar token fine-grained no GitHub (só este repositório; Contents: Read and write).
                    </a>
                  </small>
                </div>
                
                <button type="submit" className="admin-btn-submit">Acessar Painel</button>
              </form>
            ) : (
              <div className="admin-dashboard">
                <div className="admin-dashboard-top">
                  <div className="admin-user-info">
                    Conectado ao repositório: <strong>{gitUser}/{gitRepo}</strong>
                  </div>
                  <button onClick={handleLogout} className="admin-btn-logout">Desconectar</button>
                </div>

                <div className="admin-filters">
                  <input 
                    type="text" 
                    placeholder="Pesquisar por título ou autor..." aria-label="Pesquisar livro no painel" 
                    value={adminSearch}
                    onChange={e => setAdminSearch(e.target.value)}
                    className="admin-input admin-search"
                  />
                  <select 
                    value={adminEditionFilter} 
                    onChange={e => setAdminEditionFilter(e.target.value)}
                    className="admin-input admin-select" aria-label="Filtrar por edição"
                  >
                    <option value="Todas">Todas as Edições</option>
                    {edicao.map(e => (
                      <option key={e.nome} value={e.nome}>{e.nome}</option>
                    ))}
                  </select>
                </div>

                <div className="admin-books-list">
                  {livrosFiltradosAdmin.length === 0 ? (
                    <p className="no-books-found">Nenhum livro corresponde à busca.</p>
                  ) : (
                    livrosFiltradosAdmin.map(livro => {
                      const bookKey = `${livro.titulo}-${livro.autor}`;
                      const linkInfo = links[bookKey];
                      const currentLink = typeof linkInfo === 'string' ? linkInfo : (linkInfo?.comprar || '');
                      const currentImage = (typeof linkInfo === 'object' && linkInfo?.imagem) ? linkInfo.imagem : '';
                      return (
                        <div key={bookKey} className="admin-book-item">
                          <img src={currentImage || livro.imagem} alt="" className="admin-book-thumb" width="50" height="75" loading="lazy" />
                          <div className="admin-book-details">
                            <span className="admin-book-title">{livro.titulo}</span>
                            <span className="admin-book-author">{livro.autor} &bull; <small>{livro.ano}</small></span>
                            
                            <div className="admin-actions-row">
                              <div className="admin-inputs-col">
                                <input 
                                  type="url" 
                                  placeholder="Link de comissão (ex: Amazon)..." 
                                  defaultValue={currentLink}
                                  id={`link-${bookKey}`}
                                  className="admin-input admin-link-input"
                                />
                                <div className="admin-image-row">
                                  <input 
                                    type="url" 
                                    placeholder={uploadedImages[bookKey] ? "Capa carregada localmente" : "Ou URL da Capa/Imagem..."}
                                    defaultValue={uploadedImages[bookKey] ? "" : currentImage}
                                    id={`img-${bookKey}`}
                                    className="admin-input admin-link-input"
                                    disabled={!!uploadedImages[bookKey]}
                                  />
                                  <div className="admin-file-upload">
                                    <label htmlFor={`file-${bookKey}`} className="admin-file-label" style={{ backgroundColor: uploadedImages[bookKey] ? '#d4edda' : '', borderColor: uploadedImages[bookKey] ? '#c3e6cb' : '' }}>
                                      {uploadedImages[bookKey] ? '✓ Pronto' : 'Upload Capa'}
                                    </label>
                                    <input 
                                      type="file" 
                                      id={`file-${bookKey}`} 
                                      accept="image/*"
                                      onChange={(e) => handleImageFileChange(e, bookKey)}
                                      style={{ display: 'none' }}
                                    />
                                  </div>
                                </div>
                              </div>
                              <div className="admin-buttons-grp">
                                <button 
                                  onClick={() => {
                                    const valLink = document.getElementById(`link-${bookKey}`).value.trim();
                                    const valImg = document.getElementById(`img-${bookKey}`).value.trim();
                                    handleSaveBookInfo(livro.titulo, livro.autor, valLink, valImg, livro.imagem);
                                  }}
                                  disabled={saveLoading[bookKey]}
                                  className="admin-btn-action admin-btn-save"
                                >
                                  {saveLoading[bookKey] ? 'Salvando...' : 'Salvar'}
                                </button>
                                {(currentLink || currentImage) && (
                                  <button 
                                    onClick={() => handleDeleteLink(livro.titulo, livro.autor)}
                                    disabled={saveLoading[bookKey]}
                                    className="admin-btn-action admin-btn-delete"
                                  >
                                    Excluir
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}
            
            <div className="admin-modal-footer">
              <button className="admin-btn-close" onClick={closeAdmin}>Fechar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;