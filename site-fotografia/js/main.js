let swiperInstance = null;

function inicializarCarrossel() {
  if (!fotosCarrossel || fotosCarrossel.length === 0) return;
  const wrapper = document.getElementById('carrossel-wrapper');
  wrapper.innerHTML = fotosCarrossel.map(url => `<div class="swiper-slide"><img src="${url}" alt="carrossel"></div>`).join('');
  if (swiperInstance) swiperInstance.destroy(true, true);
  swiperInstance = new Swiper('.carrossel-principal', {
    loop: true,
    autoplay: { delay: 4000 },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
  });
}

function renderizarAlbuns(albunsParaRender) {
  const grid = document.getElementById('grid-albuns');
  if (!grid) return;
  grid.innerHTML = albunsParaRender.map(album => `
    <div class="card-album" data-id="${album.id}">
      <img src="${album.capa}" alt="${album.titulo}" loading="lazy">
      <div class="card-info">
        <h3>${album.titulo}</h3>
        <div class="categoria">${album.categoria}</div>
        <div class="data">${album.data}</div>
      </div>
    </div>
  `).join('');
  document.querySelectorAll('.card-album').forEach(card => {
    card.addEventListener('click', () => {
      const id = card.dataset.id;
      window.location.href = `album.html?id=${id}`;
    });
  });
}

function configurarFiltros() {
  const botoesDiv = document.getElementById('categoria-botoes');
  if (!botoesDiv) return;
  // Extrai categorias únicas dos álbuns
  const categorias = [...new Set(albuns.map(a => a.categoria))];
  categorias.forEach(cat => {
    const btn = document.createElement('button');
    btn.dataset.cat = cat;
    btn.textContent = cat.charAt(0).toUpperCase() + cat.slice(1);
    botoesDiv.appendChild(btn);
  });
  botoesDiv.addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON') {
      document.querySelectorAll('.categoria-botoes button').forEach(btn => btn.classList.remove('ativo'));
      e.target.classList.add('ativo');
      const catSelecionada = e.target.dataset.cat;
      const filtrados = catSelecionada === 'todos' ? albuns : albuns.filter(a => a.categoria === catSelecionada);
      renderizarAlbuns(filtrados);
    }
  });
}

function carregarHome() {
  if (!albuns.length) {
    document.getElementById('grid-albuns').innerHTML = '<p>Nenhum álbum encontrado. Acesse /admin para adicionar.</p>';
    return;
  }
  // Ordenar: destaques primeiro, depois por ordem
  const ordenados = [...albuns].sort((a,b) => {
    if (a.destaque !== b.destaque) return a.destaque ? -1 : 1;
    return (a.ordem || 999) - (b.ordem || 999);
  });
  renderizarAlbuns(ordenados);
  configurarFiltros();
  inicializarCarrossel();
}

// Aguarda os dados carregarem
window.addEventListener('dadosCarregados', () => {
  carregarHome();
});

// Menu mobile (não depende dos dados)
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const navUl = document.querySelector('nav ul');
  if (toggle) toggle.addEventListener('click', () => navUl.classList.toggle('show'));
});