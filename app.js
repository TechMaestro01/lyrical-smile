/* APP.JS - Main Logic (Receipt System) */

// --- STATE MANAGEMENT ---
let allProducts = [];
let cart = JSON.parse(localStorage.getItem('ls_cart')) || [];

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartUI();
    const gridElement = document.getElementById('product-grid');
    const detailElement = document.getElementById('product-detail');
    if (gridElement && !detailElement) { fetchProducts(); setupFilters(); }
    if (detailElement) { loadProductDetails(); }
});

// --- FETCH DATA ---
async function fetchProducts() {
    try {
        const response = await fetch('products.json');
        if (!response.ok) throw new Error("Failed to load products");
        allProducts = await response.json();
        renderProducts(allProducts);
        populateCategories(allProducts);
    } catch (error) {
        console.error("Error:", error);
        document.getElementById('product-grid').innerHTML = '<p style="text-align:center;">⚠️ Please run this using Live Server.</p>';
    }
}

// --- RENDER PRODUCTS ---
function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        const isSale = product.originalPrice > product.price;
        const saleBadge = isSale ? '<span class="badge-sale">SALE</span>' : '';
        const priceDisplay = isSale ? `€${product.price.toFixed(2)} <span class="original-price">€${product.originalPrice.toFixed(2)}</span>` : `€${product.price.toFixed(2)}`;
        card.innerHTML = `
            ${saleBadge}
            <img src="${product.image}" alt="${product.name}">
            <div class="card-body">
                <h3 class="card-title">${product.name}</h3>
                <p class="card-price">${priceDisplay}</p>
                <div class="card-actions">
                    <button class="btn btn-primary" onclick="addToCart('${product.id}')">🛒 Add to Cart</button>
                    <a href="product.html?id=${product.id}" class="btn btn-secondary">View Details</a>
                </div>
            </div>`;
        grid.appendChild(card);
    });
}

// --- PRODUCT DETAILS ---
function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const container = document.getElementById('product-detail');
    fetch('products.json').then(res => res.json()).then(products => {
        const product = products.find(p => p.id === productId);
        if (product) {
            const isSale = product.originalPrice > product.price;
            const priceDisplay = isSale ? `€${product.price.toFixed(2)} <span class="original-price" style="font-size:1.2rem;">€${product.originalPrice.toFixed(2)}</span>` : `€${product.price.toFixed(2)}`;
            container.innerHTML = `
                <div class="detail-image">${isSale ? '<span class="badge-sale">SALE</span>' : ''}<img src="${product.image}" alt="${product.name}"></div>
                <div class="detail-info">
                    <h1>${product.name}</h1>
                    <h4 style="color:#666;">Category: ${product.category}</h4>
                    <p style="margin: 1rem 0;">${product.description}</p>
                    <h2 style="color:var(--primary-color);">${priceDisplay}</h2>
                    <p style="color:#666; font-size:0.9rem;">Stock: ${product.stock} units available</p>
                    <button class="btn btn-primary" onclick="addToCart('${product.id}')" style="margin-top:1rem; padding:1rem;">🛒 Add to Cart</button>
                </div>`;
            loadRelatedProducts(products, product);
        } else { container.innerHTML = '<h2>Product not found!</h2>'; }
    });
}

// --- CART LOGIC ---
function addToCart(productId) {
    let product = allProducts.find(p => p.id === productId);
    if (!product) { fetch('products.json').then(r => r.json()).then(data => { product = data.find(p => p.id === productId); processAdd(product); }); }
    else { processAdd(product); }
}
function processAdd(product) {
    const existing = cart.find(item => item.id === product.id);
    let currentQty = existing ? existing.qty : 0;
    if (currentQty + 1 > product.stock) { showToast(`Sorry, only ${product.stock} items left!`, "error"); return; }
    if (existing) { existing.qty++; } else { cart.push({ id: product.id, name: product.name, price: product.price, qty: 1, stock: product.stock }); }
    saveCart(); updateCartUI(); toggleCart(); showToast(`${product.name} added!`);
}
function changeQty(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        if (change > 0 && item.qty + 1 > item.stock) { showToast(`Only ${item.stock} items available!`, "error"); return; }
        item.qty += change; if (item.qty < 1) item.qty = 1;
        saveCart(); updateCartUI();
    }
}
function removeFromCart(productId) { cart = cart.filter(item => item.id !== productId); saveCart(); updateCartUI(); }
function saveCart() { localStorage.setItem('ls_cart', JSON.stringify(cart)); }
function updateCartUI() {
    document.getElementById('cart-count').textContent = cart.reduce((a, b) => a + b.qty, 0);
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    if (container) {
        container.innerHTML = ''; let total = 0;
        if (cart.length === 0) container.innerHTML = "<p style='text-align:center; color:#888;'>Your cart is empty.</p>";
        cart.forEach(item => {
            total += item.price * item.qty;
            container.innerHTML += `
                <div class="cart-item">
                    <div style="flex-grow:1;"><strong>${item.name}</strong><br><small>€${item.price.toFixed(2)} each</small></div>
                    <div class="qty-controls"><button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button><span>${item.qty}</span><button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button></div>
                    <button onclick="removeFromCart('${item.id}')" class="remove-btn">&times;</button>
                </div>`;
        });
        if (totalEl) totalEl.textContent = total.toFixed(2);
    }
}
function toggleCart() { document.getElementById('cart-overlay').classList.toggle('open'); }

// --- CHECKOUT SYSTEM ---
function openCheckoutModal() {
    if (cart.length === 0) { showToast("Cart is empty!", "error"); return; }
    toggleCart();
    document.getElementById('checkout-modal').style.display = 'flex';
    document.getElementById('step-1').style.display = 'block';
    document.getElementById('step-2').style.display = 'none';

    const summaryList = document.getElementById('order-summary-list');
    const summaryTotal = document.getElementById('order-summary-total');
    summaryList.innerHTML = ''; let total = 0;
    cart.forEach(item => {
        let itemTotal = item.price * item.qty; total += itemTotal;
        summaryList.innerHTML += `<div class="summary-row"><span>${item.name} (x${item.qty})</span><span>€${itemTotal.toFixed(2)}</span></div>`;
    });
    summaryTotal.textContent = `€${total.toFixed(2)}`;
}

// --- RECEIPT GENERATOR ---
function generateReceipt() {
    const name = document.getElementById('c-name').value;
    const contact = document.getElementById('c-contact').value;
    const address = document.getElementById('c-address').value;

    if (!name || !contact || !address) { showToast("Please fill all details.", "error"); return; }

    const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const totalAmount = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    const date = new Date().toLocaleDateString();

    // Generate Receipt HTML
    let itemsHtml = '';
    cart.forEach(item => {
        itemsHtml += `<li>${item.name} (x${item.qty}) - €${(item.price * item.qty).toFixed(2)}</li>`;
    });

    const receiptHtml = `
        <div style="text-align:center; border:2px dashed #2f8f3f; padding:20px; background:#f9fdf9; border-radius:10px;">
            <div style="margin-bottom:20px; border-bottom:1px solid #ddd; padding-bottom:10px;">
                <h2 style="color:#2f8f3f;">LYRICAL SMILE UNIPESSOAL LDA</h2>
                <p style="font-size:0.9rem; color:#666;">R Torcato Jorge 10, Odivelas 2675 359</p>
                <p style="font-size:0.9rem; color:#666;">VAT: 519012194 | Tel: (+351) 217 807 130</p>
            </div>

            <h3 style="color:#333;">Order Placed Successfully!</h3>
            <p style="color:#555;">Thank you, <strong>${name}</strong></p>
            
            <div style="text-align:left; margin:15px 0;">
                <p><strong>Order ID:</strong> <span style="color:#e74c3c; font-size:1.2rem;">${orderId}</span></p>
                <p><strong>Date:</strong> ${date}</p>
                <p><strong>Total Amount:</strong> <span style="font-size:1.2rem; font-weight:bold;">€${totalAmount.toFixed(2)}</span></p>
            </div>

            <div style="text-align:left; background:#fff; padding:10px; border:1px solid #eee; border-radius:5px; margin-bottom:15px;">
                <strong>Items Ordered:</strong>
                <ul style="padding-left:20px; margin-top:5px; font-size:0.9rem;">${itemsHtml}</ul>
            </div>

            <div style="background:#eef8ef; padding:15px; border-radius:8px; text-align:left;">
                <h4 style="margin-bottom:10px; color:#1a5c25;">🏦 Bank Transfer Details</h4>
                <p style="font-size:0.9rem; margin-bottom:5px;">Please transfer <strong>€${totalAmount.toFixed(2)}</strong> to:</p>
                <ul style="font-size:0.9rem; list-style:none; padding:0;">
                    <li><strong>Bank:</strong> Millennium BCP</li>
                    <li><strong>Account:</strong> 0000045814178253</li>
                    <li><strong>IBAN:</strong> PT50 0033 0000 4581 4178 2530 5</li>
                    <li><strong>SWIFT:</strong> BCOMPTPL</li>
                </ul>
                <p style="margin-top:10px; font-size:0.85rem; color:#e74c3c;">
                    ⚠️ <strong>IMPORTANT:</strong> Use <strong>${orderId}</strong> as the Reference/Description in your bank transfer.
                </p>
            </div>

            <button class="btn btn-secondary" onclick="window.print()" style="margin-top:20px; width:100%;">🖨️ Print / Save Receipt</button>
            <button class="btn btn-primary" onclick="closeModal()" style="margin-top:10px; width:100%;">Close</button>
        </div>
    `;

    // Show Receipt
    document.getElementById('step-1').style.display = 'none';
    const step2 = document.getElementById('step-2');
    step2.innerHTML = receiptHtml;
    step2.style.display = 'block';

    // Clear Cart
    cart = [];
    saveCart();
    updateCartUI();
}

function closeModal() { document.getElementById('checkout-modal').style.display = 'none'; }
function showToast(msg, type = 'success') {
    const box = document.createElement('div'); box.className = `toast ${type}`;
    box.innerHTML = `<span>${type === 'success' ? '✅' : '⚠️'}</span><span>${msg}</span>`;
    document.getElementById('toast-container').appendChild(box);
    setTimeout(() => { box.remove(); }, 3000);
}
function setupFilters() {
    const input = document.getElementById('search-input'); const select = document.getElementById('category-select');
    const filter = () => {
        const term = input.value.toLowerCase(); const cat = select.value;
        const filtered = allProducts.filter(p => (p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)) && (cat === 'all' || p.category === cat));
        renderProducts(filtered);
    };
    input.addEventListener('input', filter); select.addEventListener('change', filter);
}
function populateCategories(prods) {
    const select = document.getElementById('category-select');
    [...new Set(prods.map(p => p.category))].forEach(c => { select.innerHTML += `<option value="${c}">${c}</option>`; });
}
function loadRelatedProducts(allProds, currentProd) {
    const relatedContainer = document.getElementById('related-products-grid'); if (!relatedContainer) return;
    const related = allProds.filter(p => p.category === currentProd.category && p.id !== currentProd.id).slice(0, 3);
    relatedContainer.innerHTML = '';
    related.forEach(p => {
        const card = document.createElement('div'); card.classList.add('product-card');
        const isSale = p.originalPrice > p.price;
        const saleBadge = isSale ? '<span class="badge-sale">SALE</span>' : '';
        const priceDisplay = isSale ? `€${p.price.toFixed(2)} <span class="original-price">€${p.originalPrice.toFixed(2)}</span>` : `€${p.price.toFixed(2)}`;
        card.innerHTML = `${saleBadge}<img src="${p.image}" alt="${p.name}"><div class="card-body"><h3 class="card-title" style="font-size:1rem">${p.name}</h3><p class="card-price">${priceDisplay}</p><div class="card-actions"><a href="product.html?id=${p.id}" class="btn btn-secondary" style="width:100%">View</a></div></div>`;
        relatedContainer.appendChild(card);
    });
}