// Datos del sitio integrados
const siteData = {
  es: {
    header: {
      title: "MI.HOGAR.TU.HOGAR",
      subtitle: "¡Vive Salta desde el corazón de la ciudad!"
    },
    gallery: { title: "Galería Exclusiva" },
    booking: {
      title: "Reserva tu estadía",
      entryLabel: "Llegada",
      exitLabel: "Salida",
      priceDefault: "Selecciona fechas para cotizar",
      payButton: "Reservar Ahora",
      secureBooking: "Reserva 100% segura. Calendario sincronizado."
    },
    description: {
      title: "El Alojamiento",
      text: "Ubicado estratégicamente en el corazón de Salta, a pasos de la Plaza 9 de Julio. Este departamento premium combina confort moderno con la calidez colonial de la ciudad.",
      features: [
        "Capacidad: 4 personas",
        "WiFi Fibra Óptica",
        "Cocina Full Equipada",
        "Aire Acondicionado",
        "Smart TV 55\""
      ]
    },
    tourism: {
      title: "Descubre Salta",
      subtitle: "Experiencias inolvidables cerca de ti",
      items: [
        {
          title: "Plaza 9 de Julio",
          shortDesc: "Centro Histórico",
          fullDesc: "El corazón de Salta, rodeado de recovas coloniales, la Catedral Basílica y el Cabildo. Visita el Museo MAAM con las momias de Llullaillaco y disfruta de cafés bajo los naranjos centenarios.",
          distance: "200 m",
          time: "2 min a pie",
          images: ["./images/plaza_9_julio.png"],
          activities: ["Catedral Basílica", "Museo MAAM", "Cabildo Histórico"]
        },
        {
          title: "Cerro San Bernardo",
          shortDesc: "Vistas Panorámicas",
          fullDesc: "Mirador panorámico de la ciudad y el Valle de Lerma. Accede en teleférico, por las 1070 escalinatas del Vía Crucis o en auto. En la cima: cascada artificial, feria de artesanías y confitería.",
          distance: "1 km",
          time: "15 min a pie / 8 min en teleférico",
          images: ["./images/cerro_san_bernardo.png"],
          activities: ["Teleférico", "Trekking", "Miradores"]
        },
        {
          title: "Cafayate",
          shortDesc: "Ruta del Vino",
          fullDesc: "Capital del vino Torrontés de altura. Recorre bodegas premiadas, la Quebrada de las Conchas con formaciones rojizas únicas y degusta vinos en viñedos a más de 1.600 msnm.",
          distance: "192 km",
          time: "3h en auto",
          images: ["./images/cafayate.png"],
          activities: ["Bodegas", "Quebrada de las Conchas", "Museo del Vino"]
        },
        {
          title: "Cachi",
          shortDesc: "Pueblo Auténtico",
          fullDesc: "Pueblo colonial a 2.280 msnm con calles adoquinadas y casas de adobe. Visita la Iglesia de San José (1796) con mobiliario de cardón, el Museo Arqueológico Pío Pablo Díaz y la Recta del Tin Tin.",
          distance: "162 km",
          time: "3h en auto",
          images: ["./images/cachi.png"],
          activities: ["Iglesia San José", "Museo Arqueológico", "Parque Los Cardones"]
        },
        {
          title: "Seclantas & La Poma",
          shortDesc: "Ruta de los Artesanos",
          fullDesc: "Seclantas, cuna del poncho salteño con artesanos tejedores. La Poma a 3.015 msnm con graneros incaicos, el Puente del Diablo y acceso al Abra del Acay, uno de los pasos más altos del mundo.",
          distance: "165-195 km",
          time: "3-4h en auto",
          images: ["./images/seclantas.png"],
          activities: ["Artesanías", "Graneros Incaicos", "Ruta 40"]
        },
        {
          title: "Iruya & Tolar Grande",
          shortDesc: "Pueblos Mágicos de la Puna",
          fullDesc: "Iruya, pueblo de montaña a 2.780 msnm con calles empinadas y vistas espectaculares. Tolar Grande a 3.500 msnm: Ojos de Mar con estromatolitos, dunas de El Arenal y el Cono de Arita en el salar.",
          distance: "Iruya 150 km / Tolar 360 km",
          time: "Iruya 4h / Tolar día completo",
          images: ["./images/iruya.png"],
          activities: ["Trekking", "Ojos de Mar", "Fotografía de altura"]
        },
        {
          title: "Purmamarca & Tilcara",
          shortDesc: "Quebrada de Humahuaca",
          fullDesc: "Patrimonio UNESCO. Purmamarca con el Cerro de los Siete Colores y acceso a Salinas Grandes. Tilcara con el Pucará (fortaleza de 1200 años), museos arqueológicos y la Garganta del Diablo.",
          distance: "Purmamarca 65 km / Tilcara 84 km",
          time: "1-1.5h en auto",
          images: ["https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&w=800&q=80"],
          activities: ["Cerro 7 Colores", "Pucará", "Salinas Grandes"]
        }
      ]
    },
    host: {
      title: "Tu Anfitrión",
      name: "Martín",
      bio: "Apasionado por mi ciudad y por recibir gente de todo el mundo. Mi objetivo es que te lleves el mejor recuerdo de Salta.",
      img: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    faq: {
      title: "Preguntas Frecuentes",
      questions: [
        { q: "¿Tienen estacionamiento?", a: "Hay un estacionamiento privado a 50 metros (con cargo adicional)." },
        { q: "¿Aceptan mascotas?", a: "Solo mascotas pequeñas y con aviso previo." },
        { q: "¿Horarios de Check-in/out?", a: "Check-in: 14:00hs / Check-out: 10:00hs." },
        { q: "¿Hay WiFi para trabajar?", a: "Sí, contamos con fibra óptica de 300MB." }
      ]
    },
    reviews: {
      title: "Lo que dicen nuestros huéspedes",
      list: [
        { name: "Ana M.", text: "Departamento impecable y ubicación perfecta." },
        { name: "Carlos R.", text: "Martín es un súper host, muy atento a todo." }
      ],
      suggestion: "¿Sugerencias?",
      suggestionBtn: "Contactar",
      contact: "Whatsapp",
      contactPhone: "3871234567"
    },
    admin: {
      title: "Admin",
      desc: "Gestión",
      addMedia: "Agregar"
    },
    footer: {
      text: "© 2025 MI.HOGAR.TU.HOGAR",
      email: "hola@alojamientosalta.com"
    }
  },
  en: {
    // (Simplificado para brevedad, toma fallback a ES si falta algo o se puede duplicar estructura rápida)
    header: { title: "MY.HOME.YOUR.HOME", subtitle: "Experience Salta!" },
    gallery: { title: "Exclusive Gallery" },
    booking: { title: "Book your stay", entryLabel: "Check-in", exitLabel: "Check-out", priceDefault: "Select dates", payButton: "Book Now", secureBooking: "Secure Booking" },
    description: { title: "The Place", text: "Located in the heart of Salta.", features: ["Capacity: 4", "WiFi", "Kitchen", "AC"] },
    tourism: { title: "Discover Salta", subtitle: "Unforgettable experiences", items: [] }, // Usará items de ES si este array está vacío en lógica simple, o duplicamos
    host: { title: "Your Host", name: "Martín", bio: "Passionate host.", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    faq: { title: "FAQ", questions: [{q: "Parking?", a: "Yes, paid nearby."}] },
    reviews: { title: "Reviews", list: [{name:"John", text:"Great place."}], suggestion:"?", suggestionBtn:"Contact", contact:"WA", contactPhone:"123" },
    admin: { title: "Admin", desc: "Manage", addMedia: "Add" },
    footer: { text: "© 2025 MY.HOME.YOUR.HOME", email: "hello@alojamientosalta.com" }
  }
};

// Si tourism items en EN está vacío, copiamos de ES para que no falle (solución rápida)
if(siteData.en.tourism.items.length === 0) siteData.en.tourism.items = siteData.es.tourism.items;


// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

let currentLang = localStorage.getItem('lang') || 'es';

function initApp() {
  const langSelector = document.getElementById('langSelector');
  if (langSelector) {
    langSelector.value = currentLang;
    langSelector.addEventListener('change', (e) => {
      currentLang = e.target.value;
      localStorage.setItem('lang', currentLang);
      renderAll();
    });
  }
  renderAll();
  initHeroCarousel();

  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      navMenu.style.display = navMenu.style.display === 'flex' ? '' : 'flex';
      if(window.innerWidth <= 768) {
          navMenu.style.flexDirection = 'column';
          navMenu.style.position = 'absolute';
          navMenu.style.top = '70px';
          navMenu.style.left = '0';
          navMenu.style.right = '0';
          navMenu.style.background = 'white';
          navMenu.style.padding = '1rem';
          navMenu.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
      }
    });
  }
}

function getContent(lang) { return siteData[lang] || siteData['es']; }

function renderAll() {
  const content = getContent(currentLang);
  document.getElementById('heroTitle').textContent = content.header.title;
  document.getElementById('heroSubtitle').textContent = content.header.subtitle;
  document.getElementById('heroBtn').textContent = content.booking.payButton;

  renderGallery(content.gallery);
  renderBooking(content.booking);
  renderDescription(content.description);
  renderTourism(content.tourism);
  renderHost(content.host);
  renderFAQ(content.faq);
  renderReviews(content.reviews);
  renderAdmin(content.admin);
  
  const footer = document.getElementById('footerContainer');
  footer.innerHTML = `<p>${content.footer.text} | <a href="mailto:${content.footer.email}">${content.footer.email}</a></p>`;
}

// --- RENDERIZADORES ---

// 1. GALERÍA COMO CARRUSEL
function renderGallery(data) {
  const section = document.getElementById('gallerySection');
  let images = JSON.parse(localStorage.getItem('galleryData'));
  
  if (!images || images.length === 0) {
    section.innerHTML = `
      <h2>${data.title}</h2>
      <div class="gallery-empty-state">
        <i class="fas fa-images" style="font-size: 4rem; color: #ccc; margin-bottom: 1rem;"></i>
        <h3>Sin imágenes disponibles</h3>
        <p>Por favor, agregue imágenes desde el panel de administración.</p>
      </div>
    `;
    return;
  }

  // Generar HTML del Carrusel
  const html = `
    <h2>${data.title}</h2>
    <div class="gallery-container">
        ${images.map((img, idx) => `
            <div class="gallery-carousel-item ${idx === 0 ? 'active' : ''}">
                ${img.type === 'image' 
                    ? `<img src="${img.src}" alt="${img.alt || 'Foto'}">` 
                    : `<video src="${img.src}" controls></video>`}
            </div>
        `).join('')}
        
        <button class="gallery-nav gallery-prev" id="galPrev"><i class="fas fa-chevron-left"></i></button>
        <button class="gallery-nav gallery-next" id="galNext"><i class="fas fa-chevron-right"></i></button>
        <div class="gallery-counter">1 / ${images.length}</div>
    </div>
  `;
  
  section.innerHTML = html;
  
  // Lógica del Carrusel de Galería
  let curIdx = 0;
  const items = section.querySelectorAll('.gallery-carousel-item');
  const counter = section.querySelector('.gallery-counter');
  
  const showGalSlide = (n) => {
      items[curIdx].classList.remove('active');
      curIdx = (n + items.length) % items.length;
      items[curIdx].classList.add('active');
      counter.textContent = `${curIdx + 1} / ${images.length}`;
  };
  
  document.getElementById('galPrev').onclick = () => showGalSlide(curIdx - 1);
  document.getElementById('galNext').onclick = () => showGalSlide(curIdx + 1);
}


function renderBooking(data) {
  const section = document.getElementById('bookingSection');
  section.innerHTML = `
    <h2>${data.title}</h2>
    <div class="booking-container">
      <div class="calendar-box">
        <label>${data.entryLabel}</label>
        <input type="date" id="start-date">
        <label>${data.exitLabel}</label>
        <input type="date" id="end-date">
        <div class="price-output" id="price-display">${data.priceDefault}</div>
        <button onclick="alert('Sistema de reservas demo')"><i class="fas fa-credit-card"></i> ${data.payButton}</button>
      </div>
      <div style="text-align: center; color: white;">
         <i class="fas fa-star" style="font-size: 3rem; color: #f59e0b; margin-bottom: 1rem;"></i>
         <h3>Premium</h3>
      </div>
    </div>
  `;
  
  const s = document.getElementById('start-date');
  const e = document.getElementById('end-date');
  const d = document.getElementById('price-display');
  const calc = () => {
      if(s.value && e.value) {
          const sd = new Date(s.value);
          const ed = new Date(e.value);
          const diff = (ed - sd) / 86400000;
          if(diff > 0) d.textContent = `$${diff * 45000} ARS (${diff} noches)`;
          else d.textContent = "Fechas inválidas";
      }
  };
  s.addEventListener('change', calc);
  e.addEventListener('change', calc);
}

function renderDescription(data) {
  const section = document.getElementById('descriptionSection');
  section.innerHTML = `
    <h2>${data.title}</h2>
    <div class="descripcion"><p>${data.text}</p><ul>${data.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}</ul></div>
  `;
}

// 2. TURISMO CON MINIATURAS
function renderTourism(data) {
  const section = document.getElementById('tourismSection');
  if (!data.items || data.items.length === 0) return;

  const slidesHTML = data.items.map((item, index) => `
    <div class="carousel-slide ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${item.images[0]}" class="carousel-image" alt="${item.title}">
      <div class="carousel-content">
         <h3 class="carousel-title">${item.title}</h3>
         <div class="carousel-location-info">
            <span><i class="fas fa-map-marker-alt"></i> ${item.distance}</span>
            <span><i class="fas fa-clock"></i> ${item.time}</span>
         </div>
         <p class="carousel-full-desc">${item.fullDesc}</p>
         <div class="carousel-activities">
             <ul class="activities-list">${item.activities.map(act => `<li>${act}</li>`).join('')}</ul>
         </div>
      </div>
    </div>
  `).join('');
  
  // Generar HTML de Miniaturas
  const thumbsHTML = data.items.map((item, index) => `
    <div class="tourism-thumb ${index === 0 ? 'active' : ''}" data-index="${index}">
        <img src="${item.images[0]}" alt="${item.title}">
    </div>
  `).join('');

  section.innerHTML = `
    <h2>${data.title}</h2>
    <p class="tourism-subtitle">${data.subtitle}</p>
    
    <!-- Carrusel Principal -->
    <div class="tourism-carousel-wrapper">
       <div class="tourism-slides-container">${slidesHTML}</div>
       <button class="carousel-nav carousel-prev" id="tourPrev"><i class="fas fa-chevron-left"></i></button>
       <button class="carousel-nav carousel-next" id="tourNext"><i class="fas fa-chevron-right"></i></button>
    </div>
    
    <!-- Miniaturas Debajo -->
    <div class="tourism-thumbnails-wrapper">
        <div class="tourism-thumbnails">
            ${thumbsHTML}
        </div>
    </div>
  `;

  initTourismCarousel(data.items.length);
}

function initTourismCarousel(totalSlides) {
  let currentSlide = 0;
  const slides = document.querySelectorAll('.carousel-slide');
  const thumbs = document.querySelectorAll('.tourism-thumb');
  
  function showSlide(n) {
      if(slides.length === 0) return;
      
      // Quitar active actual
      slides[currentSlide].classList.remove('active');
      if(thumbs[currentSlide]) thumbs[currentSlide].classList.remove('active');
      
      // Calcular nuevo
      currentSlide = (n + totalSlides) % totalSlides;
      
      // Poner active nuevo
      slides[currentSlide].classList.add('active');
      if(thumbs[currentSlide]) {
          thumbs[currentSlide].classList.add('active');
          thumbs[currentSlide].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
  }

  const p = document.getElementById('tourPrev');
  const n = document.getElementById('tourNext');
  if(p) p.onclick = () => showSlide(currentSlide - 1);
  if(n) n.onclick = () => showSlide(currentSlide + 1);
  
  thumbs.forEach((t, idx) => {
      t.onclick = () => showSlide(idx);
  });
}

function renderHost(data) {
  const section = document.getElementById('hostSection');
  section.innerHTML = `<h2>${data.title}</h2><div class="host-profile"><img src="${data.img}"><div class="host-bio"><h3>${data.name}</h3><p>${data.bio}</p></div></div>`;
}
function renderFAQ(data) {
  const section = document.getElementById('faqSection');
  section.innerHTML = `<h2>${data.title}</h2><div class="faq-container">${data.questions.map(q => `<div class="faq-item"><div class="faq-question" onclick="this.nextElementSibling.style.display=this.nextElementSibling.style.display==='block'?'none':'block'">${q.q}</div><div class="faq-answer">${q.a}</div></div>`).join('')}</div>`;
}
function renderReviews(data) {
  const section = document.getElementById('reviewsSection');
  section.innerHTML = `<h2>${data.title}</h2><div class="reviews-list">${data.list.map(r=>`<div class="review-item"><strong>${r.name}</strong><p>"${r.text}"</p></div>`).join('')}</div><div style="text-align:center"><button id="suggestionBtn">${data.suggestionBtn}</button></div>`;
}

function renderAdmin(data) {
  const section = document.getElementById('adminPanel');
  if(!section) return; 
  let currentGallery = JSON.parse(localStorage.getItem('galleryData')) || [];
  section.innerHTML = `
    <h3>${data.title}</h3>
    <div class="admin-controls">
        <input type="file" id="localFile" accept="image/*,video/*">
        <input type="text" id="externalUrl" placeholder="URL...">
        <button id="addMediaBtn">${data.addMedia}</button>
    </div>
    <div class="media-list">
        ${currentGallery.map((item, idx) => `
            <div class="media-item">
                ${item.type==='image'?`<img src="${item.src}">`:`<video src="${item.src}"></video>`}
                <button class="delete-btn" onclick="deleteGalleryItem(${idx})"><i class="fas fa-trash"></i></button>
            </div>
        `).join('')}
    </div>
  `;
  document.getElementById('addMediaBtn').addEventListener('click', handleAddMedia);
}

window.deleteGalleryItem = function(index) {
    let gallery = JSON.parse(localStorage.getItem('galleryData')) || [];
    gallery.splice(index, 1);
    localStorage.setItem('galleryData', JSON.stringify(gallery));
    renderAll(); 
};

function handleAddMedia() {
    const fileInput = document.getElementById('localFile');
    const urlInput = document.getElementById('externalUrl');
    let gallery = JSON.parse(localStorage.getItem('galleryData')) || [];

    if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            gallery.push({ type: fileInput.files[0].type.startsWith('video') ? 'video' : 'image', src: e.target.result, alt: 'Admin Upload' });
            localStorage.setItem('galleryData', JSON.stringify(gallery));
            renderAll();
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else if (urlInput.value) {
        gallery.push({ type: 'image', src: urlInput.value });
        localStorage.setItem('galleryData', JSON.stringify(gallery));
        renderAll();
    }
}

function initHeroCarousel() {
  const images = [
    'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1920&q=80'
  ];
  let idx = 0;
  const hero = document.getElementById('heroSection');
  if(!hero) return; 
  const next = () => { idx=(idx+1)%images.length; hero.style.backgroundImage = `url('${images[idx]}')`; };
  const prev = () => { idx=(idx-1+images.length)%images.length; hero.style.backgroundImage = `url('${images[idx]}')`; };
  const bp = document.getElementById('heroPrev'); const bn = document.getElementById('heroNext');
  if(bp) bp.onclick = prev; if(bn) bn.onclick = next; 
  setInterval(next, 5000); 
}
