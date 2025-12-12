// Carga dinámica de contenido desde content.json
async function loadContent(lang = 'es') {
  let file = 'content_es.json';
  if (lang === 'en') file = 'content_us.json';
  else if (lang === 'fr') file = 'content_fr.json';
  try {
    const res = await fetch(file);
    if (!res.ok) throw new Error('No se pudo cargar el archivo de idioma');
    const data = await res.json();
    return data;
  } catch (e) {
    // Si falla, intenta cargar español por defecto
    const res = await fetch('content_es.json');
    const data = await res.json();
    return data;
  }
}

function renderHeader(content) {
  const el = document.getElementById('headerContainer');
  el.innerHTML = `<h1><i class="fas fa-home"></i> ${content.header.title}</h1><p>${content.header.subtitle}</p>`;
}

function renderGallery(content, galleryData) {
  const section = document.getElementById('gallerySection');
  section.innerHTML = `<h2>${content.gallery.title}</h2><div class="gallery-container" id="galleryContainer"></div>`;
  // Render gallery items
  const galleryContainer = document.getElementById('galleryContainer');
  galleryContainer.innerHTML = '';
  galleryData.forEach(item => {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    if (item.type === 'image') {
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.alt;
      galleryItem.appendChild(img);
    } else if (item.type === 'video') {
      const video = document.createElement('video');
      video.src = item.src;
      video.controls = true;
      if (item.poster) video.poster = item.poster;
      galleryItem.appendChild(video);
    }
    galleryContainer.appendChild(galleryItem);
  });
}

function renderBooking(content) {
  const section = document.getElementById('bookingSection');
  section.innerHTML = `<h2>${content.booking.title}</h2>
    <div class="booking-container">
      <div class="calendar-box">
        <label for="start">${content.booking.entryLabel}</label>
        <input type="date" id="start" required>
        <label for="end">${content.booking.exitLabel}</label>
        <input type="date" id="end" required>
        <div class="price-output" id="priceOutput">${content.booking.priceDefault}</div>
        <button id="payBtn"><i class="fas fa-credit-card"></i> ${content.booking.payButton}</button>
      </div>
      <div>
        <p style="color: #029be5; font-weight: 600;">${content.booking.secureBooking}</p>
        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6e/Booking.com_logo.svg" alt="Booking logo" style="height:40px; margin-top: 1em;">
        <img src="https://upload.wikimedia.org/wikipedia/commons/3/39/PayPal_logo.svg" alt="PayPal" style="height:40px; margin-left: 1em;">
      </div>
    </div>`;
}

function renderDescription(content) {
  const section = document.getElementById('descriptionSection');
  section.innerHTML = `<h2>${content.description.title}</h2>
    <div class="descripcion">
      ${content.description.text}<br>
      <ul>${content.description.features.map(f => `<li>${f}</li>`).join('')}</ul>
    </div>`;
}

function renderTourism(content) {
  const section = document.getElementById('tourismSection');
  
  // Crear HTML del carrusel
  const carouselHTML = `
    <h2>${content.tourism.title}</h2>
    <p class="tourism-subtitle">${content.tourism.subtitle}</p>
    <div class="tourism-carousel">
      <div class="carousel-container">
        ${content.tourism.items.map((item, index) => `
          <div class="carousel-slide ${index === 0 ? 'active' : ''}" data-index="${index}">
            <img src="${item.images[0]}" alt="${item.title}" class="carousel-image">
            <div class="carousel-content">
              <div class="carousel-header">
                <h3 class="carousel-title">${item.title}</h3>
                <div class="carousel-location-info">
                  <div class="carousel-distance">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${item.distance}</span>
                  </div>
                  <div class="carousel-time">
                    <i class="fas fa-clock"></i>
                    <span>${item.time}</span>
                  </div>
                </div>
              </div>
              <p class="carousel-short-desc">${item.shortDesc}</p>
              <p class="carousel-full-desc">${item.fullDesc}</p>
              <div class="carousel-activities">
                <h4><i class="fas fa-hiking"></i> Qué hacer aquí</h4>
                <ul class="activities-list">
                  ${item.activities.map(activity => `
                    <li><i class="fas fa-check-circle"></i> ${activity}</li>
                  `).join('')}
                </ul>
              </div>
            </div>
          </div>
        `).join('')}
        
        <!-- Navegación con flechas -->
        <div class="carousel-nav">
          <button class="carousel-btn carousel-prev" aria-label="Anterior">
            <i class="fas fa-chevron-left"></i>
          </button>
          <button class="carousel-btn carousel-next" aria-label="Siguiente">
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
      
      <!-- Indicadores de puntos -->
      <div class="carousel-dots">
        ${content.tourism.items.map((_, index) => `
          <button class="carousel-dot ${index === 0 ? 'active' : ''}" data-index="${index}" aria-label="Ir a ${content.tourism.items[index].title}"></button>
        `).join('')}
      </div>
      
      <!-- Thumbnails de navegación -->
      <div class="carousel-thumbnails">
        ${content.tourism.items.map((item, index) => `
          <div class="carousel-thumbnail ${index === 0 ? 'active' : ''}" data-index="${index}">
            <img src="${item.images[0]}" alt="${item.title}">
            <div class="carousel-thumbnail-title">${item.title}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  section.innerHTML = carouselHTML;
  
  // Inicializar funcionalidad del carrusel
  initCarousel(content.tourism.items);
}

function initCarousel(items) {
  let currentSlide = 0;
  let currentImageIndex = 0;
  
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const thumbnails = document.querySelectorAll('.carousel-thumbnail');
  const prevBtn = document.querySelector('.carousel-prev');
  const nextBtn = document.querySelector('.carousel-next');
  
  function showSlide(index) {
    // Asegurar que el índice esté en rango
    if (index >= items.length) index = 0;
    if (index < 0) index = items.length - 1;
    
    currentSlide = index;
    currentImageIndex = 0; // Reset image index when changing slides
    
    // Actualizar slides
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });
    
    // Actualizar imagen del slide actual
    const currentSlideElement = slides[currentSlide];
    const img = currentSlideElement.querySelector('.carousel-image');
    img.src = items[currentSlide].images[currentImageIndex];
    
    // Actualizar dots
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
    
    // Actualizar thumbnails
    thumbnails.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === currentSlide);
    });
    
    // Scroll automático al thumbnail activo
    const activeThumbnail = thumbnails[currentSlide];
    if (activeThumbnail) {
      activeThumbnail.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }
  
  function changeImage(direction) {
    const currentItem = items[currentSlide];
    if (!currentItem.images || currentItem.images.length <= 1) return;
    
    currentImageIndex += direction;
    if (currentImageIndex >= currentItem.images.length) currentImageIndex = 0;
    if (currentImageIndex < 0) currentImageIndex = currentItem.images.length - 1;
    
    const currentSlideElement = slides[currentSlide];
    const img = currentSlideElement.querySelector('.carousel-image');
    img.src = currentItem.images[currentImageIndex];
  }
  
  // Navegación con botones
  prevBtn.addEventListener('click', () => {
    const currentItem = items[currentSlide];
    if (currentItem.images && currentItem.images.length > 1 && currentImageIndex > 0) {
      changeImage(-1);
    } else {
      showSlide(currentSlide - 1);
    }
  });
  
  nextBtn.addEventListener('click', () => {
    const currentItem = items[currentSlide];
    if (currentItem.images && currentItem.images.length > 1 && currentImageIndex < currentItem.images.length - 1) {
      changeImage(1);
    } else {
      showSlide(currentSlide + 1);
    }
  });
  
  // Navegación con dots
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      showSlide(index);
    });
  });
  
  // Navegación con thumbnails
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      const index = parseInt(e.currentTarget.dataset.index);
      showSlide(index);
    });
  });
  
  // Navegación con teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      const currentItem = items[currentSlide];
      if (currentItem.images && currentItem.images.length > 1 && currentImageIndex > 0) {
        changeImage(-1);
      } else {
        showSlide(currentSlide - 1);
      }
    }
    if (e.key === 'ArrowRight') {
      const currentItem = items[currentSlide];
      if (currentItem.images && currentItem.images.length > 1 && currentImageIndex < currentItem.images.length - 1) {
        changeImage(1);
      } else {
        showSlide(currentSlide + 1);
      }
    }
  });
}



function renderHost(content) {
  const section = document.getElementById('hostSection');
  section.innerHTML = `<h2>${content.host.title}</h2>
    <div class="host-profile">
      <img src="${content.host.img}" alt="Foto anfitrión">
      <div><div class="host-bio">${content.host.bio}</div></div>
    </div>`;
}

function renderFAQ(content) {
  const section = document.getElementById('faqSection');
  section.innerHTML = `<h2>${content.faq.title}</h2>
    <div class="faq-container">
      ${content.faq.questions.map(q => `<div><div class="faq-question">${q.q}</div><div class="faq-answer">${q.a}</div></div>`).join('')}
    </div>`;
}

function renderReviews(content) {
  const section = document.getElementById('reviewsSection');
  section.innerHTML = `<h2>${content.reviews.title}</h2>
    <div class="sugerencias-container">
      <ul class="reviews-list">
        ${content.reviews.list.map(r => `<li class="review-item"><strong>${r.name}:</strong> "${r.text}"</li>`).join('')}
      </ul>
      <div style="margin-top: 1em;">
        <strong>${content.reviews.suggestion}</strong> <br>
        <button id="suggestionBtn">${content.reviews.suggestionBtn}</button>
        <span style="margin-left: 2em;"><i class="fas fa-phone"></i> <a href="tel:${content.reviews.contactPhone}">${content.reviews.contact}</a></span>
      </div>
    </div>`;
}

function renderAdmin(content) {
  const section = document.getElementById('adminPanel');
  section.innerHTML = `<h3><i class="fas fa-cog"></i> ${content.admin.title}</h3>
    <p>${content.admin.desc}</p>
    <div class="admin-controls">
      <input type="text" id="mediaUrl" placeholder="URL de la imagen o video">
      <input type="file" id="mediaFile" accept="image/*" style="max-width:180px;">
      <input type="text" id="mediaAlt" placeholder="Descripción de la imagen/video">
      <select id="mediaType">
        <option value="image">Imagen</option>
        <option value="video">Video</option>
      </select>
      <button id="addMediaBtn">${content.admin.addMedia}</button>
    </div>
    <div class="media-list" id="mediaList"></div>`;
}

function renderFooter(content) {
  const el = document.getElementById('footerContainer');
  el.innerHTML = `${content.footer.text}<a href="mailto:${content.footer.email}">${content.footer.email}</a>`;
}

// Inicialización principal
async function initDynamicPage() {
  let currentLang = localStorage.getItem('lang') || 'es';
  const langSelector = document.getElementById('langSelector');
  if (langSelector) {
    langSelector.value = currentLang;
    langSelector.addEventListener('change', async function() {
      localStorage.setItem('lang', this.value);
      await renderAll(this.value);
    });
  }

  await renderAll(currentLang);

  async function renderAll(lang) {
    const content = await loadContent(lang);
    // Cargar galería desde localStorage o datos iniciales
    let galleryData = [
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        alt: 'Sala de estar'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80',
        alt: 'Habitación principal'
      },
      {
        type: 'image',
        src: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=600&q=80',
        alt: 'Vista exterior'
      },
      {
        type: 'video',
        src: 'https://www.w3schools.com/html/mov_bbb.mp4',
        poster: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=600&q=80',
        alt: 'Video del alojamiento'
      }
    ];
    const savedData = localStorage.getItem('galleryData');
    if (savedData) galleryData = JSON.parse(savedData);

    renderHeader(content);
    renderGallery(content, galleryData);
    renderBooking(content);
    renderDescription(content);
    renderTourism(content);
    renderHost(content);
    renderFAQ(content);
    renderReviews(content);
    renderAdmin(content);
    renderFooter(content);

    // --- Interactividad y lógica ---
    // Galería admin
    function saveGalleryData() {
      localStorage.setItem('galleryData', JSON.stringify(galleryData));
    }
    function renderMediaList() {
      const mediaList = document.getElementById('mediaList');
      mediaList.innerHTML = '';
      galleryData.forEach((item, index) => {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        if (item.type === 'image') {
          const img = document.createElement('img');
          img.src = item.src;
          img.alt = item.alt;
          mediaItem.appendChild(img);
        } else if (item.type === 'video') {
          const video = document.createElement('video');
          video.src = item.src;
          if (item.poster) video.poster = item.poster;
          mediaItem.appendChild(video);
        }
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
        deleteBtn.onclick = () => {
          galleryData.splice(index, 1);
          saveGalleryData();
          renderGallery(content, galleryData);
          renderMediaList();
        };
        mediaItem.appendChild(deleteBtn);
        mediaList.appendChild(mediaItem);
      });
    }
    renderMediaList();
    document.getElementById('addMediaBtn').addEventListener('click', function() {
      const url = document.getElementById('mediaUrl').value.trim();
      const fileInput = document.getElementById('mediaFile');
      const alt = document.getElementById('mediaAlt').value.trim();
      const type = document.getElementById('mediaType').value;
      // Contar imágenes y videos actuales
      const imageCount = galleryData.filter(item => item.type === 'image').length;
      const videoCount = galleryData.filter(item => item.type === 'video').length;
      if ((type === 'image' && imageCount >= 200) || (type === 'video' && videoCount >= 200)) {
        alert(type === 'image' ? 'Solo puedes agregar hasta 200 fotos.' : 'Solo puedes agregar hasta 200 videos.');
        return;
      }
      if (fileInput.files && fileInput.files[0]) {
        // Subir imagen local (solo para mostrar, no se guarda en el servidor)
        const reader = new FileReader();
        reader.onload = function(e) {
          const newItem = {
            type: 'image',
            src: e.target.result,
            alt: alt || 'Imagen subida'
          };
          galleryData.push(newItem);
          saveGalleryData();
          renderGallery(content, galleryData);
          renderMediaList();
          document.getElementById('mediaUrl').value = '';
          document.getElementById('mediaAlt').value = '';
          fileInput.value = '';
        };
        reader.readAsDataURL(fileInput.files[0]);
      } else if (url) {
        // Imagen/video desde URL
        const newItem = {
          type: type,
          src: url,
          alt: alt || (type === 'image' ? 'Imagen del alojamiento' : 'Video del alojamiento')
        };
        if (type === 'video') newItem.poster = '';
        galleryData.push(newItem);
        saveGalleryData();
        renderGallery(content, galleryData);
        renderMediaList();
        document.getElementById('mediaUrl').value = '';
        document.getElementById('mediaAlt').value = '';
      } else {
        alert('Selecciona un archivo de imagen o ingresa una URL válida.');
      }
    });

    // --- Calendario y reserva ---
    const unavailableDates = ["2025-10-10", "2025-10-11", "2025-10-12"];
    const pricePerNight = 23000;
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('start').setAttribute('min', today);
    document.getElementById('end').setAttribute('min', today);
    function calculateNights(start, end) {
      if (!start || !end) return 0;
      const s = new Date(start);
      const e = new Date(end);
      const diff = (e - s) / (1000 * 60 * 60 * 24);
      return diff > 0 ? diff : 0;
    }
    function updatePrice() {
      const start = document.getElementById('start').value;
      const end = document.getElementById('end').value;
      const nights = calculateNights(start, end);
      let blocked = false;
      if (start && end) {
        let s = new Date(start), e = new Date(end);
        for (let d = s; d < e; d.setDate(d.getDate() + 1)) {
          let dStr = d.toISOString().split('T')[0];
          if (unavailableDates.includes(dStr)) {
            blocked = true;
            break;
          }
        }
      }
      const priceOutput = document.getElementById('priceOutput');
      if (blocked) {
        priceOutput.textContent = "Las fechas seleccionadas no están disponibles.";
        priceOutput.style.color = "#d32f2f";
        return false;
      }
      if (nights > 0) {
        priceOutput.textContent = `Precio total: $${(nights * pricePerNight).toLocaleString()} ARS (${nights} noches)`;
        priceOutput.style.color = "#17a262";
        return true;
      } else {
        priceOutput.textContent = content.booking.priceDefault;
        priceOutput.style.color = "#029be5";
        return false;
      }
    }
    document.getElementById('start').addEventListener('change', updatePrice);
    document.getElementById('end').addEventListener('change', updatePrice);
    document.getElementById('payBtn').addEventListener('click', function() {
      if (updatePrice()) {
        alert('Redirigiendo a pago seguro (simulado)...\nPara integrar pagos reales, conecta con la API de PayPal, Stripe, o MercadoPago.');
      } else {
        alert('Por favor, seleccione fechas válidas.');
      }
    });

    // --- FAQ interactividad ---
    document.querySelectorAll('.faq-question').forEach(q => {
      q.addEventListener('click', function() {
        const ans = this.nextElementSibling;
        ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
      });
    });

    // --- Sugerencias ---
    document.getElementById('suggestionBtn').addEventListener('click', function() {
      alert('Gracias por tu sugerencia. ¡Trabajaremos para mejorar!');
    });
  }

  renderHeader(content);
  renderGallery(content, galleryData);
  renderBooking(content);
  renderDescription(content);
  renderTourism(content);
  renderHost(content);
  renderFAQ(content);
  renderReviews(content);
  renderAdmin(content);
  renderFooter(content);

  // --- Interactividad y lógica ---
  // Galería admin
  function saveGalleryData() {
    localStorage.setItem('galleryData', JSON.stringify(galleryData));
  }
  function renderMediaList() {
    const mediaList = document.getElementById('mediaList');
    mediaList.innerHTML = '';
    galleryData.forEach((item, index) => {
      const mediaItem = document.createElement('div');
      mediaItem.className = 'media-item';
      if (item.type === 'image') {
        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.alt;
        mediaItem.appendChild(img);
      } else if (item.type === 'video') {
        const video = document.createElement('video');
        video.src = item.src;
        if (item.poster) video.poster = item.poster;
        mediaItem.appendChild(video);
      }
      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.innerHTML = '<i class="fas fa-times"></i>';
      deleteBtn.onclick = () => {
        galleryData.splice(index, 1);
        saveGalleryData();
        renderGallery(content, galleryData);
        renderMediaList();
      };
      mediaItem.appendChild(deleteBtn);
      mediaList.appendChild(mediaItem);
    });
  }
  renderMediaList();
  document.getElementById('addMediaBtn').addEventListener('click', function() {
    const fileName = document.getElementById('mediaUrl').value.trim();
    const alt = document.getElementById('mediaAlt').value.trim();
    const type = document.getElementById('mediaType').value;
    if (fileName) {
      let src = 'img/' + fileName;
      const newItem = {
        type: type,
        src: src,
        alt: alt || 'Imagen del alojamiento'
      };
      if (type === 'video') newItem.poster = '';
      galleryData.push(newItem);
      saveGalleryData();
      renderGallery(content, galleryData);
      renderMediaList();
      document.getElementById('mediaUrl').value = '';
      document.getElementById('mediaAlt').value = '';
    } else {
      alert('Por favor, ingresa el nombre del archivo (ejemplo.jpg o video.mp4) que esté en la carpeta img');
    }
  });

  // --- Calendario y reserva ---
  const unavailableDates = ["2025-10-10", "2025-10-11", "2025-10-12"];
  const pricePerNight = 23000;
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('start').setAttribute('min', today);
  document.getElementById('end').setAttribute('min', today);
  function calculateNights(start, end) {
    if (!start || !end) return 0;
    const s = new Date(start);
    const e = new Date(end);
    const diff = (e - s) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  }
  function updatePrice() {
    const start = document.getElementById('start').value;
    const end = document.getElementById('end').value;
    const nights = calculateNights(start, end);
    let blocked = false;
    if (start && end) {
      let s = new Date(start), e = new Date(end);
      for (let d = s; d < e; d.setDate(d.getDate() + 1)) {
        let dStr = d.toISOString().split('T')[0];
        if (unavailableDates.includes(dStr)) {
          blocked = true;
          break;
        }
      }
    }
    const priceOutput = document.getElementById('priceOutput');
    if (blocked) {
      priceOutput.textContent = "Las fechas seleccionadas no están disponibles.";
      priceOutput.style.color = "#d32f2f";
      return false;
    }
    if (nights > 0) {
      priceOutput.textContent = `Precio total: $${(nights * pricePerNight).toLocaleString()} ARS (${nights} noches)`;
      priceOutput.style.color = "#17a262";
      return true;
    } else {
      priceOutput.textContent = content.booking.priceDefault;
      priceOutput.style.color = "#029be5";
      return false;
    }
  }
  document.getElementById('start').addEventListener('change', updatePrice);
  document.getElementById('end').addEventListener('change', updatePrice);
  document.getElementById('payBtn').addEventListener('click', function() {
    if (updatePrice()) {
      alert('Redirigiendo a pago seguro (simulado)...\nPara integrar pagos reales, conecta con la API de PayPal, Stripe, o MercadoPago.');
    } else {
      alert('Por favor, seleccione fechas válidas.');
    }
  });

  // --- FAQ interactividad ---
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', function() {
      const ans = this.nextElementSibling;
      ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
    });
  });

  // --- Sugerencias ---
  document.getElementById('suggestionBtn').addEventListener('click', function() {
    alert('Gracias por tu sugerencia. ¡Trabajaremos para mejorar!');
  });
}

// Ejecutar al cargar la página
window.addEventListener('DOMContentLoaded', initDynamicPage);
