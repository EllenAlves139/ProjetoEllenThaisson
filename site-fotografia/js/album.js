function carregarAlbum() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  if (!id) {
    document.body.innerHTML = '<h2>Álbum não especificado</h2><a href="index.html">Voltar</a>';
    return;
  }
  const album = albuns.find(a => a.id == id);
  if (!album) {
    document.body.innerHTML = '<h2>Álbum não encontrado</h2><a href="index.html">Voltar</a>';
    return;
  }
  document.getElementById('album-titulo').innerText = album.titulo;
  document.getElementById('album-data').innerText = album.data;
  document.getElementById('album-categoria').innerText = album.categoria;
  
  const gridFotos = document.getElementById('grid-fotos');
  if (album.fotos && album.fotos.length) {
    gridFotos.innerHTML = album.fotos.map(foto => `<img src="${foto}" alt="foto do album" loading="lazy">`).join('');
    // Lightbox simples: abre em nova aba
    document.querySelectorAll('.grid-fotos img').forEach(img => {
      img.addEventListener('click', () => window.open(img.src, '_blank'));
    });
  } else {
    gridFotos.innerHTML = '<p>Este álbum ainda não possui fotos.</p>';
  }
}

window.addEventListener('dadosCarregados', carregarAlbum);