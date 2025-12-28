// Global variables
let currentSlide = 0;
let sliderInterval;
let data = null;
let map = null;
let currentPage = 'home';

// Load data from JSON
async function loadData() {
    try {
        const response = await fetch('data.json');
        data = await response.json();
        updateStoreName();
        initializeSlider();
        loadCategories();
        updateContactInfo();
        initMap();
        setupRouting();
    } catch (error) {
        console.error('Error loading data:', error);
        // Fallback data if JSON fails to load
        data = {
            storeName: "Moda Dünyası",
            slider: [
                {
                    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop",
                    title: "Hoş Geldiniz",
                    description: "Kaliteli ürünler ve müşteri memnuniyeti odaklı hizmet anlayışımızla yanınızdayız"
                }
            ],
            categories: [],
            products: {},
            contact: {
                address: "Örnek Mahalle, Örnek Sokak No:123\nİstanbul, Türkiye",
                phone: "+90 (212) 123 45 67",
                email: "info@magaza.com",
                hours: "Pazartesi - Cumartesi: 09:00 - 20:00\nPazar: 10:00 - 18:00",
                map: { lat: 41.0082, lng: 28.9784 }
            }
        };
        updateStoreName();
        initializeSlider();
        loadCategories();
        updateContactInfo();
        initMap();
        setupRouting();
    }
}

// Update store name
function updateStoreName() {
    if (data && data.storeName) {
        const storeNameEl = document.getElementById('storeName');
        if (storeNameEl) {
            storeNameEl.textContent = data.storeName;
        }
    }
}

// Initialize Slider
function initializeSlider() {
    if (!data || !data.slider) return;
    
    const sliderWrapper = document.getElementById('sliderWrapper');
    const sliderDots = document.getElementById('sliderDots');
    
    if (!sliderWrapper || !sliderDots) return;
    
    // Clear existing content
    sliderWrapper.innerHTML = '';
    sliderDots.innerHTML = '';
    
    // Create slider items
    data.slider.forEach((slide, index) => {
        // Create slide item
        const slideItem = document.createElement('div');
        slideItem.className = 'slider-item';
        slideItem.innerHTML = `
            <img src="${slide.image}" alt="${slide.title}" loading="lazy">
            <div class="slider-content">
                <h2>${slide.title}</h2>
                <p>${slide.description}</p>
            </div>
        `;
        sliderWrapper.appendChild(slideItem);
        
        // Create dot
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        sliderDots.appendChild(dot);
    });
    
    // Set initial position
    updateSliderPosition();
    
    // Start auto-slide
    startAutoSlide();
    
    // Add event listeners for manual navigation
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => prevSlide());
    if (nextBtn) nextBtn.addEventListener('click', () => nextSlide());
    
    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    
    sliderWrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    sliderWrapper.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        if (touchEndX < touchStartX - 50) {
            nextSlide();
        }
        if (touchEndX > touchStartX + 50) {
            prevSlide();
        }
    }
    
    // Pause on hover
    sliderWrapper.addEventListener('mouseenter', () => {
        stopAutoSlide();
    });
    
    sliderWrapper.addEventListener('mouseleave', () => {
        startAutoSlide();
    });
}

// Slider navigation functions
function updateSliderPosition() {
    const sliderWrapper = document.getElementById('sliderWrapper');
    const dots = document.querySelectorAll('.dot');
    
    if (sliderWrapper) {
        sliderWrapper.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    
    // Update active dot
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    if (!data || !data.slider) return;
    currentSlide = (currentSlide + 1) % data.slider.length;
    updateSliderPosition();
    resetAutoSlide();
}

function prevSlide() {
    if (!data || !data.slider) return;
    currentSlide = (currentSlide - 1 + data.slider.length) % data.slider.length;
    updateSliderPosition();
    resetAutoSlide();
}

function goToSlide(index) {
    if (!data || !data.slider) return;
    currentSlide = index;
    updateSliderPosition();
    resetAutoSlide();
}

// Auto-slide functions
function startAutoSlide() {
    // Slow auto-slide: 8 seconds
    sliderInterval = setInterval(() => {
        nextSlide();
    }, 8000);
}

function stopAutoSlide() {
    if (sliderInterval) {
        clearInterval(sliderInterval);
    }
}

function resetAutoSlide() {
    stopAutoSlide();
    startAutoSlide();
}

// Load Categories
function loadCategories() {
    if (!data || !data.categories) return;
    
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;
    
    categoriesGrid.innerHTML = '';
    
    data.categories.forEach(category => {
        const categoryCard = document.createElement('div');
        categoryCard.className = 'product-card';
        categoryCard.setAttribute('data-category', category.id);
        categoryCard.innerHTML = `
            <img src="${category.image}" alt="${category.name}" class="product-image" loading="lazy">
            <div class="product-info">
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </div>
        `;
        categoryCard.addEventListener('click', () => {
            showCategoryPage(category.id);
        });
        categoriesGrid.appendChild(categoryCard);
    });
}

// Show Category Page
function showCategoryPage(categoryId) {
    currentPage = 'category';
    
    // Hide main sections
    document.getElementById('anasayfa').style.display = 'none';
    document.getElementById('hakkimizda').style.display = 'none';
    document.getElementById('urunler').style.display = 'none';
    document.getElementById('iletisim').style.display = 'none';
    
    // Show category page
    const categoryPage = document.getElementById('categoryPage');
    categoryPage.style.display = 'block';
    
    // Find category
    const category = data.categories.find(cat => cat.id === categoryId);
    if (!category) return;
    
    // Update category title and description
    document.getElementById('categoryTitle').textContent = category.name;
    document.getElementById('categoryDescription').textContent = category.description;
    
    // Load products for this category
    const products = data.products[categoryId] || [];
    const categoryProductsGrid = document.getElementById('categoryProductsGrid');
    categoryProductsGrid.innerHTML = '';
    
    if (products.length === 0) {
        categoryProductsGrid.innerHTML = '<p style="text-align: center; padding: 40px; font-size: 1.2rem; color: #999;">Bu kategoride henüz ürün bulunmamaktadır.</p>';
        return;
    }
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        // Get images for slider
        const images = product.images || [product.image];
        const firstImage = images[0] || product.image;
        
        let imageHTML = '';
        if (images.length > 1) {
            imageHTML = `
                <div class="product-card-image-slider">
                    ${images.map((img, idx) => `
                        <img src="${img}" alt="${product.name}" class="${idx === 0 ? 'active' : ''}" loading="lazy">
                    `).join('')}
                    <button class="product-card-image-nav prev">‹</button>
                    <button class="product-card-image-nav next">›</button>
                </div>
            `;
        } else {
            imageHTML = `<img src="${firstImage}" alt="${product.name}" class="product-image" loading="lazy">`;
        }
        
        productCard.innerHTML = `
            ${imageHTML}
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-price">
                    <span class="price-label">Etiket:</span>
                    <span class="price-current">${product.price.toFixed(2)} ₺</span>
                    ${product.oldPrice ? `<span class="price-old">${product.oldPrice.toFixed(2)} ₺</span>` : ''}
                    ${product.oldPrice ? `<span class="price-badge">İndirimli!</span>` : ''}
                </div>
            </div>
        `;
        
        // Add click event to show product detail
        productCard.addEventListener('click', () => {
            showProductDetail(product, categoryId);
        });
        
        // Setup image slider for product card if multiple images
        if (images.length > 1) {
            setupProductCardSlider(productCard, images);
        }
        
        categoryProductsGrid.appendChild(productCard);
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Back to home
function backToHome() {
    currentPage = 'home';
    
    // Show main sections
    document.getElementById('anasayfa').style.display = 'block';
    document.getElementById('hakkimizda').style.display = 'block';
    document.getElementById('urunler').style.display = 'block';
    document.getElementById('iletisim').style.display = 'block';
    
    // Hide category and detail pages
    document.getElementById('categoryPage').style.display = 'none';
    document.getElementById('productDetailPage').style.display = 'none';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Back from detail to category
function backFromDetail() {
    // Show category page if we came from there
    const categoryPage = document.getElementById('categoryPage');
    if (categoryPage && categoryPage.style.display !== 'none') {
        currentPage = 'category';
        document.getElementById('productDetailPage').style.display = 'none';
    } else {
        backToHome();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Show Product Detail Page
function showProductDetail(product, categoryId) {
    currentPage = 'detail';
    
    // Hide category page
    document.getElementById('categoryPage').style.display = 'none';
    
    // Show detail page
    const detailPage = document.getElementById('productDetailPage');
    detailPage.style.display = 'block';
    
    // Get images for slider
    const images = product.images || [product.image];
    
    // Build detail HTML
    const detailContainer = document.getElementById('productDetailContainer');
    detailContainer.innerHTML = `
        <div class="product-image-slider">
            <div class="product-image-wrapper">
                ${images.map((img, idx) => `
                    <img src="${img}" alt="${product.name}" class="${idx === 0 ? 'active' : ''}" loading="lazy">
                `).join('')}
                <button class="product-image-nav prev">‹</button>
                <button class="product-image-nav next">›</button>
            </div>
            ${images.length > 1 ? `
                <div class="product-image-thumbnails">
                    ${images.map((img, idx) => `
                        <img src="${img}" alt="Thumbnail ${idx + 1}" class="product-image-thumbnail ${idx === 0 ? 'active' : ''}" data-index="${idx}">
                    `).join('')}
                </div>
            ` : ''}
        </div>
        <div class="product-detail-info">
            <h1>${product.name}</h1>
            <div class="product-price">
                <span class="price-label">Etiket:</span>
                <span class="price-current">${product.price.toFixed(2)} ₺</span>
                ${product.oldPrice ? `<span class="price-old">${product.oldPrice.toFixed(2)} ₺</span>` : ''}
                ${product.oldPrice ? `<span class="price-badge">İndirimli!</span>` : ''}
            </div>
            <p class="product-description">${product.description}</p>
            ${product.details ? `<div class="product-details"><strong>Detaylar:</strong><br>${product.details}</div>` : ''}
            ${product.features ? `
                <div class="product-features">
                    <h3>Özellikler</h3>
                    <ul>
                        ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                    </ul>
                </div>
            ` : ''}
            ${product.sizes ? `
                <div class="product-sizes">
                    <h3>Bedenler</h3>
                    <div class="size-options">
                        ${product.sizes.map(size => `<span class="size-option">${size}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
            ${product.colors ? `
                <div class="product-colors">
                    <h3>Renkler</h3>
                    <div class="color-options">
                        ${product.colors.map(color => `<span class="color-option">${color}</span>`).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    // Setup image slider
    if (images.length > 1) {
        setupProductDetailSlider(images);
    }
    
    // Setup size/color selection
    setupProductOptions();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Setup Product Detail Image Slider
function setupProductDetailSlider(images) {
    let currentImageIndex = 0;
    const imageElements = document.querySelectorAll('.product-image-wrapper img');
    const thumbnailElements = document.querySelectorAll('.product-image-thumbnail');
    const prevBtn = document.querySelector('.product-image-nav.prev');
    const nextBtn = document.querySelector('.product-image-nav.next');
    
    function showImage(index) {
        imageElements.forEach((img, idx) => {
            img.classList.toggle('active', idx === index);
        });
        thumbnailElements.forEach((thumb, idx) => {
            thumb.classList.toggle('active', idx === index);
        });
        currentImageIndex = index;
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = (currentImageIndex - 1 + images.length) % images.length;
            showImage(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = (currentImageIndex + 1) % images.length;
            showImage(newIndex);
        });
    }
    
    thumbnailElements.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            showImage(index);
        });
    });
}

// Setup Product Card Image Slider
function setupProductCardSlider(card, images) {
    let currentImageIndex = 0;
    const imageElements = card.querySelectorAll('.product-card-image-slider img');
    const prevBtn = card.querySelector('.product-card-image-nav.prev');
    const nextBtn = card.querySelector('.product-card-image-nav.next');
    
    function showImage(index) {
        imageElements.forEach((img, idx) => {
            img.classList.toggle('active', idx === index);
        });
        currentImageIndex = index;
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const newIndex = (currentImageIndex - 1 + images.length) % images.length;
            showImage(newIndex);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const newIndex = (currentImageIndex + 1) % images.length;
            showImage(newIndex);
        });
    }
}

// Setup Product Options (Size/Color)
function setupProductOptions() {
    const sizeOptions = document.querySelectorAll('.size-option');
    const colorOptions = document.querySelectorAll('.color-option');
    
    sizeOptions.forEach(option => {
        option.addEventListener('click', () => {
            sizeOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
    
    colorOptions.forEach(option => {
        option.addEventListener('click', () => {
            colorOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
        });
    });
}

// Setup Routing
function setupRouting() {
    const backBtn = document.getElementById('backBtn');
    if (backBtn) {
        backBtn.addEventListener('click', backToHome);
    }
    
    const backFromDetailBtn = document.getElementById('backFromDetailBtn');
    if (backFromDetailBtn) {
        backFromDetailBtn.addEventListener('click', backFromDetail);
    }
    
    // Handle browser back button
    window.addEventListener('popstate', (e) => {
        if (currentPage === 'category' || currentPage === 'detail') {
            backToHome();
        }
    });
}

// Update Contact Info
function updateContactInfo() {
    if (!data || !data.contact) return;
    
    const addressEl = document.getElementById('address');
    const phoneEl = document.getElementById('phone');
    const emailEl = document.getElementById('email');
    const hoursEl = document.getElementById('hours');
    
    if (addressEl) addressEl.innerHTML = data.contact.address.replace(/\n/g, '<br>');
    if (phoneEl) phoneEl.textContent = data.contact.phone;
    if (emailEl) {
        emailEl.textContent = data.contact.email;
        emailEl.style.cursor = 'pointer';
        emailEl.addEventListener('click', () => {
            window.location.href = `mailto:${data.contact.email}`;
        });
    }
    if (hoursEl) hoursEl.innerHTML = data.contact.hours.replace(/\n/g, '<br>');
}

// Initialize Map with Leaflet
function initMap() {
    if (!data || !data.contact || !data.contact.map) return;
    
    const mapContainer = document.getElementById('map');
    if (!mapContainer) return;
    
    // Clear any existing content
    mapContainer.innerHTML = '';
    
    const mapLocation = [data.contact.map.lat, data.contact.map.lng];
    
    // Initialize map
    map = L.map('map').setView(mapLocation, 15);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add marker
    L.marker(mapLocation)
        .addTo(map)
        .bindPopup('Moda Dünyası<br>Mağaza Konumu')
        .openPopup();
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        
        // If not on home page, go to home first
        if (currentPage !== 'home') {
            backToHome();
            // Wait for page to show, then scroll
            setTimeout(() => {
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }, 100);
        } else {
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
        
        // Close mobile menu if open
        if (navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

if (navbar) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            navbar.style.boxShadow = '0 2px 30px rgba(251, 191, 36, 0.3)';
            navbar.style.borderBottomColor = 'rgba(251, 191, 36, 0.4)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(251, 191, 36, 0.2)';
            navbar.style.borderBottomColor = 'rgba(251, 191, 36, 0.3)';
        }
        
        lastScroll = currentScroll;
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .product-card, .info-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadData();
});
