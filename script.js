/* ============================================================
   DATA
   Photo objects: id (used for picsum URL), title, desc, tag
   ============================================================ */
const photoData = [
  { id: 10, title: "Morning Mist",    desc: "Soft light dissolving into fog.",              tag: "nature"   },
  { id: 20, title: "Urban Geometry",  desc: "Lines, angles, the city's grid.",              tag: "urban"    },
  { id: 30, title: "Abstract I",      desc: "Form without name.",                           tag: "abstract" },
  { id: 40, title: "Forest Path",     desc: "Where light filters through leaves.",          tag: "nature"   },
  { id: 50, title: "Night Street",    desc: "The city after dark, still breathing.",        tag: "urban"    },
  { id: 60, title: "Abstract II",     desc: "Texture as language.",                         tag: "abstract" },
  { id: 70, title: "Coastal",         desc: "Where land ends and water begins.",            tag: "nature"   },
  { id: 80, title: "Rooftop",         desc: "Elevated perspective on ordinary life.",       tag: "urban"    },
];

/* ============================================================
   DOM REFERENCES
   ============================================================ */
const gallery     = document.getElementById('gallery');
const lightbox    = document.getElementById('lightbox');
const lbImg       = document.getElementById('lb-img');
const lbClose     = document.getElementById('lb-close');
const lbBackdrop  = document.getElementById('lb-backdrop');
const lbPrev      = document.getElementById('lb-prev');
const lbNext      = document.getElementById('lb-next');
const lbCounter   = document.getElementById('lb-counter');
const lbTitle     = document.getElementById('lb-title');
const lbDesc      = document.getElementById('lb-desc');
const lbProgress  = document.getElementById('lb-progress');

/* ============================================================
   STATE
   ============================================================ */
let current  = 0;
let filtered = [...photoData];

/* ============================================================
   GALLERY — BUILD
   Renders gallery items for a given array of photo objects
   ============================================================ */
function buildGallery(items) {
  gallery.innerHTML = '';

  items.forEach((photo, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.style.animationDelay = `${0.05 * i}s`;
    item.innerHTML = `
      <span class="item-num">0${i + 1}</span>
      <img src="https://picsum.photos/600/600?random=${photo.id}" alt="${photo.title}" loading="lazy">
      <div class="gallery-item-overlay">
        <div class="item-title">${photo.title}</div>
        <div class="item-meta">${photo.tag}</div>
      </div>
    `;
    item.addEventListener('click', () => openLightbox(i, items));
    gallery.appendChild(item);
  });
}

/* ============================================================
   LIGHTBOX — OPEN
   ============================================================ */
function openLightbox(index, items) {
  filtered = items;
  current  = index;
  updateLightbox(false);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ============================================================
   LIGHTBOX — CLOSE
   ============================================================ */
function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

/* ============================================================
   LIGHTBOX — UPDATE CONTENT
   animate: whether to crossfade the image
   ============================================================ */
function updateLightbox(animate = true) {
  const photo = filtered[current];
  const num   = String(current + 1).padStart(2, '0');
  const total = String(filtered.length).padStart(2, '0');

  if (animate) {
    lbImg.style.opacity   = '0';
    lbImg.style.transform = 'scale(0.97)';
    setTimeout(() => {
      lbImg.src = `https://picsum.photos/900/700?random=${photo.id}`;
      lbImg.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
      lbImg.style.opacity    = '1';
      lbImg.style.transform  = 'scale(1)';
    }, 200);
  } else {
    lbImg.src             = `https://picsum.photos/900/700?random=${photo.id}`;
    lbImg.style.opacity   = '1';
    lbImg.style.transform = 'scale(1)';
  }

  lbCounter.textContent = `${num} / ${total}`;
  lbTitle.textContent   = photo.title;
  lbDesc.textContent    = photo.desc;
  buildProgress(filtered.length, current);
}

/* ============================================================
   LIGHTBOX — NAVIGATE
   Wraps around at both ends
   ============================================================ */
function navigate(index) {
  current = (index + filtered.length) % filtered.length;
  updateLightbox(true);
}

/* ============================================================
   LIGHTBOX — PROGRESS DOTS
   ============================================================ */
function buildProgress(total, active) {
  lbProgress.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const dot = document.createElement('div');
    dot.className = 'lb-dot' + (i === active ? ' active' : '');
    dot.addEventListener('click', () => navigate(i));
    lbProgress.appendChild(dot);
  }
}

/* ============================================================
   EVENT LISTENERS — LIGHTBOX CONTROLS
   ============================================================ */
lbNext.addEventListener('click',     () => navigate(current + 1));
lbPrev.addEventListener('click',     () => navigate(current - 1));
lbClose.addEventListener('click',    closeLightbox);
lbBackdrop.addEventListener('click', closeLightbox);

/* Keyboard navigation */
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowRight') navigate(current + 1);
  if (e.key === 'ArrowLeft')  navigate(current - 1);
  if (e.key === 'Escape')     closeLightbox();
});

/* ============================================================
   EVENT LISTENERS — FILTER BUTTONS
   ============================================================ */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const tag   = btn.dataset.filter;
    const items = tag === 'all'
      ? photoData
      : photoData.filter(p => p.tag === tag);

    buildGallery(items);
    filtered = items;
  });
});

/* ============================================================
   EVENT LISTENERS — VIEW TOGGLE BUTTONS
   ============================================================ */
document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const view       = btn.dataset.view;
    gallery.className = 'gallery';
    if (view === 'list')    gallery.classList.add('view-list');
    if (view === 'masonry') gallery.classList.add('view-masonry');
  });
});

/* ============================================================
   INIT
   ============================================================ */
buildGallery(photoData);