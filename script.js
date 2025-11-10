/* script.js - lógica: posts, búsqueda, etiquetas, leer más/menos, temas y olas */

const posts = [
  {
    id: 'post-1',
    title: 'El live action de One Piece confirma su segunda temporada en Netflix',
    date: '2025-11-01',
    tags: ['live-action', 'netflix', 'novedades'],
    excerpt: 'La serie live-action de One Piece en Netflix ha confirmado oficialmente su segunda temporada tras el éxito de la primera.',
    content: `<p>Tras semanas de rumores, Netflix y Eiichiro Oda confirmaron que la <strong>segunda temporada del live-action de One Piece</strong> está en marcha. El creador original participará nuevamente en la supervisión del guion y del casting de nuevos personajes, incluyendo a Tony Tony Chopper, quien se unirá a la tripulación.</p>
              <p>La producción está programada para comenzar en 2026 y se espera que los nuevos episodios adapten el arco de <em>Arabasta</em>. Los fans han reaccionado con entusiasmo en redes, valorando la fidelidad visual y el respeto por el material original que marcó la primera entrega.</p>`
  },
  {
    id: 'post-2',
    title: 'El manga alcanza su clímax con el inicio del Arco Final',
    date: '2025-10-20',
    tags: ['manga', 'oda', 'arco-final'],
    excerpt: 'Eiichiro Oda ha declarado oficialmente que el manga de One Piece ha entrado en su arco final, prometiendo respuestas a misterios de más de dos décadas.',
    content: `<p>Después de más de 25 años, <strong>One Piece</strong> entra en su <strong>Arco Final</strong>. Oda ha señalado que \"todas las piezas del rompecabezas están por encajar\" y que se revelarán secretos largamente guardados, incluido el misterioso Siglo Vacío y la verdadera naturaleza del One Piece.</p>
              <p>Si bien no se ha dado una duración exacta, la narrativa apunta a una fase más épica y emotiva, con enfrentamientos decisivos y la resolución de subtramas de muchos personajes. La comunidad ha estallado en teorías sobre el destino de Luffy, el papel de Shanks y el origen del término \"Im\".</p>`
  },
  {
    id: 'post-3',
    title: 'El éxito global de One Piece Odyssey impulsa nueva expansión',
    date: '2025-09-05',
    tags: ['videojuegos', 'odyssey', 'gaming'],
    excerpt: 'One Piece Odyssey sigue acumulando éxitos y Bandai Namco ha anunciado una nueva expansión gratuita para el juego.',
    content: `<p>El RPG <strong>One Piece Odyssey</strong> ha superado millones de copias vendidas y, como agradecimiento, Bandai Namco lanzará una expansión gratuita titulada <em>Sombras del Nuevo Mundo</em>, que añadirá misiones, jefes y trajes alternativos para la tripulación del Sombrero de Paja.</p>
              <p>La expansión explorará eventos posteriores a Dressrosa y traerá mejoras en gráficos y habilidades especiales manteniendo el sistema de combate por turnos que los jugadores aprecian.</p>`
  }
];

/* elementos UI */
const feed = document.getElementById('feed');
const tagsContainer = document.getElementById('tags');
const searchInput = document.getElementById('busqueda');
const cambiarTema = document.getElementById('cambiar_tema');
const VerTodasBtn = document.getElementById('ver_todas');
const LimpiarBusquedaBtn = document.getElementById('limpiar_busqueda');

/* tema guardado */
const root = document.documentElement;
const savedTheme = localStorage.getItem('op-theme');
if (savedTheme) {
  if (savedTheme === 'light') root.setAttribute('data-theme', 'light');
  else root.removeAttribute('data-theme');
}


cambiarTema.addEventListener('click', () => {
  const cur = root.getAttribute('data-theme');
  if (cur === 'light') {
    root.removeAttribute('data-theme');
    localStorage.setItem('op-theme', 'dark');
  } else {
    root.setAttribute('data-theme', 'light');
    localStorage.setItem('op-theme', 'light');
  }
});


/* render posts */
function renderPosts(list) {
  feed.innerHTML = '';
  if (!list.length) {
    const empty = document.createElement('div');
    empty.className = 'card';
    empty.innerHTML = `<p style="margin:0;color:var(--muted)">No se encontraron noticias.</p>`;
    feed.appendChild(empty);
    return;
  }

  list.forEach(p => {
    const art = document.createElement('article');
    art.className = 'post card';
    art.innerHTML = `
      <div class="meta">
        <span class="tag">${p.tags[0] || 'general'}</span>
        <time class="time" datetime="${p.date}">${formatDate(p.date)}</time>
      </div>
      <h2>${p.title}</h2>
      <p class="excerpt">${p.excerpt}</p>
      <div class="read-more"><button aria-expanded="false" data-id="${p.id}">Leer más →</button></div>
      <div class="content" id="${p.id}-content" aria-hidden="true"></div>
    `;
    feed.appendChild(art);
  });

  // attach handlers
  document.querySelectorAll('.read-more button').forEach(btn => {
    btn.addEventListener('click', toggleContent);
  });
}

/* toggle expand/collapse */
function toggleContent(e) {
  const btn = e.currentTarget;
  const id = btn.dataset.id;
  const art = btn.closest('.post');
  const content = document.getElementById(`${id}-content`);
  const post = posts.find(p => p.id === id);
  if (!post) return;

  if (art.classList.contains('open')) {
    // cerrar
    art.classList.remove('open');
    content.innerHTML = '';
    content.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'Leer más →';
  } else {
    // abrir
    art.classList.add('open');
    // Inserta contenido con animación sutil
    content.innerHTML = `<div class="fade-in">${post.content}</div>`;
    content.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = 'Leer menos ↑';
    setTimeout(() => art.scrollIntoView({ behavior: 'smooth', block: 'center' }), 120);
  }
}

/* fecha legible */
function formatDate(iso) {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('es-ES', { year: 'numeric', month: 'short', day: 'numeric' });
}

/* tags */
function renderTags() {
  const set = new Set();
  posts.forEach(p => p.tags.forEach(t => set.add(t)));
  tagsContainer.innerHTML = '';
  Array.from(set).sort().forEach(tag => {
    const b = document.createElement('button');
    b.className = 'tag-pill';
    b.textContent = tag;
    b.addEventListener('click', () => {
      const filtered = posts.filter(p => p.tags.includes(tag));
      renderPosts(filtered);
    });
    tagsContainer.appendChild(b);
  });
}

/* búsqueda en vivo */
searchInput.addEventListener('input', () => {
  const q = searchInput.value.trim().toLowerCase();
  if (!q) {
    renderPosts(posts);
    return;
  }
  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(q) ||
    p.excerpt.toLowerCase().includes(q) ||
    (p.content && p.content.toLowerCase().includes(q)) ||
    p.tags.join(' ').toLowerCase().includes(q)
  );
  renderPosts(filtered);
});

/* botones auxiliares */
VerTodasBtn.addEventListener('click', () => {
  searchInput.value = '';
  renderPosts(posts);
});
LimpiarBusquedaBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchInput.focus();
  renderPosts(posts);
});


/* init */
renderPosts(posts);
renderTags();
