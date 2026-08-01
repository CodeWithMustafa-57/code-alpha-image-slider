const images = [
    { title: "House", category: "City", seed: "mountain-1" },
    { title: "Deep Forest", category: "Nature", seed: "city-2" },
    { title: "Forest", category: "Nature", seed: "forest-3" },
    { title: "Bridge View", category: "City", seed: "street-12" },
    { title: "Street Life", category: "City", seed: "ocean-5" },
    { title: "Park", category: "City", seed: "night-6" },
    { title: "Town", category: "City", seed: "portrait-20" },
    { title: "Seeds", category: "Nature", seed: "smile-8" },
    { title: "Desert Dunes", category: "Nature", seed: "desert-9" },
    { title: "Mountains", category: "Nature", seed: "bridge-10" },
    { title: "Dark Forest", category: "Nature", seed: "group-11" },
    { title: "Sea Tides", category: "Nature", seed: "waterfall-20" },
  ];

  const imgURL = seed => `https://picsum.photos/seed/${seed}/700/500`;

  const categories = ["All", ...new Set(images.map(i => i.category))];
  const filterButtonsEl = document.getElementById("filterButtons");
  const galleryRowEl = document.getElementById("galleryRow");

  let activeCategory = "All";
  let visibleImages = images;
  let currentIndex = 0;

  function renderFilters(){
    filterButtonsEl.innerHTML = "";
    categories.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderFilters();
        renderGallery();
      });
      filterButtonsEl.appendChild(btn);
    });
  }

  function renderGallery(){
    galleryRowEl.innerHTML = "";
    visibleImages = activeCategory === "All" ? images : images.filter(i => i.category === activeCategory);

    visibleImages.forEach((img, index) => {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-lg-4 gallery-item";
      col.innerHTML = `
        <div class="gallery-card" data-index="${index}">
          <img src="${imgURL(img.seed)}" alt="${img.title}" loading="lazy">
          <div class="card-overlay">
            <div>
              <span class="badge bg-primary mb-1">${img.category}</span>
              <p class="title">${img.title}</p>
            </div>
          </div>
        </div>
      `;
      col.querySelector(".gallery-card").addEventListener("click", () => openLightbox(index));
      galleryRowEl.appendChild(col);
    });
  }

  // Lightbox
  const lightboxModalEl = document.getElementById("lightboxModal");
  const lightboxModal = new bootstrap.Modal(lightboxModalEl);
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const imgCounter = document.getElementById("imgCounter");

  function openLightbox(index){
    currentIndex = index;
    updateLightbox();
    lightboxModal.show();
  }

  function updateLightbox(){
    const img = visibleImages[currentIndex];
    modalImage.src = imgURL(img.seed);
    modalImage.alt = img.title;
    modalTitle.textContent = img.title;
    imgCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;
  }

  document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    updateLightbox();
  });
  document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    updateLightbox();
  });

  document.addEventListener("keydown", e => {
    if (!lightboxModalEl.classList.contains("show")) return;
    if (e.key === "ArrowLeft") document.getElementById("prevBtn").click();
    if (e.key === "ArrowRight") document.getElementById("nextBtn").click();
  });

  renderFilters();
  renderGallery();