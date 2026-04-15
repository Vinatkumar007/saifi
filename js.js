

const WA = '919289806798';

const products = [
    // PATIALA SUITS
    { id: 1, cat: 'patiala', name: 'Classic Patiala Suit Stitching - Cotton Fabric', price: 999, original: 1299, img: '1.jpg', badge: 'Best Seller', tag: 'seller', rating: 4.9, reviews: 312, designs: ['Cotton White', 'Cotton Blue', 'Cotton Pink', 'Cotton Yellow'] },
    { id: 2, cat: 'patiala', name: 'Embroidered Patiala Suit - Heavy Work', price: 1799, original: 2299, img: '2.webp', badge: 'Trending', tag: 'trending', rating: 4.8, reviews: 189, designs: ['Red Embroidery', 'Blue Embroidery', 'Green Embroidery', 'Golden Work'] },
    { id: 3, cat: 'patiala', name: 'Silk Patiala Suit - Party Wear', price: 2499, original: 3299, img: '3.webp', badge: 'Recommended', tag: 'recommend', rating: 4.9, reviews: 245, designs: ['Maroon Silk', 'Royal Blue', 'Emerald Green', 'Rose Gold'] },
    { id: 4, cat: 'patiala', name: 'Printed Patiala Suit - Casual Wear', price: 799, original: 1099, img: '4.jpg', badge: '20% OFF', tag: 'new', rating: 4.7, reviews: 156, designs: ['Floral Print', 'Geometric Print', 'Abstract Print', 'Paisley Print'] },
    { id: 5, cat: 'patiala', name: 'Designer Patiala Suit - Festival Special', price: 1499, original: 1999, img: '5.webp', badge: 'Best Seller', tag: 'seller', rating: 4.8, reviews: 198, designs: ['Peach', 'Lavender', 'Mint Green', 'Coral'] },
    { id: 6, cat: 'patiala', name: 'Bridal Patiala Suit - Premium Zari Work', price: 3499, original: 4499, img: '6.jfif', badge: 'Premium', tag: 'recommend', rating: 5.0, reviews: 87, designs: ['Bridal Red', 'Golden', 'Ivory White', 'Deep Maroon'] },

    // FANCY BLOUSES
    { id: 7, cat: 'blouse', name: 'Fancy Backless Blouse Design - Silk', price: 699, original: 999, img: '7.webp', badge: 'Trending', tag: 'trending', rating: 4.9, reviews: 421, designs: ['Blush Pink', 'Royal Blue', 'Black', 'Red Silk'] },
    { id: 8, cat: 'blouse', name: 'Heavy Embroidered Blouse - Bridal', price: 1499, original: 1999, img: 'b2.jfif', badge: 'Best Seller', tag: 'seller', rating: 4.9, reviews: 334, designs: ['Bridal Red', 'Maroon', 'Golden Beige', 'Wine'] },
    { id: 9, cat: 'blouse', name: 'Halter Neck Fancy Blouse - Party Wear', price: 899, original: 1199, img: 'b3.webp', badge: 'Recommended', tag: 'recommend', rating: 4.8, reviews: 267, designs: ['Black Velvet', 'Midnight Blue', 'Emerald', 'Burgundy'] },
    { id: 10, cat: 'blouse', name: 'Zari Thread Work Blouse - Festival Wear', price: 1199, original: 1599, img: 'b4.jpg', badge: '20% OFF', tag: 'new', rating: 4.7, reviews: 178, designs: ['Gold Zari', 'Silver Zari', 'Copper Zari', 'Antique Gold'] },
    { id: 11, cat: 'blouse', name: 'Mirror Work Blouse - Rajasthani Style', price: 999, original: 1399, img: 'b5.webp', badge: 'Trending', tag: 'trending', rating: 4.8, reviews: 203, designs: ['Orange Mirror', 'Pink Mirror', 'Red Mirror', 'Blue Mirror'] },
    { id: 12, cat: 'blouse', name: 'Cold Shoulder Fancy Blouse - Designer Cut', price: 799, original: 1099, img: 'b6.jpg', badge: 'Best Seller', tag: 'seller', rating: 4.9, reviews: 389, designs: ['White Cotton', 'Navy Blue', 'Mustard Yellow', 'Sage Green'] },
    { id: 13, cat: 'blouse', name: 'Full Sleeve Brocade Blouse - Heavy Work', price: 1299, original: 1699, img: 'b7.webp', badge: 'Recommended', tag: 'recommend', rating: 4.8, reviews: 156, designs: ['Brocade Gold', 'Brocade Silver', 'Brocade Maroon', 'Brocade Green'] },

    // DESIGNER SUITS
    { id: 14, cat: 'designer', name: 'Anarkali Designer Suit - Full Flare', price: 2299, original: 2999, img: 'd1.webp', badge: 'Best Seller', tag: 'seller', rating: 4.9, reviews: 512, designs: ['Peach Anarkali', 'Blue Anarkali', 'Red Anarkali', 'Purple Anarkali'] },
    { id: 15, cat: 'designer', name: 'Straight Cut Suit - Office Wear', price: 1299, original: 1699, img: 'd2.webp', badge: 'Recommended', tag: 'recommend', rating: 4.7, reviews: 298, designs: ['Grey Formal', 'Navy Blue', 'Charcoal', 'White Cotton'] },
    { id: 16, cat: 'designer', name: 'Sharara Designer Suit - Wedding Wear', price: 2999, original: 3999, img: 'd3.webp', badge: 'Trending', tag: 'trending', rating: 4.9, reviews: 187, designs: ['Bridal Pink', 'Golden Beige', 'Mint Green', 'Coral Orange'] },
    { id: 17, cat: 'designer', name: 'Palazzo Suit - Designer Embroidery', price: 1799, original: 2399, img: '4.jpg', badge: '20% OFF', tag: 'new', rating: 4.8, reviews: 234, designs: ['Floral Palazzo', 'Printed Palazzo', 'Embroidered', 'Mirror Work'] },
    { id: 18, cat: 'designer', name: 'Georgette Suit - Party Wear Collection', price: 1999, original: 2699, img: 'd5.webp', badge: 'Best Seller', tag: 'seller', rating: 4.9, reviews: 341, designs: ['Georgette Blue', 'Georgette Pink', 'Georgette Maroon', 'Georgette Green'] },
    { id: 19, cat: 'designer', name: 'Net Dupatta Suit - Heavy Embroidered', price: 2499, original: 3299, img: 'd6.jpg', badge: 'Recommended', tag: 'recommend', rating: 4.9, reviews: 156, designs: ['Net Pink', 'Net Blue', 'Net Yellow', 'Net White'] },
    { id: 20, cat: 'designer', name: 'Lucknowi Chikankari Suit', price: 1599, original: 2099, img: 'd7.webp', badge: 'Trending', tag: 'trending', rating: 4.8, reviews: 278, designs: ['White Chikankari', 'Pastel Pink', 'Light Blue', 'Ivory'] },

    // TRENDING BLOUSES
    { id: 21, cat: 'trending', name: 'Keyhole Back Blouse - Latest Design', price: 699, original: 999, img: 't1.jpg', badge: 'Trending', tag: 'trending', rating: 4.9, reviews: 445, designs: ['Black Keyhole', 'White Keyhole', 'Red Keyhole', 'Blue Keyhole'] },
    { id: 22, cat: 'trending', name: 'Cape Style Blouse - Fusion Wear', price: 1099, original: 1499, img: 't2.avif', badge: 'Best Seller', tag: 'seller', rating: 4.8, reviews: 312, designs: ['Cape Black', 'Cape Maroon', 'Cape Teal', 'Cape White'] },
    { id: 23, cat: 'trending', name: 'Peplum Blouse - Modern Trendy Look', price: 849, original: 1149, img: 't3.jpeg', badge: 'Recommended', tag: 'recommend', rating: 4.7, reviews: 189, designs: ['Peplum Pink', 'Peplum Blue', 'Peplum Green', 'Peplum Yellow'] },
    { id: 24, cat: 'trending', name: 'Bow Back Blouse - Stylish Designer', price: 799, original: 1099, img: 't4.webp', badge: '20% OFF', tag: 'new', rating: 4.8, reviews: 223, designs: ['Bow Red', 'Bow Blue', 'Bow White', 'Bow Black'] },
    { id: 25, cat: 'trending', name: 'Ruffle Sleeve Blouse - Latest Trend 2024', price: 949, original: 1299, img: 't5.webp', badge: 'Trending', tag: 'trending', rating: 4.9, reviews: 367, designs: ['Ruffle Pink', 'Ruffle Mint', 'Ruffle Coral', 'Ruffle White'] },
    { id: 26, cat: 'trending', name: 'Boat Neck Embroidery Blouse', price: 599, original: 849, img: 't6.jpeg', badge: 'Best Seller', tag: 'seller', rating: 4.8, reviews: 298, designs: ['Cotton Blue', 'Cotton Red', 'Cotton Green', 'Cotton Yellow'] },

    // NEW FANCY SUITS
    { id: 27, cat: 'new', name: 'New Collection - Indo Western Suit', price: 1999, original: 2699, img: 'n1.webp', badge: 'New Arrival', tag: 'new', rating: 4.8, reviews: 134, designs: ['Indo Blue', 'Indo Pink', 'Indo Beige', 'Indo Green'] },
    { id: 28, cat: 'new', name: 'Dhoti Style Suit - Festive 2024', price: 2199, original: 2899, img: 'n2.jfif', badge: 'New Arrival', tag: 'new', rating: 4.7, reviews: 98, designs: ['Dhoti Maroon', 'Dhoti Green', 'Dhoti Blue', 'Dhoti Pink'] },
    { id: 29, cat: 'new', name: 'Jacket Style Kurti Suit - New Design', price: 1499, original: 1999, img: 'n3.webp', badge: 'New Arrival', tag: 'new', rating: 4.9, reviews: 112, designs: ['Jacket Red', 'Jacket Blue', 'Jacket Green', 'Jacket White'] },
    { id: 30, cat: 'new', name: 'Long Coat Suit - Designer Premium', price: 2799, original: 3699, img: 'n4.jpg', badge: 'Premium', tag: 'recommend', rating: 4.9, reviews: 78, designs: ['Coat Maroon', 'Coat Black', 'Coat Navy', 'Coat Teal'] },
    { id: 31, cat: 'new', name: 'Kurti with Tulip Pants - Trendy Combo', price: 1299, original: 1799, img: 'n5.jfif', badge: 'Trending', tag: 'trending', rating: 4.8, reviews: 167, designs: ['Tulip Blue', 'Tulip Pink', 'Tulip Green', 'Tulip Orange'] },
    { id: 32, cat: 'new', name: 'Flared Kurti with Palazzo - New Style', price: 1199, original: 1599, img: 'n6.jpg', badge: 'New Arrival', tag: 'new', rating: 4.7, reviews: 145, designs: ['Flared Peach', 'Flared Lavender', 'Flared Mint', 'Flared Yellow'] },
];

const tagMap = { seller: 'Best Seller', trending: 'Trending', recommend: 'Recommended', new: 'New Arrival' };
const tagClass = { seller: 'badge-seller', trending: 'badge-trending', recommend: 'badge-recommend', new: 'badge-new' };

function starsHTML() { return `<div class="stars">${'<svg class="star" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>'.repeat(5)}</div>`; }

function productCard(p) {
    const save = Math.round(((p.original - p.price) / p.original) * 100);
    const opts = p.designs.map(d => `<option value="${d}">${d}</option>`).join('');
    const waMsg = encodeURIComponent(`Hello Farshu Boutique, I want to order: ${p.name}. Please share the details and price.`);
    return `<div class="product-card fade-in" data-cat="${p.cat}" data-id="${p.id}">
    <div class="product-img-wrap">
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="product-badge">
        <span class="badge badge-discount">-${save}%</span>
        <span class="badge ${tagClass[p.tag]}">${tagMap[p.tag]}</span>
      </div>
      <div class="product-wishlist" onclick="toggleWish(this)" aria-label="Wishlist"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    </div>
    <div class="product-info">
      <div class="product-rating">${starsHTML()}<span class="rating-count">${p.rating} (${p.reviews})</span></div>
      <div class="product-name">${p.name}</div>
      <div class="product-price-row">
        <span class="price-current">Rs.${p.price.toLocaleString('en-IN')}</span>
        <span class="price-original">Rs.${p.original.toLocaleString('en-IN')}</span>
        <span class="price-save">Save Rs.${(p.original - p.price).toLocaleString('en-IN')}</span>
      </div>
      <select class="product-select" id="sel-${p.id}">${opts}</select>
      <a href="https://wa.me/${WA}?text=${waMsg}" target="_blank" class="btn-wa-product">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Inquire on WhatsApp
      </a>
    </div>
  </div>`;
}

function renderProducts(cat) {
    const filtered = cat === 'all' ? products : products.filter(p => p.cat === cat);
    const grid = document.getElementById('productGrid');
    grid.innerHTML = filtered.map(productCard).join('');
    observeCards();
}

function renderBestsellers() {
    const bs = products.filter(p => p.tag === 'seller').slice(0, 6);
    document.getElementById('bestsellerGrid').innerHTML = bs.map(productCard).join('');
    observeCards();
}

function renderRecommended() {
    const rec = products.filter(p => p.tag === 'recommend').slice(0, 6);
    document.getElementById('recommendedGrid').innerHTML = rec.map(productCard).join('');
    observeCards();
}

function filterProducts(cat) {
    renderProducts(cat);
    // Update nav items
    document.querySelectorAll('.cat-nav-item').forEach(el => { el.classList.remove('active'); });
    const cats = ['all', 'patiala', 'blouse', 'designer', 'trending', 'new'];
    const idx = cats.indexOf(cat);
    const items = document.querySelectorAll('.cat-nav-item');
    if (idx >= 0 && items[idx]) items[idx].classList.add('active');
    // Update filter tabs
    document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.cat === cat);
    });
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleWish(btn) {
    const svg = btn.querySelector('svg path');
    const isActive = btn.classList.toggle('active');
    btn.style.background = isActive ? 'var(--maroon)' : 'rgba(255,255,255,0.9)';
    btn.querySelector('svg').style.fill = isActive ? 'var(--white)' : 'none';
    btn.querySelector('svg').style.stroke = isActive ? 'var(--white)' : 'var(--maroon)';
}

function submitInquiry() {
    const name = document.getElementById('fname').value.trim();
    const phone = document.getElementById('fphone').value.trim();
    const product = document.getElementById('fproduct').value;
    const msg = document.getElementById('fmsg').value.trim();
    if (!name || !phone) { alert('Please fill in your name and phone number.'); return; }
    const wa = `Hello Farshu Boutique!\n\nName: ${name}\nPhone: ${phone}\nProduct: ${product || 'General Inquiry'}\nMessage: ${msg || 'Please share product details'}\n\nI am interested in placing an order. Please guide me.`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(wa)}`, '_blank');
}

// SEARCH FILTER
document.getElementById('searchInput').addEventListener('input', function () {
    const q = this.value.toLowerCase().trim();
    if (!q) { renderProducts('all'); return; }
    const filtered = products.filter(p => p.name.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q));
    const grid = document.getElementById('productGrid');
    if (filtered.length === 0) { grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:var(--text-light);padding:40px;font-size:0.9rem;">No products found. Try a different search term.</p>'; return; }
    grid.innerHTML = filtered.map(productCard).join('');
    scrollToSection('products-section');
    observeCards();
});

// INTERSECTION OBSERVER FOR ANIMATIONS
function observeCards() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(el => {
        if (!el.classList.contains('visible')) observer.observe(el);
    });
}

// SCROLL TO TOP VISIBILITY
window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
    // Hide WA tooltip after scroll
    if (window.scrollY > 200) document.getElementById('waTooltip').style.display = 'none';
});

// WA TOOLTIP AUTO HIDE
setTimeout(() => {
    const t = document.getElementById('waTooltip');
    if (t) t.style.opacity = '0';
}, 4000);

// INIT
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    renderBestsellers();
    renderRecommended();
    observeCards();
    // Observe static fade-in elements
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.15 });
    document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
});