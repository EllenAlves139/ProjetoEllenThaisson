let albuns = [];
let fotosCarrossel = [];

async function carregarDados() {
  try {
    // Tenta carregar a lista de álbuns gerada pelo CMS (arquivos .md)
    // Como o Decap CMS não gera um índice automaticamente, vamos usar uma solução:
    // O CMS salva cada álbum como um arquivo markdown em content/albuns/
    // Precisamos de um arquivo 'albuns-index.json' ou usar uma API de listagem.
    // Para simplificar e funcionar tanto local quanto online, vou usar um arquivo JSON que será gerado por um script simples.
    // Mas para não complicar, vamos simular: Se existir /content/albuns/albuns.json (gerado por um hook), usamos.
    // Caso contrário, usamos dados de exemplo.
    
    let albunsCarregados = null;
    let carrosselCarregado = null;
    
    // Tentativa 1: buscar um arquivo 'albuns.json' (você pode criar manualmente ou via script)
    const resAlbuns = await fetch('/content/albuns.json');
    if (resAlbuns.ok) {
      albunsCarregados = await resAlbuns.json();
    } else {
      // Tentativa 2: como fallback, usar dados de exemplo para teste (e para o site não quebrar)
      albunsCarregados = [
        {
          id: 1,
          titulo: "Ensaio Romântico - Buscapé",
          data: "Março, 2025",
          categoria: "ensaio",
          destaque: true,
          ordem: 1,
          capa: "/imagens/capas/buscape.jpg",
          fotos: ["/imagens/albuns/buscape/foto1.jpg", "/imagens/albuns/buscape/foto2.jpg"]
        },
        {
          id: 2,
          titulo: "Casamento Isabela + Lucas",
          data: "Fevereiro, 2025",
          categoria: "casamento",
          destaque: true,
          ordem: 2,
          capa: "/imagens/capas/casamento-isa.jpg",
          fotos: ["/imagens/albuns/casamento-isa/igreja.jpg", "/imagens/albuns/casamento-isa/festa.jpg"]
        }
      ];
    }
    
    // Carregar carrossel
    const resCarrossel = await fetch('/content/carrossel.json');
    if (resCarrossel.ok) {
      const data = await resCarrossel.json();
      carrosselCarregado = data.fotosCarrossel.map(item => item.imagem);
    } else {
      carrosselCarregado = [];
    }
    
    albuns = albunsCarregados;
    fotosCarrossel = carrosselCarregado;
    
    console.log('Dados carregados:', { albuns, fotosCarrossel });
    window.dispatchEvent(new CustomEvent('dadosCarregados'));
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
    // Em caso de erro, mantém arrays vazios e dispara evento mesmo assim
    window.dispatchEvent(new CustomEvent('dadosCarregados'));
  }
}

// Inicia o carregamento
carregarDados();