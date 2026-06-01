// ========== PRODUCT DATA ==========
const products = [
    {
        id: 1,
        name: "9 PM Eau de Parfum",
        brand: "Afnan",
        category: "homme",
        price: 70,
        oldPrice: 89,
        volume: "10ml",
        badge: "best",
        image: "images/9pm-eau-de-parfum.jpg",
        description: "Afnan 9PM est un parfum masculin puissant, oriental et épicé, qui incarne l'élégance et l'assurance."
    },
    {
        id: 2,
        name: "9 PM Rebel Eau de Parfum",
        brand: "Afnan",
        category: "unisexe",
        price: 70,
        oldPrice: 89,
        volume: "10ml",
        badge: "promo",
        image: "images/9pm-rebel.jpg",
        description: "Un parfum masculin frais et épicé, un incontournable."
    },
    {
        id: 3,
        name: "French avenue vuclan Feu EDP",
        brand: "French Avenue",
        category: "unisexe",
        price: 70,
        oldPrice: 89,
        volume: "10ml",
        badge: "new",
        image: "images/frenchAvenueulcanFeu.jpg",
        description: "Un parfum féminin gourmand et élégant."
    },
    {
        id: 4,
        name: "Prada Paradigme",
        brand: "Prada",
        category: "Homme",
        price: 100,
        oldPrice: 120,
        volume: "10ml",
        badge: "new",
        image: "images/PradaParadigme.jpg",
        description: "Un parfum audacieux et séduisant aux accents dorés."
    },
    {
        id: 5,
        name: "Yves Saint Laurent Y EDP",
        brand: "Yves Saint Laurent",
        category: "Homme",
        price: 110,
        oldPrice: 130,
        volume: "10ml",
        badge: "promo",
        image: "images/YSL-Y-EDP.jpg",
        description: "Un parfum fraiche aux notes de citron et menthe."
    },
    {
        id: 6,
        name: "L'Eau d'Issey Pour Homme EDT",
        brand: "Issey Miyake",
        category: "homme",
        price: 80,
        oldPrice: 100,
        volume: "10ml",
        badge: "promo",
        image: "images/eauDissey.jpg",
        description: "L'élégance masculine par excellence."
    },
    
    {
        id: 7,
        name: "Royal Blend French Avenue extrait de parfum",
        brand: "French Avenue",
        category: "Unisexe",
        price: 70,
        oldPrice: 89,
        volume: "10ml",
        badge: "promo",
        image: "images/royalBlendFA.jpg",
        description: "Le roi des parfums fruité et boisé."
    },
    {
        id: 8,
        name: "Club De nuit Intense Man",
        brand: "Armaf",
        category: "Homme",
        price: 60,
        oldPrice: 75,
        volume: "10ml",
        badge: "promo",
        image: "images/ClubDeNuit.jpg",
        description: "Épicé, boisé, agrumes, Ananas."
    },
    {
        id: 9,
        name: "Armaf Odyssey Mega",
        brand: "Armaf",
        category: "Homme",
        price: 60,
        oldPrice: 70,
        volume: "10ml",
        badge: "new",
        image: "images/megaArmaf.jpg",
        description: "Un mélange luxueux de bois de oud, palissandre et cardamome."
    },
    {
        id: 10,
        name: "Afnan Supremacy In Heaven",
        brand: "Afnan",
        category: "Homme",
        price: 80,
        oldPrice: 95,
        volume: "10ml",
        badge: "new",
        image: "images/inHeavenAfnan.jpg",
        description: "Un parfum féminin sensuel aux notes de tubéreuse et cacao."
    },
    {
        id: 11,
        name: "9 PM, 9 PM Rebel, Supremacy In Heaven",
        brand: "Afnan",
        category: "coffrets",
        price: 200,
        oldPrice: 240,
        volume: "10ml 10ml 10ml",
        badge: "promo",
        image: "images/Coffrets1A.png",
        description: "Coffret de 3 parfums Afnan pour homme."
    },
    
    {
        id: 13,
        name: "Vulcan Feu, Vulcan Sable, Vulcan Baie",
        brand: "French Avenue",
        category: "coffrets",
        price: 190,
        oldPrice: 240,
        volume: "10ml 10ml 10ml",
        badge: "promo",
        image: "images/Coffrets2A.png",
        description: "Coffret de 3 parfums french avenue vulcans."
    },
    {
        id: 14,
        name: "French avenue vuclan Baie EDP",
        brand: "French Avenue",
        category: "femme",
        price: 70,
        oldPrice: 89,
        volume: "100ml",
        badge: "new",
        image: "images/vulcanVaie2.jpg",
        description: "Un parfum feminin gourmand et élégant."
    },
    {
        id: 15,
        name: "French avenue vuclan Sable EDP",
        brand: "French Avenue",
        category: "Unisexe",
        price: 70,
        oldPrice: 89,
        volume: "10ml",
        badge: "new",
        image: "images/vulcan-sable.jpg",
        description: "Un parfum feminin gourmand et élégant."
    },
    {
        id: 16,
        name: "French Avenue Liquid Brun EDP",
        brand: "French Avenue",
        category: "homme",
        price: 70,
        oldPrice: 95,
        volume: "10ml",
        badge: "promo",
        image: "images/liquidBrun.jpg",
        description: "L'élégance masculine par excellence."
    },
    {
        id: 100,
        name: "Afnan Supremacy In Heaven",
        brand: "Prada",
        category: "100ml",
        price: 600,
        oldPrice: 700,
        volume: "100ml",
        badge: "new",
        image: "images/inHeavenAfnan.jpg",
        description: "Un parfum audacieux et séduisant aux accents dorés."
    },
    
];

// ========== STATE ==========
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    renderBestSellers();
    renderAllProducts();
    loadProductDetail();
    updateCartUI();
    updateWishlistUI();
    initHeader();
    initSearch();
    initCart();
    initMobileMenu();
    initFilters();
    initAnimations();
});

// ========== PRODUCT RENDERING ==========
function createProductCard(product) {
    const inWishlist = wishlist.includes(product.id);
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

    const badgeLabels = { new: 'Nouveau', promo: 'Promo', best: 'Bestseller' };

    return `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <a href="product.html?id=${product.id}" class="product-img">
                ${product.badge ? `<span class="product-badge badge-${product.badge}">${badgeLabels[product.badge]}</span>` : ''}
                <button class="product-wishlist ${inWishlist ? 'active' : ''}" onclick="event.preventDefault(); event.stopPropagation(); toggleWishlist(${product.id})" aria-label="Favoris">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                </button>
                ${product.image ? `<img src="${product.image}" alt="${product.name}" loading="lazy">` : '<div class="product-img-placeholder">🧴</div>'}
            </a>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <a href="product.html?id=${product.id}" class="product-name">${product.name}</a>
                <div class="product-volume">${product.volume}</div>
                <div class="product-price-row">
                    <span class="product-price">${product.price} DH</span>
                    ${product.oldPrice ? `<span class="product-old-price">${product.oldPrice} DH</span>` : ''}
                    ${discount ? `<span class="product-discount">-${discount}%</span>` : ''}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                    <span>Ajouter au panier</span>
                </button>
            </div>
        </div>
    `;
}

function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    const featured = products.filter(p => p.badge === 'new' || p.badge === 'best').slice(0, 8);
    container.innerHTML = featured.map(createProductCard).join('');
}

function renderBestSellers() {
    const container = document.getElementById('bestSellers');
    if (!container) return;
    const best = products.filter(p => p.badge === 'best' || p.badge === 'promo').slice(0, 8);
    container.innerHTML = best.map(createProductCard).join('');
}

function renderAllProducts(filter = 'all') {
    const container = document.getElementById('allProducts');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');
    const brandParam = urlParams.get('brand');

    let filtered = products;
    const activeFilter = catParam || filter;

    if (activeFilter !== 'all') {
        if (activeFilter === 'promo') {
            filtered = products.filter(p => p.oldPrice);
        } else {
            filtered = products.filter(p => p.category === activeFilter);
        }
    }

    if (brandParam) {
        filtered = filtered.filter(p => p.brand.toLowerCase() === brandParam.toLowerCase());
    }

    container.innerHTML = filtered.map(createProductCard).join('');

    const countEl = document.getElementById('productsCount');
    if (countEl) {
        countEl.textContent = `${filtered.length} produits`;
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === activeFilter);
    });
}

// ========== CART ==========
function addToCart(productId) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id: productId, qty: 1 });
    }
    saveCart();
    updateCartUI();
    openCart();

    const btn = document.querySelector(`.product-card[data-id="${productId}"] .add-to-cart`);
    if (btn) {
        btn.style.background = 'var(--success)';
        setTimeout(() => { btn.style.background = ''; }, 600);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateCartQty(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        removeFromCart(productId);
        return;
    }
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.qty : 0);
    }, 0);
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');

    if (countEl) {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        countEl.textContent = totalItems;
    }

    if (!itemsEl) return;

    if (cart.length === 0) {
        itemsEl.innerHTML = `<div class="cart-empty">Votre panier est vide</div>`;
        if (footerEl) footerEl.style.display = 'none';
        return;
    }

    if (footerEl) footerEl.style.display = 'flex';

    itemsEl.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        return `
            <div class="cart-item">
                <div class="cart-item-img">
                    ${product.image ? `<img src="${product.image}" alt="${product.name}">` : '🧴'}
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">${product.price} DH</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateCartQty(${product.id}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateCartQty(${product.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${product.id})">&times;</button>
            </div>
        `;
    }).join('');

    if (totalEl) {
        totalEl.textContent = `${getCartTotal()} DH`;
    }

    updateWhatsAppLink();
}

function updateWhatsAppLink() {
    const whatsappBtn = document.getElementById('whatsappOrder');
    if (!whatsappBtn || cart.length === 0) return;

    let message = 'Bonjour, je souhaite commander :\n';
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            message += `\n• ${product.name} (${product.volume}) x${item.qty} — ${product.price * item.qty} DH`;
        }
    });
    message += `\n\nTotal: ${getCartTotal()} DH`;

    whatsappBtn.href = `https://wa.me/212600000000?text=${encodeURIComponent(message)}`;
}

// ========== WISHLIST ==========
function toggleWishlist(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
    } else {
        wishlist.push(productId);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistUI();
    renderFeaturedProducts();
    renderBestSellers();
    renderAllProducts();
}

function updateWishlistUI() {
    const countEl = document.getElementById('wishlistCount');
    if (countEl) {
        countEl.textContent = wishlist.length;
    }
}

// ========== HEADER SCROLL ==========
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 10);
    });
}

// ========== SEARCH ==========
function initSearch() {
    const toggle = document.getElementById('searchToggle');
    const bar = document.getElementById('searchBar');
    const close = document.getElementById('searchClose');
    const input = document.getElementById('searchInput');

    if (!toggle || !bar) return;

    toggle.addEventListener('click', () => {
        bar.classList.toggle('active');
        if (bar.classList.contains('active')) {
            input.focus();
        }
    });

    if (close) {
        close.addEventListener('click', () => {
            bar.classList.remove('active');
            input.value = '';
        });
    }

    if (input) {
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const container = document.getElementById('allProducts');
            if (!container) return;

            if (!query) {
                renderAllProducts();
                return;
            }

            const filtered = products.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query)
            );

            container.innerHTML = filtered.map(createProductCard).join('');
        });
    }
}

// ========== CART SIDEBAR ==========
function initCart() {
    const toggle = document.getElementById('cartToggle');
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    const close = document.getElementById('cartClose');

    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', openCart);

    if (close) close.addEventListener('click', closeCart);
    if (overlay) overlay.addEventListener('click', closeCart);
}

function openCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar) sidebar.classList.add('active');
    if (overlay) overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (sidebar) sidebar.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = document.getElementById('mainNav');

    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        nav.classList.toggle('active');
    });

    document.querySelectorAll('.nav-dropdown > .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                link.parentElement.classList.toggle('active');
            }
        });
    });

    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768 && !nav.contains(e.target) && !btn.contains(e.target)) {
            btn.classList.remove('active');
            nav.classList.remove('active');
        }
    });
}

// ========== FILTERS (Products Page) ==========
function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            renderAllProducts(filter);
        });
    });

    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            const container = document.getElementById('allProducts');
            if (!container) return;

            const cards = [...container.querySelectorAll('.product-card')];
            const sortBy = sortSelect.value;

            cards.sort((a, b) => {
                const pA = products.find(p => p.id === parseInt(a.dataset.id));
                const pB = products.find(p => p.id === parseInt(b.dataset.id));
                if (!pA || !pB) return 0;

                switch (sortBy) {
                    case 'price-asc': return pA.price - pB.price;
                    case 'price-desc': return pB.price - pA.price;
                    case 'name': return pA.name.localeCompare(pB.name);
                    default: return 0;
                }
            });

            container.innerHTML = '';
            cards.forEach(card => container.appendChild(card));
        });
    }
}

// ========== ANIMATIONS ==========
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card, .feature, .category-card, .testimonial').forEach(el => {
        observer.observe(el);
    });
}

// ========== PRODUCT DETAIL PAGE ==========
function loadProductDetail() {
    const container = document.getElementById('productDetail');
    if (!container) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
        container.innerHTML = '<div style="text-align:center; padding:80px 20px;"><h2>Produit introuvable</h2><p style="margin-top:12px;"><a href="products.html" style="color:var(--accent);">Retour aux produits</a></p></div>';
        return;
    }

    // Update page title
    document.title = `${product.name} — L'Avenue des Parfums`;

    const inWishlist = wishlist.includes(product.id);
    const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

    container.innerHTML = `
        <div class="product-detail">
            <div class="container">
                <div style="margin-bottom:20px; font-size:0.85rem; color:var(--text-light);">
                    <a href="index.html" style="color:var(--text-light);">Accueil</a> /
                    <a href="products.html" style="color:var(--text-light);">Produits</a> /
                    <span style="color:var(--text);">${product.name}</span>
                </div>
                <div class="product-detail-grid">
                    <div class="product-gallery">
                        <div class="product-main-img">
                            ${product.image ? `<img src="${product.image}" alt="${product.name}">` : '<div class="product-img-placeholder" style="font-size:6rem;">🧴</div>'}
                        </div>
                    </div>
                    <div class="product-details">
                        <div class="product-brand">${product.brand}</div>
                        <h1>${product.name}</h1>
                        <div class="product-price-row">
                            <span class="product-price" id="detailPrice">${product.price} DH</span>
                            ${product.oldPrice ? `<span class="product-old-price" id="detailOldPrice">${product.oldPrice} DH</span>` : ''}
                            ${discount ? `<span class="product-discount">-${discount}%</span>` : ''}
                        </div>
                        <p class="product-desc">${product.description}</p>
                        <div class="product-meta">
                            <div class="product-meta-item">
                                <span class="product-meta-label">Marque</span>
                                <span><strong>${product.brand}</strong></span>
                            </div>
                            <div class="product-meta-item">
                                <span class="product-meta-label">Volume</span>
                                <span><strong>${product.volume}</strong></span>
                            </div>
                            <div class="product-meta-item">
                                <span class="product-meta-label">Catégorie</span>
                                <span><strong>${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</strong></span>
                            </div>
                        </div>
                        ${product.volumes ? `
                        <div style="margin-bottom:24px;">
                            <label style="font-size:0.85rem; font-weight:500; margin-bottom:10px; display:block;">Choisir le volume :</label>
                            <div style="display:flex; gap:10px; flex-wrap:wrap;" id="volumeOptions">
                                ${product.volumes.map((v, i) => `
                                    <button class="volume-btn ${i === 0 ? 'active' : ''}" data-price="${v.price}" data-oldprice="${v.oldPrice || ''}" data-volume="${v.label}" onclick="selectVolume(this, ${product.id})">
                                        <span style="display:block; font-weight:600;">${v.label}</span>
                                        <span style="display:block; font-size:0.85rem; color:var(--accent);">${v.price} DH</span>
                                    </button>
                                `).join('')}
                            </div>
                        </div>` : ''}
                        <div class="product-actions">
                            <div class="qty-group">
                                <button class="qty-btn" onclick="changeDetailQty(-1)">−</button>
                                <div class="qty-val" id="detailQty">1</div>
                                <button class="qty-btn" onclick="changeDetailQty(1)">+</button>
                            </div>
                            <button class="btn btn-primary" onclick="addToCartDetail(${product.id})" style="flex:1;">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
                                Ajouter au panier
                            </button>
                            <button class="btn btn-secondary" onclick="toggleWishlist(${product.id})" style="width:48px; padding:0;" aria-label="Favoris">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="${inWishlist ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                            </button>
                        </div>
                        <div style="display:flex; flex-direction:column; gap:10px; font-size:0.85rem; color:var(--text-light); padding:20px; background:var(--bg-gray); border-radius:var(--radius-lg);">
                            <div style="display:flex; align-items:center; gap:8px;">
                                <span style="color:var(--success);">✓</span>
                                <span>Produit 100% authentique</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <span style="color:var(--success);">✓</span>
                                <span>Livraison gratuite à partir de 200 DH</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <span style="color:var(--success);">✓</span>
                                <span>Paiement à la livraison</span>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px;">
                                <span style="color:var(--success);">✓</span>
                                <span>Support client via WhatsApp</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

let detailQty = 1;

function changeDetailQty(delta) {
    detailQty = Math.max(1, detailQty + delta);
    const el = document.getElementById('detailQty');
    if (el) el.textContent = detailQty;
}

function selectVolume(btn, productId) {
    document.querySelectorAll('.volume-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const price = btn.dataset.price;
    const oldPrice = btn.dataset.oldprice;
    const priceEl = document.getElementById('detailPrice');
    const oldPriceEl = document.getElementById('detailOldPrice');
    if (priceEl) priceEl.textContent = `${price} DH`;
    if (oldPriceEl) {
        if (oldPrice) {
            oldPriceEl.textContent = `${oldPrice} DH`;
            oldPriceEl.style.display = '';
        } else {
            oldPriceEl.style.display = 'none';
        }
    }
}

function addToCartDetail(productId) {
    for (let i = 0; i < detailQty; i++) {
        addToCart(productId);
    }
    detailQty = 1;
    const el = document.getElementById('detailQty');
    if (el) el.textContent = 1;
}

// ========== CHECKOUT HELPERS ==========
function getShipping() {
    return getCartTotal() >= 200 ? 0 : 30;
}

function loadCheckoutSummary() {
    const container = document.getElementById('checkoutItems');
    const totalEl = document.getElementById('checkoutTotal');
    if (!container || !totalEl) return;

    if (cart.length === 0) {
        container.innerHTML = '<p>Votre panier est vide.</p>';
        return;
    }

    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        return `
            <div class="order-item">
                <span>${product.name} x${item.qty}</span>
                <span>${product.price * item.qty} DH</span>
            </div>
        `;
    }).join('');

    const shipping = getShipping();
    container.innerHTML += `
        <div class="order-item">
            <span>Livraison</span>
            <span>${shipping === 0 ? 'Gratuite' : shipping + ' DH'}</span>
        </div>
    `;

    totalEl.textContent = `${getCartTotal() + shipping} DH`;
}
