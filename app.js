const PAYSTACK_PUBLIC_KEY = 'pk_live_8d64bcc0fa0225362e23b14e08d5b8bd4cff8ec8';

// STATIC BLUEPRINT DEFAULT CATALOG CONTEXT
const defaultProductsDataset = [
    { id: 1, name: "i30 Smart Watch", price: 200.00, category: "accessories", image: "images/i30watch.jpeg" },
    { id: 2, name: "Facemask", price: 5.00, category: "skincare", image: "images/facemask.jpeg" },
    { id: 3, name: "Summer Vibes", price: 100.00, category: "bags", image: "images/summervibestotebag.jpeg" },
    { id: 4, name: "4 in 1 Men's Boxers", price: 100.00, category: "fashion", image: "images/boxers.jpeg" },
    { id: 5, name: "Mini Fan", price: 50.00, category: "machine", image: "images/minifan.jpeg" },
    { id: 6, name: "Traveling Bag", price: 100.00, category: "bags", image: "images/travelingbag.jpeg" },
    { id: 7, name: "Ladies Nightware", price: 60.00, category: "fashion", image: "images/ladiesnightwear.jpeg" },
    { id: 8, name: "Kettle", price: 120.00, category: "machine", image: "images/kettle.jpeg" },
    { id: 9, name: "Heating Pad", price: 100.00, category: "machine", image: "images/heatingpad.jpeg" },
    { id: 10, name: "Key Holder", price: 20.00, category: "accessories", image: "images/keyholder.jpeg" },
    { id: 11, name: "Ladies Slippers", price: 40.00, category: "fashion", image: "images/slippers.jpeg" },
    { id: 12, name: "Hair Clip", price: 10.00, category: "fashion", image: "images/hairclip.jpeg" },
    { id: 13, name: "Clamp Fan", price: 100.00, category: "machine", image: "images/fan.jpeg" },
    { id: 14, name: "Sadoer Skincare Set", price: 150.00, category: "skincare", image: "images/skincare.jpeg" },
    { id: 15, name: "Deodorizer", price: 8.00, category: "health", image: "images/bathroom.jpeg" },
    { id: 16, name: "Autumn Sneakers", price: 200.00, category: "fashion", image: "images/s1.jpeg" },
    { id: 17, name: "Tote Bag", price: 60.00, category: "bags", image: "images/totebag.jpeg" },
    { id: 18, name: "Airpod 4th Gen", price: 150.00, category: "accessories", image: "images/airpod.jpeg" },
    { id: 19, name: "Nokia 106", price: 100.00, category: "accessories", image: "images/phone.jpeg" },
    { id: 20, name: "Miss Jean Perfume", price: 100.00, category: "fashion", image: "images/perfume.jpeg" },
    { id: 21, name: "IPhone Charger", price: 80.00, category: "accessories", image: "images/charger.jpeg" },
    { id: 22, name: "Club Croptop", price: 60.00, category: "fashion", image: "images/croptop1.jpeg" },
    { id: 23, name: "UV Umbrella", price: 50.00, category: "fashion", image: "images/uv.jpeg" },
    { id: 24, name: "Men's Sneakers", price: 200.00, category: "fashion", image: "images/s2.jpeg" },
    { id: 25, name: "Summer Croptop", price: 60.00, category: "fashion", image: "images/croptop2.jpeg" },
    { id: 26, name: "Hair Bonnet", price: 40.00, category: "fashion", image: "images/bonnet.jpeg" },
    { id: 27, name: "Sadoer Mouthwash", price: 3.00, category: "health", image: "images/mouthwash.jpeg" },
    { id: 28, name: "Nizoral", price: 200.00, category: "health", image: "images/nizoral.jpeg" },
    { id: 29, name: "Men's Sneakers", price: 200.00, category: "fashion", image: "images/sneakers.jpeg" },
    { id: 30, name: "ARHANORY 3Pcs", price: 120.00, category: "fashion", image: "flashsale/IMG_0782.PNG" },
    { id: 31, name: "TOUPHY Hoodie", price: 90.00, category: "fashion", image: "flashsale/IMG_0783.JPG" },
    { id: 32, name: "Digital Clock", price: 200.00, category: "accessories", image: "flashsale/IMG_0784.JPG" },
    { id: 33, name: "Heating Pad", price: 100.00, category: "machine", image: "flashsale/IMG_0785.JPG" },
    { id: 34, name: "Men's Sneakers", price: 250.00, category: "fashion", image: "flashsale/IMG_0786.JPG" },
    { id: 35, name: "Mother's Day Gift", price: 180.00, category: "fashion", image: "flashsale/IMG_0787.JPG" },
    { id: 36, name: "Power Bank 22.5", price: 450.00, category: "accessories", image: "flashsale/IMG_0788.JPG" },
    { id: 37, name: "Electric Cooking Pot", price: 450.00, category: "machine", image: "dealday/IMG_0789.JPG" },
    { id: 38, name: "1.5hp Hisense Air Conditioner", price: 4980.00, category: "machine", image: "images/ac.jpeg" },
    { id: 39, name: "Electric Spray", price: 649.00, category: "machine", image: "dealday/IMG_0790.PNG" },
    { id: 40, name: "Lattafa Eclaire Spray", price: 120.00, category: "fashion", image: "dealday/IMG_0792.JPG" },
    { id: 41, name: "Stainless Steel Set", price: 80.00, category: "machine", image: "dealday/IMG_0793.JPG" },
    { id: 42, name: "8 in 1 Blender", price: 500.00, category: "machine", image: "dealday/IMG_0794.JPG" },
    { id: 43, name: "55inch Android TV", price: 4600.00, category: "machine", image: "images/android-tv.jpeg" },
    { id: 44, name: "Classic Ladies Bag", price: 70.00, category: "bags", image: "dealday/3fffb334-ce2e-4ae0-acbc-019028b99d50.jpg" },
    { id: 45, name: "Electric Burner", price: 550.00, category: "machine", image: "dealday/IMG_0638.JPG" },
    { id: 46, name: "30pcs Hanging Pack", price: 60.00, category: "fashion", image: "dealday/cee8a5f8-f0d7-48dd-8cff-656e821906f0.jpg" },
    { id: 47, name: "6 Set Cooking Pot", price: 1150.00, category: "machine", image: "dealday/IMG_0952.JPG" },
    { id: 48, name: "Portable WiFi", price: 400.00, category: "accessories", image: "dealday/IMG_0625.JPG" },
    { id: 49, name: "Relaxing Sofa", price: 350.00, category: "fashion", image: "dealday/IMG_0626.JPG" },
    { id: 50, name: "Cooking Pot", price: 450.00, category: "machine", image: "dealday/IMG_0789.JPG" },
    { id: 51, name: "Thermos Cup", price: 60.00, category: "accessories", image: "premium/f1.jpg" },
    { id: 52, name: "Leather Bag", price: 90.00, category: "bags", image: "premium/f2.jpg" },
    { id: 53, name: "Square Soup Pot", price: 450.00, category: "machine", image: "premium/f3.jpg" },
    { id: 54, name: "Clothes Hanger", price: 15.00, category: "fashion", image: "premium/f4.jpg" },
    { id: 55, name: "Polo Roundneck", price: 80.00, category: "fashion", image: "premium/f5.jpg" },
    { id: 56, name: "Ladies Heels", price: 150.00, category: "fashion", image: "premium/f6.jpg" },
    { id: 57, name: "1TB External Drive", price: 500.00, category: "accessories", image: "premium/f7.webp" },
];

function mergeCatalogWithDefaults(catalog) {
    const merged = Array.isArray(catalog) ? [...catalog] : [];
    const registry = new Map();

    merged.forEach((item) => {
        if (!item || !item.name) return;
        registry.set(String(item.id || item.name).toLowerCase(), item);
    });

    defaultProductsDataset.forEach((item) => {
        const key = String(item.id || item.name).toLowerCase();
        if (!registry.has(key)) {
            merged.push({ ...item });
            registry.set(key, item);
        }
    });

    return merged;
}

// Mutatable Working Global Store Array Pointer
let products = [];

const colorPaletteTokensMap = {
    "Black": "#000000", "White": "#ffffff", "Red": "#dc2626",
    "Blue": "#2563eb", "Green": "#16a34a", "Yellow": "#ca8a04",
    "Pink": "#db2777", "Purple": "#9333ea", "Gray": "#4b5563",
    "Gold": "#d4af37", "Brown": "#8b5a2b"
};

// APPLICATION STATE CONTEXT & PAGINATION TRACKERS
let cart = [];
let favorites = [];
let currentUser = null; 

let currentPage = 1;
const itemsPerPage = 40;
let activeFilteredProducts = [];

// Object state map tracker to retain chosen customer quantities per item on the catalog interface
let selectedQuantities = {};

// SYSTEM ORDERS HUB REGISTRY MAPS
let orderState = { all: [], pay: [], receive: [] };
let currentOrderTab = 'all'; 
let countdownTimerInterval = null;

let bulkSelectedOrderIds = [];
let currentCheckoutMode = 'cart'; 
let targetCheckoutTotal = 0;
let itemsPendingPaymentSuccess = [];

// GLOBAL STATE TRACKER FOR CATEGORIES
let currentCategoryFilter = 'all';
let currentSearchQuery = '';
let currentTargetProductProfile = null;
const favoriteProductRegistry = {};

function shuffleArrayForDisplay(items) {
    const array = [...items];
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function ensureSharedFooter() {
    if (document.querySelector('.site-footer')) return;

    const shell = document.body;
    if (!shell) return;

    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = `
        <div class="footer-container">
            <div class="footer-section">
                <h3>Winest Collection</h3>
                <p>Your premier fashion and lifestyle brand.</p>
                <div class="social-icons"></div>
            </div>

            <div class="footer-section">
                <h4>SHOP</h4>
                <ul>
                    <li><a href="more-items.html">All Products</a></li>
                    <li><a href="more-items.html?category=fashion">Fashion</a></li>
                    <li><a href="more-items.html?category=accessories">Accessories</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h4>HELP</h4>
                <ul>
                    <li><a href="orders.html">Track Order</a></li>
                    <li><a href="orders.html">My Orders</a></li>
                    <li><a href="index.html#login">Login</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h4>GET IN TOUCH</h4>
                <p><i class="fas fa-map-marker-alt footer-icon-location"></i> Kasoa & Cape Coast</p>
                <p>
                    <i class="fab fa-whatsapp footer-icon-whatsapp"></i>
                    <a href="https://wa.me/233505592866" target="_blank" rel="noopener noreferrer" style="color: #0e0800; text-decoration: none; font-weight: 400;">
                        0505592866
                    </a>
                </p>
                <p><i class="fas fa-phone footer-icon-phone"></i> 0547060730 / 0244460010</p>
                <p><i class="fas fa-envelope footer-icon-email"></i> winestcollection@gmail.com</p>
            </div>
        </div>
    `;

    shell.appendChild(footer);
}

function ensureSharedTopNav() {
    if (document.querySelector('.glass-navbar')) return;

    const shell = document.body;
    if (!shell) return;

    const nav = document.createElement('header');
    nav.className = 'glass-navbar';
    nav.innerHTML = `
        <div class="logo-container">
            <button id="menu-btn" class="menu-btn" aria-label="Open Menu">
                <span aria-hidden="true">&#9776;</span>
                <span id="menu-notification-badge" class="notification-badge hidden">0</span>
            </button>
            <img src="images/winest.png" alt="Winest Collection Logo" class="nav-logo">
            <span class="brand-name">Winest Collection</span>
        </div>

        <div class="top-search-wrapper">
            <div class="top-search-box">
                <i class="fas fa-search top-search-icon"></i>
                <input id="top-nav-search" type="text" placeholder="${t('searchPlace', 'Search for items...')}" oninput="handleTextSearch(); updateLiveSearchSummary();" onkeydown="if (event.key === 'Enter') { event.preventDefault(); triggerTopNavigationSearch(); }">
            </div>
        </div>

        <nav class="nav-actions">
            <div class="group-actions">
                <div class="order-icon-wrapper">
                    <button class="nav-btn" onclick="togglePanel('favorites-panel')" title="${t('tooltipFavorites', 'Favorites')}">
                        <i class="fas fa-star"></i> <span id="fav-count">0</span>
                    </button>
                    <span class="order-tooltip" data-i18n="tooltipFavorites">${t('tooltipFavorites', 'Favorites')}</span>
                </div>
                <div class="order-icon-wrapper">
                    <button class="nav-btn" onclick="togglePanel('cart-panel')" title="${t('tooltipCart', 'Cart')}">
                        <i class="fas fa-shopping-cart"></i> <span id="cart-count">0</span>
                    </button>
                    <span class="order-tooltip" data-i18n="tooltipCart">${t('tooltipCart', 'Cart')}</span>
                </div>
                <div class="order-icon-wrapper">
                    <button class="nav-btn box-order-btn" onclick="openOrdersPage()" title="${t('tooltipOrders', 'My Orders')}">
                        <i class="fas fa-box"></i>
                        <span id="nav-order-select-badge" class="nav-mini-select-badge hidden">0</span>
                    </button>
                    <span class="order-tooltip" data-i18n="tooltipOrders">${t('tooltipOrders', 'My Orders')}</span>
                </div>
            </div>

            <div class="profile-menu-container">
                <div class="order-icon-wrapper">
                    <button class="avatar-btn" onclick="toggleProfileMenu(event)" style="padding: 0; background: transparent; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer;">
                        <img id="nav-profile-avatar" src="images/default-profile.jpg" alt="Profile" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover; object-position: center; border: 1px solid rgba(255,255,255,0.3);" onerror="this.src='images/default-profile.jpg'">
                    </button>
                    <span class="order-tooltip" data-i18n="tooltipProfile">${t('tooltipProfile', 'Profile')}</span>
                </div>
                <div id="profile-dropdown" class="profile-dropdown-card hidden">
                    <div id="dropdown-main-view">
                        <div class="dropdown-item" onclick="showSubMenu('profile-submenu')"><i class="fas fa-user-cog"></i> <span data-i18n="menuMyProfile">${t('menuMyProfile', 'My Profile')}</span></div>
                        <div class="dropdown-item" onclick="showSubMenu('language-submenu')"><i class="fas fa-language"></i> <span data-i18n="menuLanguage">${t('menuLanguage', 'Language')}</span></div>
                        <div class="dropdown-item" onclick="showSubMenu('display-submenu')"><i class="fas fa-paint-brush"></i> <span data-i18n="menuDisplayMode">${t('menuDisplayMode', 'Display Mode')}</span></div>
                        <hr class="dropdown-divider">
                        <div class="dropdown-item logout-item" onclick="logout()"><i class="fas fa-sign-out-alt"></i> <span data-i18n="menuLogout">${t('menuLogout', 'Logout')}</span></div>
                    </div>

                    <div id="profile-submenu" class="dropdown-submenu-view hidden">
                        <div class="submenu-header" onclick="revertToMainDropdown()">
                            <i class="fas fa-arrow-left"></i> <span data-i18n="menuBackToSettings">${t('menuBackToSettings', 'Back to Settings')}</span>
                        </div>
                        <div class="submenu-content">
                            <div class="profile-pic-upload-section" style="text-align: center; margin-bottom: 15px; background: rgba(255,255,255,0.03); padding: 12px; border-radius: 8px;">
                                <img id="submenu-profile-preview" src="images/default-profile.jpg" alt="Preview" style="width: 65px; height: 65px; border-radius: 50%; object-fit: cover; object-position: center; margin-bottom: 8px; border: 2px solid rgba(255,255,255,0.2);" onerror="this.src='images/default-profile.jpg'">
                                <label for="profile-avatar-file-input" style="display: block; font-size: 0.75rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); padding: 5px 10px; border-radius: 4px; cursor: pointer; transition: background 0.2s; max-width: fit-content; margin: 0 auto;">
                                    <i class="fas fa-camera" style="margin-right: 4px;"></i> <span data-i18n="profileUploadPicture">${t('profileUploadPicture', 'Upload Picture')}</span>
                                </label>
                                <input type="file" id="profile-avatar-file-input" accept="image/*" style="display: none;" onchange="executeProfileImageSerialization(event)">
                            </div>

                            <div class="info-group">
                                <label data-i18n="profileAccountName">${t('profileAccountName', 'Account Holder Name')}</label>
                                <input type="text" id="profile-edit-name" readonly>
                            </div>
                            <div class="info-group">
                                <label data-i18n="profileCurrentPassword">${t('profileCurrentPassword', 'Current Password')}</label>
                                <input type="password" id="profile-edit-pass" placeholder="${t('profilePasswordMasked', 'Password masked')}" readonly>
                                <button type="button" class="toggle-pass-btn" onclick="togglePasswordVisibility('profile-edit-pass')" data-i18n="profileShowPassword">${t('profileShowPassword', 'Show')}</button>
                            </div>
                            <hr class="dropdown-divider">
                            <div class="info-group">
                                <label data-i18n="profileNewPassword">${t('profileNewPassword', 'New Secure Password')}</label>
                                <input type="password" id="profile-new-pass" placeholder="${t('profileEnterNewPassword', 'Enter new password')}">
                            </div>
                            <button class="btn-primary submenu-save-btn" onclick="updateAccountPassword()" data-i18n="menuUpdatePassword">${t('menuUpdatePassword', 'Update Password')}</button>
                        </div>
                    </div>

                    <div id="language-submenu" class="dropdown-submenu-view hidden">
                        <div class="submenu-header" onclick="revertToMainDropdown()">
                            <i class="fas fa-arrow-left"></i> <span data-i18n="menuBackToSettings">${t('menuBackToSettings', 'Back to Settings')}</span>
                        </div>
                        <div class="submenu-content">
                            <div class="dropdown-item" onclick="applyLanguageTranslation('en')">English (US)</div>
                            <div class="dropdown-item" onclick="applyLanguageTranslation('fr')">Français (French)</div>
                            <div class="dropdown-item" onclick="applyLanguageTranslation('es')">Español (Spanish)</div>
                            <div class="dropdown-item" onclick="applyLanguageTranslation('tw')">Twi (Ghana)</div>
                        </div>
                    </div>

                    <div id="display-submenu" class="dropdown-submenu-view hidden">
                        <div class="submenu-header" onclick="revertToMainDropdown()">
                            <i class="fas fa-arrow-left"></i> <span data-i18n="menuBackToSettings">${t('menuBackToSettings', 'Back to Settings')}</span>
                        </div>
                        <div class="submenu-content">
                            <div class="dropdown-item" onclick="switchDisplayTheme('light')">
                                <i class="fas fa-sun"></i> <span data-i18n="themeLight">${t('themeLight', 'Light Theme')}</span>
                            </div>
                            <div class="dropdown-item" onclick="switchDisplayTheme('dark')">
                                <i class="fas fa-moon"></i> <span data-i18n="themeDark">${t('themeDark', 'Dark Theme')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    `;

    shell.insertBefore(nav, shell.firstChild);
}

function ensureSharedSideNav() {
    if (document.getElementById('sidebar') && document.getElementById('overlay')) return;

    const sidebar = document.createElement('aside');
    sidebar.id = 'sidebar';
    sidebar.className = 'sidebar';
    sidebar.innerHTML = `
        <button id="close-btn" class="close-btn1" aria-label="Close Menu">&times;</button>
        <div class="sidebar-content">
            <div class="sidebar-account-summary">
                <img id="sidebar-profile-avatar" src="images/default-profile.jpg" alt="Profile" onerror="this.src='images/default-profile.jpg'">
                <div>
                    <span class="sidebar-profile-label">${t('sidebarSignedInAs', 'Signed in as')}</span>
                    <strong id="sidebar-profile-name">${t('guestUser', 'Guest User')}</strong>
                </div>
            </div>

            <h3>${t('sidebarNeedHelp', 'NEED HELP?')}</h3>
            <h3>${t('sidebarMyAccount', 'MY WINEST ACCOUNT')}</h3>
            <ul>
                <li><a href="orders.html"><i class="fa-solid fa-box"></i> ${t('ordersTitle', 'Orders')}</a></li>
                <li><a href="favorites.html"><i class="fa-solid fa-heart"></i> ${t('tooltipFavorites', 'Favorites')}</a></li>
                <li><a href="pending-reviews.html"><i class="fa-solid fa-comment-dots"></i> ${t('pendingReviews', 'Pending Reviews')}</a></li>
                <li><a href="vouchers.html"><i class="fa-solid fa-ticket"></i> ${t('vouchers', 'Vouchers')}</a></li>
                <li id="sidebar-notification-link" class="sidebar-notification-link">
                    <a href="notifications.html"><i class="fa-solid fa-bell"></i> ${t('notifications', 'Notifications')} <span id="sidebar-notification-badge" class="notification-badge hidden">0</span></a>
                </li>
                <li><a href="settings.html"><i class="fa-solid fa-gear"></i> ${t('settings', 'Settings')}</a></li>
            </ul>

            <h3>${t('sidebarCategories', 'OUR CATEGORIES')}</h3>
            <ul>
                <li><a href="more-items.html"><i class="fa-solid fa-shirt"></i> ${t('categoryFashion', 'Fashion')}</a></li>
                <li><a href="more-items.html"><i class="fa-solid fa-mobile-screen"></i> ${t('accessoriesLabel', 'Phones & Accessories')}</a></li>
                <li><a href="more-items.html"><i class="fa-solid fa-spray-can-sparkles"></i> ${t('healthBeautyLabel', 'Health & Beauty')}</a></li>
            </ul>
        </div>
    `;

    const overlay = document.createElement('div');
    overlay.id = 'overlay';
    overlay.className = 'overlay';

    document.body.appendChild(sidebar);
    document.body.appendChild(overlay);

    const menuBtn = document.getElementById('menu-btn');
    const closeBtn = document.getElementById('close-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
            overlay.classList.add('active');
        });
    }
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    if (overlay) {
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    syncSidebarProfileInfo();
}

function ensureSharedSidePanels() {
    if (document.getElementById('side-panel-backdrop') && document.getElementById('cart-panel') && document.getElementById('favorites-panel')) return;

    const backdrop = document.createElement('div');
    backdrop.id = 'side-panel-backdrop';
    backdrop.className = 'side-panel-backdrop hidden';
    backdrop.setAttribute('onclick', 'closeSidePanels()');

    const cartPanel = document.createElement('div');
    cartPanel.id = 'cart-panel';
    cartPanel.className = 'side-panel';
    cartPanel.innerHTML = `
        <div class="panel-header">
            <h3>My Shopping Cart</h3>
            <button class="close-btn" onclick="togglePanel('cart-panel')">&times;</button>
        </div>
        <div class="panel-content" id="cart-items-container"></div>
        <div class="panel-footer">
            <div class="total-row">
                <span>Total:</span>
                <span id="cart-total">GH₵ 0.00</span>
            </div>
            <button class="btn-primary checkout-btn" onclick="(function(){ const raw = JSON.parse(localStorage.getItem('winest_cart') || '[]'); const items = Array.isArray(raw) ? raw : []; const payload = { mode: 'cart', items: items.map(item => ({ id: item.id, name: item.name, price: Number(item.price) || 0, quantity: Number(item.quantity) || 1, category: item.category || 'general', image: item.image || 'images/winest.png', selectedSize: item.selectedSize || '', selectedColor: item.selectedColor || '' })) }; localStorage.setItem('winest_checkout_payload', JSON.stringify(payload)); window.location.href = 'checkout.html'; })()">Proceed to Checkout</button>
        </div>
    `;

    const favoritesPanel = document.createElement('div');
    favoritesPanel.id = 'favorites-panel';
    favoritesPanel.className = 'side-panel';
    favoritesPanel.innerHTML = `
        <div class="panel-header">
            <h3>Saved Favorites</h3>
            <button class="close-btn" onclick="togglePanel('favorites-panel')">&times;</button>
        </div>
        <div class="panel-content" id="fav-items-container"></div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(cartPanel);
    document.body.appendChild(favoritesPanel);
}

function ensureSharedOrdersView() {
    if (document.getElementById('my-orders-view-section')) return;

    const ordersView = document.createElement('main');
    ordersView.id = 'my-orders-view-section';
    ordersView.className = 'store-container hidden';
    ordersView.innerHTML = `
        <div class="orders-page-header">
            <button class="back-store-btn" onclick="closeOrdersPage()">
                <i class="fas fa-arrow-left"></i> Back to Store
            </button>
            <h2>My Orders Hub</h2>
        </div>

        <div class="orders-status-tabs-row">
            <button class="order-tab-link active" onclick="switchOrderStatusTab('all')">All</button>
            <button class="order-tab-link" onclick="switchOrderStatusTab('pay')">To Pay</button>
            <button class="order-tab-link" onclick="switchOrderStatusTab('receive')">To Receive</button>
        </div>

        <div class="orders-items-list-wrapper" id="orders-list-target-container"></div>

        <div id="bulk-pay-footer-panel" class="bulk-pay-sticky-footer hidden">
            <div class="bulk-info-segment">
                <span style="color:#aaa; font-size:0.9rem;">Selected Queue Total:</span>
                <strong id="bulk-selected-total-label" style="color:#fff; font-size:1.1rem; margin-left:8px;">GH₵ 0.00</strong>
            </div>
            <button class="pay-now-action-btn" onclick="triggerBulkMoMoPayment()">Pay Selected in Bulk</button>
        </div>
    `;

    const storeCatalog = document.getElementById('store-catalog-view');
    if (storeCatalog) {
        storeCatalog.insertAdjacentElement('afterend', ordersView);
    } else {
        document.body.appendChild(ordersView);
    }
}

// INITIALIZATION LAYER HOOK
window.addEventListener('DOMContentLoaded', async () => {
    const mainApp = document.getElementById('main-app');
    const authSection = document.getElementById('auth-section');
    if (window.location.pathname.toLowerCase().endsWith('auth.html')) {
        const authCard = document.getElementById('auth-shell-card');
        if (authCard) authCard.classList.remove('hidden');
        if (mainApp) mainApp.classList.add('hidden');
        if (authSection) authSection.classList.add('hidden');
    } else {
        if (isAuthenticated()) {
            if (mainApp) mainApp.classList.remove('hidden');
            if (authSection) authSection.classList.add('hidden');
        } else {
            if (mainApp) mainApp.classList.add('hidden');
            if (authSection) authSection.classList.remove('hidden');
        }
    }

    // Dynamic initialization syncing layout variables against administrative adjustments
    await initializeGlobalProductsEngine();
    products = shuffleArrayForDisplay(products);

    // Populate defaults of 1 unit for each known item card
    products.forEach(p => { selectedQuantities[p.id] = 1; });

    const savedCart = localStorage.getItem('winest_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

    const savedFavs = localStorage.getItem('winest_favs');
    if (savedFavs) {
        const parsedFavorites = JSON.parse(savedFavs);
        favorites = normalizeSavedFavoritesList(parsedFavorites);
        localStorage.setItem('winest_favs', JSON.stringify(favorites));
    }

    syncSidebarProfileInfo();

    const savedOrders = localStorage.getItem('winest_order_state');
    if (savedOrders) {
        orderState = JSON.parse(savedOrders);
    } else {
        initDefaultOrderMockData();
    }

    const cachedUser = localStorage.getItem('winest_current_user');
    if (localStorage.getItem('isLoggedIn') === 'true' && cachedUser) {
        currentUser = JSON.parse(cachedUser);
        
        const authSec = document.getElementById('auth-section');
        const mainApp = document.getElementById('main-app');
        if(authSec) authSec.classList.add('hidden');
        if(mainApp) mainApp.classList.remove('hidden');

        displayWelcomeHeader();
    }

    ensureSharedTopNav();
    ensureSharedFooter();
    ensureSharedSideNav();
    ensureSharedSidePanels();
    ensureSharedOrdersView();

    const hasStandaloneOrderView = !document.getElementById('store-catalog-view') && document.getElementById('orders-list-target-container');
    if (hasStandaloneOrderView) {
        currentOrderTab = localStorage.getItem('winest_active_order_tab') || 'all';
        renderOrdersViewList();
    }

    synchronizeUserAvatarImagesUI();
    syncSidebarProfileInfo();
    syncNotificationBadgeUI();
    updateCartUI();
    updateFavoritesUI();
    activeFilteredProducts = [...products];
    renderProducts();
    attachProductIdsToStaticCards();
    bindStaticProductCardsToProductPage();
    startCountdownClockEngine();
    restoreAppViewState();
});

function resolveProductIdFromCard(card) {
    if (card.dataset.productId) {
        const parsedId = Number(card.dataset.productId);
        if (Number.isFinite(parsedId) && parsedId > 0) return parsedId;
    }

    const imgNode = card.querySelector('img');
    const imgSrc = imgNode ? (imgNode.getAttribute('src') || imgNode.src || '') : '';
    const cardText = (card.querySelector('p, h4')?.textContent || '').trim();

    const matchedProduct = products.find((product) => {
        if (String(product.id) === String(card.dataset.productId)) return true;
        if (imgSrc && (product.image === imgSrc || (product.images && product.images.includes(imgSrc)))) return true;
        if (cardText && product.name) {
            const normalizedCardText = normalizeSearchText(cardText);
            const normalizedProductName = normalizeSearchText(product.name);
            return normalizedCardText === normalizedProductName || normalizedCardText.includes(normalizedProductName) || normalizedProductName.includes(normalizedCardText);
        }
        return false;
    });

    if (matchedProduct) {
        card.dataset.productId = String(matchedProduct.id);
        return matchedProduct.id;
    }

    return null;
}

function resolveProductIdFromCard(card) {
    if (card.dataset.productId) {
        const parsedId = Number(card.dataset.productId);
        if (Number.isFinite(parsedId) && parsedId > 0) return parsedId;
        if (String(card.dataset.productId).startsWith('static-')) return card.dataset.productId;
    }

    const imgNode = card.querySelector('img');
    const imgSrc = imgNode ? (imgNode.getAttribute('src') || imgNode.src || '') : '';
    const cardText = (card.querySelector('p, h4')?.textContent || '').trim();

    const matchedProduct = products.find((product) => {
        if (imgSrc && (product.image === imgSrc || (Array.isArray(product.images) && product.images.includes(imgSrc)))) return true;
        if (cardText && product.name) {
            const normalizedCardText = normalizeSearchText(cardText);
            const normalizedProductName = normalizeSearchText(product.name);
            return normalizedCardText === normalizedProductName || normalizedCardText.includes(normalizedProductName) || normalizedProductName.includes(normalizedCardText);
        }
        return false;
    });

    if (matchedProduct) {
        card.dataset.productId = String(matchedProduct.id);
        return matchedProduct.id;
    }

    const fallback = `static-${(cardText || imgSrc || 'item').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24) || 'item'}`;
    card.dataset.productId = fallback;
    return fallback;
}

function isProductFavorite(productId) {
    return favorites.some((favoriteItem) => {
        const favoriteIdentifier = typeof favoriteItem === 'object' && favoriteItem ? favoriteItem.id : favoriteItem;
        return String(favoriteIdentifier) === String(productId);
    });
}

function bindStaticProductCardsToProductPage() {
    const cards = document.querySelectorAll('.product-card');
    if (!cards.length) return;

    cards.forEach((card) => {
        if (!card.querySelector('.fav-toggle-btn')) {
            const productImgWrap = card.querySelector('.product-img') || card;
            const favBtn = document.createElement('button');
            favBtn.type = 'button';
            favBtn.className = 'fav-toggle-btn';
            favBtn.innerHTML = '<i class="fas fa-star"></i>';
            favBtn.setAttribute('aria-label', 'Add to favorites');
            favBtn.addEventListener('click', (event) => {
                event.preventDefault();
                event.stopPropagation();
                const resolvedId = resolveProductIdFromCard(card);
                const productName = (card.querySelector('p, h4')?.textContent || '').trim();
                const imageNode = card.querySelector('img');
                const productImage = imageNode ? (imageNode.getAttribute('src') || imageNode.src || 'images/winest.png') : 'images/winest.png';
                const productPriceText = (card.querySelector('h4')?.textContent || card.querySelector('p')?.textContent || '0').replace(/[^0-9.]/g, '');
                const matchedProduct = products.find((product) => String(product.id) === String(resolvedId)) || {
                    id: resolvedId,
                    name: productName || 'Featured Item',
                    price: Number(productPriceText) || 0,
                    image: productImage,
                    category: 'featured'
                };
                toggleFavorite(matchedProduct);
            });
            productImgWrap.insertBefore(favBtn, productImgWrap.firstChild);
        }

        const favButton = card.querySelector('.fav-toggle-btn');
        if (favButton) {
            favButton.id = `fav-btn-${resolveProductIdFromCard(card)}`;
            favButton.classList.toggle('orange-favorited', isProductFavorite(resolveProductIdFromCard(card)));
        }

        if (card.dataset.productPageBound === 'true') return;
        card.dataset.productPageBound = 'true';
        card.style.cursor = 'pointer';

        card.addEventListener('click', (event) => {
            if (event.target.closest('button')) return;
            if (event.target.closest('.fav-toggle-btn')) return;
            if (event.target.closest('.add-to-cart-btn')) return;
            if (event.target.closest('.order-redirect-btn')) return;

            const productNameNode = card.querySelector('p, h4');
            const headingNode = card.querySelector('h4');
            const imageNode = card.querySelector('img');
            const priceText = headingNode ? headingNode.textContent : (productNameNode ? productNameNode.textContent : '');
            const nameText = productNameNode && headingNode && productNameNode !== headingNode ? productNameNode.textContent : (headingNode ? headingNode.textContent : 'Product');
            const imageSrc = imageNode ? imageNode.src : 'images/winest.png';
            const resolvedProductId = resolveProductIdFromCard(card);
            const matchedProduct = typeof resolvedProductId !== 'undefined' && resolvedProductId !== null
                ? products.find((product) => String(product.id) === String(resolvedProductId))
                : null;
            const directPrice = matchedProduct ? Number(matchedProduct.price || 0) : Number(String(priceText).replace(/[^0-9.]/g, '')) || 0;
            const categoryGuess = window.location.pathname.includes('fashion') ? 'fashion' : (matchedProduct ? (matchedProduct.category || 'general') : 'general');

            const params = new URLSearchParams({
                id: String(matchedProduct ? matchedProduct.id : resolvedProductId || Date.now()),
                name: String(nameText || matchedProduct?.name || 'Product').trim(),
                category: categoryGuess,
                price: String(directPrice),
                image: imageSrc
            });

            window.location.href = 'product.html?' + params.toString();
        });
    });
}

function attachProductIdsToStaticCards() {
    document.querySelectorAll('.product-card').forEach((card) => {
        const resolvedId = resolveProductIdFromCard(card);
        if (resolvedId) {
            card.dataset.productId = String(resolvedId);
            const favButton = card.querySelector('.fav-toggle-btn');
            if (favButton) {
                favButton.id = `fav-btn-${resolvedId}`;
                if (isProductFavorite(resolvedId)) favButton.classList.add('orange-favorited');
            }
        }
    });
}

// Sync function connecting storefront to admin cache card
async function initializeGlobalProductsEngine() {
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Backend unavailable');
        const backendProducts = await response.json();
        if (Array.isArray(backendProducts) && backendProducts.length > 0) {
            products = shuffleArrayForDisplay(mergeCatalogWithDefaults(backendProducts));
            localStorage.setItem('winest_cached_products_snapshot', JSON.stringify(products));
            return;
        }
    } catch (error) {
        // Backend is unreachable or not ready, use local cache
    }

    const adminCacheSnapshot = localStorage.getItem('winest_cached_products_snapshot');
    if (adminCacheSnapshot) {
        try {
            products = shuffleArrayForDisplay(mergeCatalogWithDefaults(JSON.parse(adminCacheSnapshot)));
        } catch (error) {
            products = shuffleArrayForDisplay(mergeCatalogWithDefaults(defaultProductsDataset));
        }
    } else {
        products = shuffleArrayForDisplay(mergeCatalogWithDefaults(defaultProductsDataset));
    localStorage.setItem('winest_favs', JSON.stringify(favorites));
    localStorage.setItem('winest_order_state', JSON.stringify(orderState));
}

function generateTrackingNumber() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const prefix = letters[Math.floor(Math.random() * letters.length)] + letters[Math.floor(Math.random() * letters.length)];
    let digits = '';
    for (let i = 0; i < 11; i++) {
        digits += Math.floor(Math.random() * 10);
    }
    return `${prefix}${digits}`;
}

function initDefaultOrderMockData() {
    orderState = {
        all: [],
        pay: [],
        receive: []
    };
    saveToCache();
}

function getOrderDisplayPrice(item) {
    const quantity = Number(item.quantity) || 1;
    const explicitTotal = Number(item.amountPaid ?? item.total ?? item.finalPrice ?? 0);
    const unitPrice = Number(item.price ?? item.unitPrice ?? 0);
    if (explicitTotal > 0) return explicitTotal;
    if (unitPrice > 0) return unitPrice * quantity;
    return 0;
}

function isAuthenticated() {
    return localStorage.getItem('isLoggedIn') === 'true' && !!localStorage.getItem('winest_current_user');
}

function requireAuth(actionName = 'this action') {
    if (isAuthenticated()) return true;

    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const redirectTarget = `auth.html?return=${encodeURIComponent(currentPage || 'index.html')}`;

    if (currentPage !== 'auth.html') {
        window.location.href = redirectTarget;
    }

    return false;
}

function getCurrentUserEmail() {
    try {
        const rawUser = localStorage.getItem('winest_current_user');
        if (!rawUser) return '';
        const parsedUser = JSON.parse(rawUser);
        return parsedUser && parsedUser.email ? String(parsedUser.email).toLowerCase() : '';
    } catch (error) {
        return '';
    }
}

function getUserNotificationStore() {
    try {
        const raw = localStorage.getItem('winest_user_notifications');
        return raw ? JSON.parse(raw) : {};
    } catch (error) {
        return {};
    }
}

function getCurrentUserNotifications() {
    const userEmail = getCurrentUserEmail();
    if (!userEmail) return [];
    const store = getUserNotificationStore();
    return Array.isArray(store[userEmail]) ? store[userEmail] : [];
}

function getUnreadNotificationCount() {
    return getCurrentUserNotifications().filter((notification) => !notification.read).length;
}

function syncNotificationBadgeUI() {
    const menuBtn = document.getElementById('menu-btn');
    const sidebarNotificationLink = document.getElementById('sidebar-notification-link');
    const sidebarNotificationBadge = document.getElementById('sidebar-notification-badge');
    const menuBadge = document.getElementById('menu-notification-badge');

    const unreadCount = getUnreadNotificationCount();
    const shouldShow = unreadCount > 0;

    if (menuBtn && menuBadge) {
        menuBadge.textContent = String(unreadCount > 99 ? '99+' : unreadCount);
        menuBadge.classList.toggle('hidden', !shouldShow);
    }

    if (sidebarNotificationBadge) {
        sidebarNotificationBadge.textContent = String(unreadCount > 99 ? '99+' : unreadCount);
        sidebarNotificationBadge.classList.toggle('hidden', !shouldShow);
    }

    if (sidebarNotificationLink) {
        sidebarNotificationLink.classList.toggle('has-notification', shouldShow);
    }

    if (menuBtn) {
        menuBtn.classList.toggle('has-notification', shouldShow);
    }
}

function markCurrentUserNotificationsRead() {
    const userEmail = getCurrentUserEmail();
    if (!userEmail) return;

    const store = getUserNotificationStore();
    if (!Array.isArray(store[userEmail])) return;

    const updatedNotifications = store[userEmail].map((item) => ({ ...item, read: true }));
    store[userEmail] = updatedNotifications;
    localStorage.setItem('winest_user_notifications', JSON.stringify(store));
    syncNotificationBadgeUI();
}

function renderStoredUserNotifications() {
    const listContainer = document.getElementById('user-notification-list');
    if (!listContainer) return;

    const notifications = getCurrentUserNotifications();
    if (!notifications.length) {
        listContainer.innerHTML = '<div class="notice empty-notice"><strong>No notifications yet</strong><small>New product updates and discount offers will appear here.</small></div>';
        return;
    }

    listContainer.innerHTML = notifications.map((notification) => `
        <div class="notice ${notification.read ? '' : 'unread'}">
            <div class="notice-header">
                <strong>${(notification.title || 'Winest Update').replace(/[<>]/g, '')}</strong>
                <span class="notice-badge ${notification.type || 'update'}">${(notification.type || 'update').replace('-', ' ')}</span>
            </div>
            <small>${(notification.body || '').replace(/[<>]/g, '')}</small>
            ${notification.image ? `<img src="${notification.image}" alt="Notification image" style="width:100%; max-width:420px; margin-top:12px; border-radius:12px; border:1px solid rgba(255,255,255,0.12); object-fit:cover;">` : ''}
            <div class="notice-meta">${new Date(notification.createdAt || Date.now()).toLocaleString()}</div>
        </div>
    `).join('');
}

function sendBroadcastMessage(event) {
    if (event) event.preventDefault();

    const titleInput = document.getElementById('broadcast-message-title');
    const bodyInput = document.getElementById('broadcast-message-body');
    const typeInput = document.getElementById('broadcast-message-type');
    const imageInput = document.getElementById('broadcast-message-image');
    const previewImage = document.getElementById('broadcast-message-image-preview');

    if (!titleInput || !bodyInput || !typeInput) return;

    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();
    const type = typeInput.value || 'update';

    if (!title || !body) {
        alert('Please add a title and message before broadcasting.');
        return;
    }

    const readImageFile = () => new Promise((resolve) => {
        if (!imageInput || !imageInput.files || !imageInput.files[0]) {
            resolve('');
            return;
        }

        const file = imageInput.files[0];
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => resolve('');
        reader.readAsDataURL(file);
    });

    (async () => {
        const imageData = await readImageFile();

        const message = {
            id: `broadcast-${Date.now()}`,
            title,
            body,
            type,
            image: imageData || '',
            createdAt: new Date().toISOString(),
            read: false
        };

        const archive = JSON.parse(localStorage.getItem('winest_admin_broadcast_messages') || '[]');
        archive.unshift(message);
        localStorage.setItem('winest_admin_broadcast_messages', JSON.stringify(archive.slice(0, 50)));

        const registeredUsers = JSON.parse(localStorage.getItem('winest_users') || '[]');
        const userNotifications = getUserNotificationStore();

        registeredUsers.forEach((user) => {
            if (!user || !user.email) return;
            const key = String(user.email).toLowerCase();
            const currentMessages = Array.isArray(userNotifications[key]) ? userNotifications[key] : [];
            currentMessages.unshift({ ...message, read: false });
            userNotifications[key] = currentMessages.slice(0, 50);
        });

        localStorage.setItem('winest_user_notifications', JSON.stringify(userNotifications));

        titleInput.value = '';
        bodyInput.value = '';
        typeInput.value = 'product';
        if (imageInput) imageInput.value = '';
        if (previewImage) {
            previewImage.src = '';
            previewImage.style.display = 'none';
        }

        if (typeof renderAdminBroadcastMessages === 'function') {
            renderAdminBroadcastMessages();
        }

        syncNotificationBadgeUI();
        alert('Message sent to all registered users.');
    })();
}

function renderAdminBroadcastMessages() {
    const container = document.getElementById('broadcast-message-list');
    if (!container) return;

    const messages = JSON.parse(localStorage.getItem('winest_admin_broadcast_messages') || '[]');
    if (!messages.length) {
        container.innerHTML = '<div class="notice empty-notice"><strong>No messages sent yet</strong><small>Your new product announcements and discount offers will appear here.</small></div>';
        return;
    }

    container.innerHTML = messages.map((message) => `
        <div class="notice">
            <div class="notice-header">
                <strong>${(message.title || 'Winest Update').replace(/[<>]/g, '')}</strong>
                <span class="notice-badge ${message.type || 'update'}">${(message.type || 'update').replace('-', ' ')}</span>
            </div>
            <small>${(message.body || '').replace(/[<>]/g, '')}</small>
            ${message.image ? `<img src="${message.image}" alt="Broadcast image" style="width:100%; max-width:420px; margin-top:12px; border-radius:12px; border:1px solid rgba(255,255,255,0.12); object-fit:cover;">` : ''}
            <div class="notice-meta">${new Date(message.createdAt || Date.now()).toLocaleString()}</div>
        </div>
    `).join('');
}

function displayWelcomeHeader() {
    const welcomeEl = document.getElementById('user-welcome');
    if (welcomeEl && currentUser && currentUser.name) {
        const firstName = currentUser.name.split(' ')[0];
        welcomeEl.innerText = `Welcome, ${firstName}`;
    }
}

function switchAuth(type) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const tabLogin = document.getElementById('tab-login');
    const tabRegister = document.getElementById('tab-register');

    if (type === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        tabLogin.classList.add('active');
        tabRegister.classList.remove('active');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        tabLogin.classList.remove('active');
        tabRegister.classList.add('active');
    }
}

function handleAuth(event, type) {
    event.preventDefault();
    let registeredUsers = JSON.parse(localStorage.getItem('winest_users')) || [];

    if (type === 'register') {
        const nameInput = event.target.querySelector('input[placeholder="Full Name"]').value.trim();
        const emailInput = event.target.querySelector('input[type="email"]').value.toLowerCase().trim();
        const phoneInput = event.target.querySelector('input[type="tel"]').value.trim();
        const passwordInput = event.target.querySelector('input[type="password"]').value;
        const deactivatedAccounts = JSON.parse(localStorage.getItem('winest_deactivated_accounts') || '[]').map(account => String(account || '').toLowerCase());

        const userExists = registeredUsers.some(user => String(user.email || '').toLowerCase() === emailInput);
        const isDeactivatedAccount = deactivatedAccounts.includes(emailInput);

        if (userExists && !isDeactivatedAccount) {
            alert("This email address is already registered. Please login.");
            return;
        }

        if (userExists && isDeactivatedAccount) {
            alert("This account has been deactivated. You can register it again to log in.");
        }

        if (userExists && isDeactivatedAccount) {
            registeredUsers = registeredUsers.filter(user => String(user.email || '').toLowerCase() !== emailInput);
            localStorage.setItem('winest_users', JSON.stringify(registeredUsers));
            localStorage.setItem('winest_deactivated_accounts', JSON.stringify(deactivatedAccounts.filter(account => account !== emailInput)));
        }

        const newUser = { name: nameInput, email: emailInput, phone: phoneInput, password: passwordInput };
        registeredUsers.push(newUser);
        localStorage.setItem('winest_users', JSON.stringify(registeredUsers));
        
        alert("Registration successful! You can now log in with your credentials.");
        event.target.reset();
        switchAuth('login');
        return;
    }

    if (type === 'login') {
        const emailInput = event.target.querySelector('input[type="email"]').value.toLowerCase().trim();
        const passwordInput = event.target.querySelector('input[type="password"]').value;
        const foundUser = registeredUsers.find(user => user.email === emailInput && user.password === passwordInput);

        if (!foundUser) {
            alert("Access Denied! Incorrect details or email not registered.");
            return;
        }

        const deactivatedAccounts = JSON.parse(localStorage.getItem('winest_deactivated_accounts') || '[]');
        if (deactivatedAccounts.includes(emailInput.toLowerCase())) {
            alert("This account has been deactivated. Please contact support to reactivate it.");
            return;
        }

        localStorage.setItem('isLoggedIn', 'true');
        currentUser = { name: foundUser.name, email: foundUser.email };
        localStorage.setItem('winest_current_user', JSON.stringify(currentUser));
        ensureDeviceSessionRegistry();
        synchronizeUserAvatarImagesUI();
        syncSidebarProfileInfo();

        const authSec = document.getElementById('auth-section');
        const mainApp = document.getElementById('main-app');
        if (authSec) authSec.classList.add('hidden');
        if (mainApp) mainApp.classList.remove('hidden');

        displayWelcomeHeader();
        event.target.reset();

        const urlParams = new URLSearchParams(window.location.search);
        const redirectPage = urlParams.get('return') || 'index.html';
        const safeRedirect = redirectPage === 'auth.html' ? 'index.html' : redirectPage;
        if (window.location.pathname.toLowerCase().endsWith('auth.html')) {
            window.location.href = safeRedirect;
        }
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('winest_current_user');

    const mainApp = document.getElementById('main-app');
    const authSec = document.getElementById('auth-section');
    if (mainApp) mainApp.classList.add('hidden');
    if (authSec) authSec.classList.remove('hidden');

    window.location.href = 'auth.html';
    
    const welcomeEl = document.getElementById('user-welcome');
    if (welcomeEl) welcomeEl.innerText = "";

    currentUser = null;
    cart = [];
    favorites = [];
    closeOrdersPage();
    saveToCache();
    updateCartUI();
    updateFavoritesUI();
    renderProducts();
}

function modifyCardPurchaseQuantity(productId, changeValue, event) {
    if (event) event.stopPropagation();

    if (!selectedQuantities[productId]) {
        selectedQuantities[productId] = 1;
    }

    let targetValue = selectedQuantities[productId] + changeValue;
    if (targetValue < 1) targetValue = 1; 

    selectedQuantities[productId] = targetValue;

    const pInfo = products.find(p => p.id === productId);
    if (!pInfo) return;

    const accumulatedTotal = pInfo.price * targetValue;

    const qtyTxtNode = document.getElementById(`card-qty-num-${productId}`);
    const priceTxtNode = document.getElementById(`card-live-amt-${productId}`);

    if (qtyTxtNode) qtyTxtNode.innerText = targetValue;
    if (priceTxtNode) priceTxtNode.innerText = accumulatedTotal.toFixed(2);
}

function getVisibleCatalogProducts() {
    const hasTextSearch = currentSearchQuery.trim() !== '';
    const hasImageSearch = Boolean(document.getElementById('image-search')?.value);
    const isDiscoveryFiltered = activeFilteredProducts.length > 0 && activeFilteredProducts.length < products.length;
    const baseProducts = hasTextSearch || hasImageSearch || isDiscoveryFiltered ? activeFilteredProducts : products;

    return baseProducts.filter(item => {
        if (currentCategoryFilter === 'all') return true;
        if (currentCategoryFilter === 'health-beauty') {
            return item.category === 'skincare' || item.category === 'health';
        }
        return item.category === currentCategoryFilter;
    });
}

function renderProducts() {
    const container = document.getElementById('product-grid-container');
    const summaryEl = document.getElementById('search-result-summary');
    if (!container) return;

    const query = normalizeSearchText(currentSearchQuery || document.getElementById('top-nav-search')?.value || '');

    let filteredItems = getVisibleCatalogProducts();
    if (window.location.pathname.toLowerCase().endsWith('more-items.html')) {
        currentCategoryFilter = 'all';
        filteredItems = query
            ? rankProductsByTextRelevance([...products], query)
            : [...products];
    }

    if (summaryEl) {
        if (query) {
            summaryEl.textContent = `Showing results for "${document.getElementById('top-nav-search')?.value.trim() || currentSearchQuery.trim()}" — matching and related products are listed first.`;
            summaryEl.classList.remove('hidden');
        } else {
            summaryEl.textContent = '';
            summaryEl.classList.add('hidden');
        }
    }

    if (filteredItems.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: #fff; padding: 40px 0;">No matching items found.</div>`;
        updatePaginationUI(0);
        return;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedSlice = filteredItems.slice(startIndex, endIndex);

    container.innerHTML = paginatedSlice.map(product => {
        const isFav = favorites.includes(product.id) ? 'orange-favorited' : '';
        const discountEnabled = isDiscountActive();
        const discountedPrice = getDiscountedPrice(product.price);
        const productPriceHtml = discountEnabled
            ? `<p class="product-price" style="font-size: 0.9rem; font-weight: bold; margin-bottom: 12px; color: #a80f12;"><span style="text-decoration: line-through; opacity: 0.65; margin-right: 8px; color: #a80f12;">GH₵ ${product.price.toFixed(2)}</span><span style="color: #a80f12;">GH₵ ${discountedPrice.toFixed(2)}</span></p>`
            : `<p class="product-price" style="font-size: 0.9rem; font-weight: bold; margin-bottom: 12px; color: #a80f12;">GH₵ ${product.price.toFixed(2)}</p>`;
        
        // Check if this item is already inside the customer's cart snapshot
        const isInCart = cart.some(item => item.id === product.id);
        
        // Dynamic labels and icons change while keeping styling identical
        const cartButtonText = isInCart ? t('cartButtonAdded', 'Added') : t('cartButtonAdd', 'Add');
        const cartButtonIcon = isInCart ? 'fas fa-check' : 'fas fa-shopping-cart';
        const orderButtonText = t('orderButton', 'Details');

        // Dynamic image extraction layout block
        const resolvedImageSrc = product.image || (product.images && product.images.length > 0 ? product.images[0] : 'images/winest.png');

        return `
            <div class="glass-card product-card">
                <button class="fav-toggle-btn ${isFav}" id="fav-btn-${product.id}" onclick="toggleFavorite(${product.id})">
                    <i class="fas fa-star"></i>
                </button>
                <div class="product-img">
                    <img src="${resolvedImageSrc}" alt="${product.name}" class="display-photo" onclick="openImagePopout(${product.id}, event)" onerror="this.src='images/winest.png'">
                </div>
                <div class="product-details">
                    <h4 onclick="logItemToAllTab(${product.id})" style="cursor:pointer;">${product.name}</h4>
                    ${productPriceHtml}

                    <div class="product-card-actions-wrapper" style="display: flex; gap: 6px; margin-top: 10px; width: 100%;">
                        <button class="btn-primary add-to-cart-btn" onclick="handleCartToggleAction(${product.id}, event)" style="flex: 1; min-width: 0; padding: 8px 4px; font-size: 0.75rem; white-space: nowrap; display: flex; align-items: center; justify-content: center; gap: 4px; border-radius: 6px; margin: 0;">
                            <i class="${cartButtonIcon}" style="font-size: 0.7rem;"></i> ${cartButtonText}
                        </button>
                        
                        <button class="btn-primary order-redirect-btn" onclick="event.stopPropagation(); const params = new URLSearchParams({ id: '${product.id}', name: ${JSON.stringify(product.name)}, category: '${product.category || 'general'}', price: '${Number(product.price || 0).toFixed(2)}', image: '${resolvedImageSrc}' }); window.location.href='product.html?' + params.toString();" style="flex: 1; min-width: 0; padding: 8px 4px; font-size: 0.75rem; white-space: nowrap; display: flex; align-items: center; justify-content: center; gap: 4px; border-radius: 6px; margin: 0;">
                            <i class="fas fa-arrow-right" style="font-size: 0.7rem;"></i> ${orderButtonText}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    bindStaticProductCardsToProductPage();
    updatePaginationUI(filteredItems.length);
}

function handleCartToggleAction(productId, event) {
    if (event) event.stopPropagation();

    // Verify if item is already in the global cart registry array
    const cartIndex = cart.findIndex(item => item.id === productId);

    if (cartIndex > -1) {
        // If it exists, drop it to switch state back to standard 'Add to Cart'
        cart.splice(cartIndex, 1);
    } else {
        // If missing, look up baseline profile information and inject it
        const lookupProduct = products.find(p => p.id === productId);
        if (lookupProduct) {
            cart.push({ ...lookupProduct, quantity: 1 });
        }
    }

    // Synchronize updates downward into localStorage and panel nodes
    updateCartUI();
    saveToCache();
    
    // Refresh shop grid view arrays immediately to show text changes
    renderProducts();
}

function openImagePopout(productId, event) {
    const isProductPage = window.location.pathname.toLowerCase().endsWith('product.html');
    if (!isProductPage) return;

    if (event) event.stopPropagation();
    const lightbox = document.getElementById('global-lightbox');
    const targetImg = document.getElementById('lightbox-target-img');
    
    if (!lightbox || !targetImg) return;

    const rawValue = productId;
    const productIdNumeric = Number(rawValue);
    const matchedProduct = Number.isFinite(productIdNumeric)
        ? products.find(p => Number(p.id) === Number(productIdNumeric))
        : null;

    const targetImageSrc = matchedProduct
        ? (matchedProduct.image || (matchedProduct.images && matchedProduct.images.length > 0 ? matchedProduct.images[0] : 'images/winest.png'))
        : (typeof rawValue === 'string' && rawValue.trim() ? rawValue : 'images/winest.png');

    targetImg.src = targetImageSrc;
    lightbox.classList.add('active');
}

function closeImagePopout(event) {
    if (event) event.stopPropagation();
    const lightbox = document.getElementById('global-lightbox');
    if (lightbox) lightbox.classList.remove('active');
}

function updatePaginationUI(totalItems) {
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    if (currentPage > totalPages) currentPage = totalPages;

    const textIndicator = document.getElementById('pagination-text');
    if (textIndicator) {
        textIndicator.innerText = `Page ${currentPage} out of ${totalPages}`;
    }

    const prevBtn = document.getElementById('prev-page-btn');
    const nextBtn = document.getElementById('next-page-btn');

    if (prevBtn) prevBtn.disabled = (currentPage === 1);
    if (nextBtn) nextBtn.disabled = (currentPage === totalPages);
}

function changePage(direction) {
    let filteredItems = activeFilteredProducts;

    if (window.location.pathname.toLowerCase().endsWith('more-items.html')) {
        filteredItems = [...products];
    } else {
        filteredItems = activeFilteredProducts.filter(item => {
            return currentCategoryFilter === 'all' || item.category === currentCategoryFilter;
        });
    }

    const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
    const targetPage = currentPage + direction;

    if (targetPage >= 1 && targetPage <= totalPages) {
        currentPage = targetPage;
        renderProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function normalizeSearchText(value) {
    return (value || '').toLowerCase().trim().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ');
}

function getProductSearchScore(product, query) {
    const normalizedQuery = normalizeSearchText(query);
    if (!normalizedQuery) return 0;

    const productName = normalizeSearchText(product.name);
    const categoryName = normalizeSearchText(product.category);
    const queryTerms = normalizedQuery.split(' ').filter(Boolean);

    let score = 0;

    if (productName.includes(normalizedQuery)) score += 120;
    if (categoryName.includes(normalizedQuery)) score += 80;

    queryTerms.forEach(term => {
        if (productName.includes(term)) score += 24;
        if (categoryName.includes(term)) score += 10;
    });

    const sharedTerms = queryTerms.filter(term => productName.includes(term)).length;
    score += sharedTerms * 8;

    if (productName.includes(queryTerms[0] || '') && queryTerms.length > 1) score += 10;

    if (categoryName === normalizedQuery || productName === normalizedQuery) score += 30;

    return score;
}

function rankProductsByTextRelevance(productsToRank, query) {
    return [...productsToRank]
        .map(product => ({ product, score: getProductSearchScore(product, query) }))
        .sort((left, right) => {
            if (right.score !== left.score) return right.score - left.score;
            return left.product.name.localeCompare(right.product.name);
        })
        .map(entry => entry.product);
}

function handleTextSearch() {
    const searchInput = document.getElementById('text-search') || document.getElementById('top-nav-search');
    const query = normalizeSearchText(searchInput?.value || '');

    if (document.getElementById('text-search')) {
        document.getElementById('text-search').value = searchInput?.value || '';
    }

    currentSearchQuery = query;
    currentPage = 1;

    if (query === '') {
        activeFilteredProducts = [...products];
        renderProducts();
        return;
    }

    activeFilteredProducts = rankProductsByTextRelevance(products, query);

    if (window.location.pathname.toLowerCase().endsWith('more-items.html')) {
        renderProducts();
        return;
    }

    renderProducts();
}

function updateLiveSearchSummary() {
    const searchValue = document.getElementById('top-nav-search')?.value?.trim() || '';
    const summaryEl = document.getElementById('search-result-summary');
    if (!summaryEl) return;

    if (!searchValue) {
        summaryEl.textContent = '';
        summaryEl.classList.add('hidden');
        return;
    }

    summaryEl.textContent = `Showing results for "${searchValue}" — matching and similar items are updating live.`;
    summaryEl.classList.remove('hidden');
}

function triggerTopNavigationSearch() {
    const searchInput = document.getElementById('top-nav-search');
    if (!searchInput) return;

    const query = normalizeSearchText(searchInput.value);
    currentSearchQuery = query;
    currentPage = 1;

    if (query === '') {
        activeFilteredProducts = [...products];
        renderProducts();
        return;
    }

    activeFilteredProducts = rankProductsByTextRelevance(products, query);
    renderProducts();

    const summaryEl = document.getElementById('search-result-summary');
    if (summaryEl) {
        summaryEl.textContent = `Showing results for "${searchInput.value.trim()}" — top matches and similar products are at the top.`;
        summaryEl.classList.remove('hidden');
    }

    const gridEl = document.getElementById('product-grid-container');
    if (gridEl) {
        gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function handleImageSearch(event) {
    const file = event.target.files[0];
    if (!file) return;

    document.getElementById('upload-label').querySelector('span').innerText = "Image Loaded";
    document.getElementById('clear-search').classList.remove('hidden');

    const feedbackEl = document.getElementById('search-feedback');
    feedbackEl.innerText = "Scanning file metrics...";
    feedbackEl.classList.remove('hidden');

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const uploadedFingerprint = getImageFingerprint(img);
            matchProductByVisualFingerprint(uploadedFingerprint);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function resetSearch() {
    if(document.getElementById('image-search')) document.getElementById('image-search').value = "";
    if(document.getElementById('text-search')) document.getElementById('text-search').value = "";
    if(document.getElementById('top-nav-search')) document.getElementById('top-nav-search').value = "";
    currentSearchQuery = '';
    const uploadLbl = document.getElementById('upload-label');
    if(uploadLbl) uploadLbl.querySelector('span').innerText = "Search by Photo";
    if(document.getElementById('clear-search')) document.getElementById('clear-search').classList.add('hidden');
    if(document.getElementById('search-feedback')) document.getElementById('search-feedback').classList.add('hidden');
    const summaryEl = document.getElementById('search-result-summary');
    if (summaryEl) {
        summaryEl.textContent = '';
        summaryEl.classList.add('hidden');
    }
    
    currentPage = 1;
    currentCategoryFilter = 'all';
    activeFilteredProducts = [...products];
    renderProducts();
}

function getImageFingerprint(imgObj) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 16;
    canvas.height = 16;
    ctx.drawImage(imgObj, 0, 0, 16, 16);
    
    const imgData = ctx.getImageData(0, 0, 16, 16).data;
    let rSum = 0, gSum = 0, bSum = 0;
    for (let i = 0; i < imgData.length; i += 4) {
        rSum += imgData[i];
        gSum += imgData[i+1];
        bSum += imgData[i+2];
    }
    const totalPixels = imgData.length / 4;
    return { r: rSum / totalPixels, g: gSum / totalPixels, b: bSum / totalPixels };
}

function matchProductByVisualFingerprint(targetFingerprint) {
    let scores = [];
    let processedCount = 0;

    products.forEach(product => {
        const tempImg = new Image();
        tempImg.crossOrigin = "Anonymous";
        tempImg.onload = function() {
            const currentFingerprint = getImageFingerprint(tempImg);
            const distance = Math.sqrt(
                Math.pow(targetFingerprint.r - currentFingerprint.r, 2) +
                Math.pow(targetFingerprint.g - currentFingerprint.g, 2) +
                Math.pow(targetFingerprint.b - currentFingerprint.b, 2)
            );
            scores.push({ product, distance });
            processedCount++;

            if (processedCount === products.length) {
                const closestCategory = scores[0]?.product.category || 'all';
                scores.sort((a, b) => {
                    const sameCategoryA = a.product.category === closestCategory ? 0 : 1;
                    const sameCategoryB = b.product.category === closestCategory ? 0 : 1;
                    if (sameCategoryA !== sameCategoryB) return sameCategoryA - sameCategoryB;
                    return a.distance - b.distance;
                });
                activeFilteredProducts = scores.map(item => item.product);
                renderProducts();
                if(document.getElementById('search-feedback')) {
                    document.getElementById('search-feedback').innerText = 'Showing closest visual matches first, with similar products next.';
                }
            }
        };
        tempImg.onerror = function() {
            processedCount++;
            if (processedCount === products.length) {
                const closestCategory = scores[0]?.product.category || 'all';
                scores.sort((a, b) => {
                    const sameCategoryA = a.product.category === closestCategory ? 0 : 1;
                    const sameCategoryB = b.product.category === closestCategory ? 0 : 1;
                    if (sameCategoryA !== sameCategoryB) return sameCategoryA - sameCategoryB;
                    return a.distance - b.distance;
                });
                activeFilteredProducts = scores.map(item => item.product);
                renderProducts();
            }
        };
        tempImg.src = product.image || (product.images && product.images.length > 0 ? product.images[0] : 'images/winest.png');
    });
}

function togglePanel(panelId) {
    if (!requireAuth(panelId === 'cart-panel' ? 'cart' : 'favorites')) return;

    const targetPanel = document.getElementById(panelId);
    const backdrop = document.getElementById('side-panel-backdrop');
    if (!targetPanel) return;
    
    const counterpartId = panelId === 'cart-panel' ? 'favorites-panel' : 'cart-panel';
    const counterpart = document.getElementById(counterpartId);
    if (counterpart) counterpart.classList.remove('open');

    const isOpen = targetPanel.classList.contains('open');
    if (isOpen) {
        targetPanel.classList.remove('open');
        if (backdrop) backdrop.classList.add('hidden');
    } else {
        targetPanel.classList.add('open');
        if (backdrop) backdrop.classList.remove('hidden');
    }
}

function closeSidePanels() {
    const cartPanel = document.getElementById('cart-panel');
    const favPanel = document.getElementById('favorites-panel');
    const backdrop = document.getElementById('side-panel-backdrop');
    if (cartPanel) cartPanel.classList.remove('open');
    if (favPanel) favPanel.classList.remove('open');
    if (backdrop) backdrop.classList.add('hidden');
}

function normalizeFavoriteValue(value) {
    if (value === null || value === undefined || value === '') return null;
    if (typeof value === 'object') {
        const objectId = value.id ?? value.productId;
        return objectId == null ? null : String(objectId);
    }

    return String(value);
}

function getFavoriteProductDetails(favoriteValue) {
    if (typeof favoriteValue === 'object' && favoriteValue) {
        return favoriteValue;
    }

    const normalizedId = normalizeFavoriteValue(favoriteValue);
    if (normalizedId === null) return null;

    const numericId = Number(normalizedId);
    if (!Number.isNaN(numericId)) {
        return products.find((product) => product.id === numericId) || favoriteProductRegistry[normalizedId] || null;
    }
    return favoriteProductRegistry[normalizedId] || null;
}

function normalizeSavedFavoritesList(list) {
    if (!Array.isArray(list)) return [];

    return list
        .map((favoriteValue) => {
            if (typeof favoriteValue === 'object' && favoriteValue) {
                const fallbackId = favoriteValue.id ?? favoriteValue.productId;
                const product = products.find((item) => String(item.id) === String(fallbackId));
                if (!fallbackId) return null;
                return product || {
                    id: String(fallbackId),
                    name: favoriteValue.name || 'Favorite Item',
                    image: favoriteValue.image || 'images/winest.png',
                    price: Number(favoriteValue.price) || 0,
                    category: favoriteValue.category || 'featured'
                };
            }

            const numericId = Number(favoriteValue);
            if (!Number.isNaN(numericId)) {
                const product = products.find((item) => item.id === numericId);
                return product || { id: numericId, name: 'Favorite Item', image: 'images/winest.png', price: 0, category: 'featured' };
            }

            return null;
        })
        .filter(Boolean);
}

function toggleFavorite(productId) {
    if (!requireAuth('favorites')) return;

    const productDetails = typeof productId === 'object' && productId ? productId : (
        products.find((product) => String(product.id) === String(productId)) ||
        favoriteProductRegistry[String(productId)] ||
        { id: String(productId), name: 'Favorite Item', image: 'images/winest.png', price: 0, category: 'featured' }
    );
    const targetId = String(productDetails.id ?? productId);
    const index = favorites.findIndex((favoriteItem) => {
        const currentId = typeof favoriteItem === 'object' && favoriteItem ? String(favoriteItem.id ?? favoriteItem.productId) : String(favoriteItem);
        return currentId === targetId;
    });
    const favButton = document.getElementById(`fav-btn-${targetId}`);

    if (index === -1) {
        favorites.push(productDetails);
        favoriteProductRegistry[targetId] = productDetails;
        if (favButton) favButton.classList.add('orange-favorited');
    } else {
        favorites.splice(index, 1);
        if (favButton) favButton.classList.remove('orange-favorited');
    }
    updateFavoritesUI();
    saveToCache();
}

function removeFavoriteById(productId) {
    const targetId = String(productId);
    favorites = favorites.filter((favoriteItem) => {
        const currentId = typeof favoriteItem === 'object' && favoriteItem ? String(favoriteItem.id ?? favoriteItem.productId) : String(favoriteItem);
        return currentId !== targetId;
    });

    delete favoriteProductRegistry[targetId];
    const favButton = document.getElementById(`fav-btn-${targetId}`);
    if (favButton) favButton.classList.remove('orange-favorited');

    updateFavoritesUI();
    saveToCache();
}

function renderFavoriteCards(targetSelector, isPageList = false) {
    const container = document.getElementById(targetSelector);
    if (!container) return;

    if (favorites.length === 0) {
        container.innerHTML = isPageList
            ? `<div class="empty-orders-view"><i class="fas fa-heart-broken"></i><p>No items saved yet.</p></div>`
            : `<p style="text-align:center; color:#aaa; margin-top:20px;">No items saved yet.</p>`;
        return;
    }

    if (isPageList) {
        container.innerHTML = favorites.map((favoriteValue) => {
            const item = getFavoriteProductDetails(favoriteValue);
            if (!item) return '';
            const itemImg = item.image || (item.images && item.images.length > 0 ? item.images[0] : 'images/winest.png');
            const favoriteId = String(item.id ?? favoriteValue);
            return `
                <div class="item">
                    <img src="${itemImg}" alt="${item.name}" onerror="this.src='images/winest.png'" />
                    <div class="item-content">
                        <strong>${item.name}</strong>
                        <div>GH₵ ${(Number(item.price) || 0).toFixed(2)}</div>
                        <span class="tag">${item.category || 'Saved'}</span>
                    </div>
                    <button class="favorite-delete-btn" onclick="removeFavoriteById('${favoriteId}')" aria-label="Delete favorite item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');
        return;
    }

    container.innerHTML = favorites.map((favoriteValue) => {
        const item = getFavoriteProductDetails(favoriteValue);
        if(!item) return '';
        const itemImg = item.image || (item.images && item.images.length > 0 ? item.images[0] : 'images/winest.png');
        const favoriteId = String(item.id ?? favoriteValue);
        return `
            <div class="panel-item">
                <div class="item-mini-img"><img src="${itemImg}" style="width:100%;height:100%;object-fit:cover;border-radius:4px;" onclick="openImagePopout(${item.id}, event)" onerror="this.src='images/winest.png'"></div>
                <div class="item-info">
                    <h5>${item.name}</h5>
                    <p>GH₵ ${(Number(item.price) || 0).toFixed(2)}</p>
                </div>
                <button class="btn-primary" style="padding: 6px 10px; width:auto; font-size:0.8rem;" onclick="moveFavToCart(${item.id})">${t('favoritesMoveToCart', 'Move to Cart')}</button>
                <button class="remove-item-btn" onclick="removeFavoriteById('${favoriteId}')"><i class="fas fa-trash"></i></button>
            </div>
        `;
    }).join('');
}

function updateFavoritesUI() {
    const countNode = document.getElementById('fav-count');
    if(countNode) countNode.innerText = favorites.length;

    renderFavoriteCards('fav-items-container');
    renderFavoriteCards('favorites-page-items', true);
}

function moveFavToCart(productId) {
    const resolvedProductId = Number(typeof productId === 'object' && productId ? productId.id : productId);
    if (!Number.isFinite(resolvedProductId)) return;
    addItemToCartContainer(resolvedProductId);
    toggleFavorite(resolvedProductId);
}

function addItemToCartContainer(productId, event) {
    if (!requireAuth('cart')) return;
    if (event) event.stopPropagation();

    const resolvedProductId = Number(typeof productId === 'object' && productId ? productId.id : productId);
    const matchedProduct = products.find(p => p.id === resolvedProductId);
    if (!matchedProduct) return;

    const quantityToPurchase = selectedQuantities[productId] || 1;
    const cartIndex = cart.findIndex(item => item.id === productId);

    if (cartIndex > -1) {
        cart[cartIndex].quantity += quantityToPurchase;
    } else {
        cart.push({
            ...matchedProduct,
            quantity: quantityToPurchase
        });
    }

    selectedQuantities[productId] = 1;

    updateCartUI();
    logItemToAllTab(productId, quantityToPurchase);
    saveToCache();
    renderProducts(); 
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    saveToCache();
    if (typeof syncProductPageCartButtonState === 'function') syncProductPageCartButtonState();
}

function calculateTotal() {
    return cart.reduce((sum, item) => sum + (getDiscountedPrice(item.price) * item.quantity), 0);
}

function isDiscountActive() {
    const state = getDiscountState();
    return state.active;
}

function getDiscountRate() {
    return isDiscountActive() ? 0.05 : 0;
}

function getDiscountedPrice(price) {
    const rate = getDiscountRate();
    return rate > 0 ? price * (1 - rate) : price;
}

function syncProductPageCartButtonState() {
    const addButton = document.getElementById('product-add-to-cart-btn');
    if (!addButton) return;

    const targetProductId = Number(new URLSearchParams(window.location.search).get('id'));
    const inCart = Number.isFinite(targetProductId) && cart.some(item => Number(item.id) === Number(targetProductId));

    addButton.textContent = inCart ? 'Added' : 'Add to Cart';
    addButton.disabled = false;
    addButton.style.opacity = '1';
}

function updateCartUI() {
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.innerText = cart.length;
    if (typeof syncProductPageCartButtonState === 'function') syncProductPageCartButtonState();
    
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; color:#aaa; margin-top:20px;">${t('emptyCartMessage', 'Your cart is empty.')}</p>`;
        const totalNode = document.getElementById('cart-total');
        if(totalNode) totalNode.innerText = `GH₵ 0.00`;
        return;
    }

    const discountEnabled = isDiscountActive();
    let total = calculateTotal();
    container.innerHTML = cart.map((item, index) => {
        const unitPrice = getDiscountedPrice(item.price);
        const itemImg = item.image || (item.images && item.images.length > 0 ? item.images[0] : 'images/winest.png');
        const priceHtml = discountEnabled
            ? `<p><span style="text-decoration: line-through; opacity: 0.65; margin-right: 8px;">GH₵ ${item.price.toFixed(2)}</span><span style="color: #dfb76c; font-weight: 700;">GH₵ ${unitPrice.toFixed(2)}</span></p>`
            : `<p>GH₵ ${(item.price * item.quantity).toFixed(2)}</p>`;
        return `
            <div class="panel-item">
                <div class="item-mini-img">
                    <img src="${itemImg}" alt="${item.name}" onclick="openImagePopout(${item.id}, event)" onerror="this.src='images/winest.png'">
                </div>
                <div class="item-info">
                    <h5>${item.name} (x${item.quantity})</h5>
                    ${priceHtml}
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
            </div>
        `;
    }).join('');

    const cartTotalNode = document.getElementById('cart-total');
    if(cartTotalNode) cartTotalNode.innerText = `GH₵ ${total.toFixed(2)}`;
}

function updateCheckoutSummaryDetails() {
    const summaryName = document.getElementById('summary-customer-name');
    const summaryRegion = document.getElementById('summary-delivery-region');

    if (summaryName) {
        summaryName.innerText = currentUser && currentUser.name ? currentUser.name : 'Guest Shopper';
    }
    if (summaryRegion) {
        const networkEl = document.getElementById('momo-network');
        summaryRegion.innerText = networkEl ? networkEl.value : 'Select your region';
    }
}

function redirectToCheckoutPage(checkoutPayloadOverride) {
    const resolvedPayload = checkoutPayloadOverride || {
        mode: 'cart',
        items: Array.isArray(cart) ? cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity || 1,
            category: item.category,
            image: item.image,
            selectedSize: item.selectedSize || '',
            selectedColor: item.selectedColor || ''
        })) : []
    };

    localStorage.setItem('winest_checkout_payload', JSON.stringify(resolvedPayload));
    window.location.href = 'checkout.html';
}

function openCheckoutModal() {
    redirectToCheckoutPage();
}

function triggerSingleOrderMoMoCheckout(orderId) {
    const item = orderState.pay.find(i => i.orderId === orderId);
    if (!item) return;
    
    currentCheckoutMode = 'single_pay';
    targetCheckoutTotal = item.price * (item.quantity || 1);
    itemsPendingPaymentSuccess = [item];
    
    document.getElementById('modal-total').innerText = `GH₵ ${targetCheckoutTotal.toFixed(2)}`;
    const networkEl = document.getElementById('momo-network');
    if (networkEl && !networkEl.value) networkEl.value = 'Greater Accra';
    updateCheckoutSummaryDetails();
    document.getElementById('momo-modal').classList.remove('hidden');
}

function triggerBulkMoMoPayment() {
    if (bulkSelectedOrderIds.length === 0) {
        alert("Please select at least one item using the circle buttons on the left!");
        return;
    }
    
    const itemsToPay = orderState.pay.filter(i => bulkSelectedOrderIds.includes(i.orderId));
    currentCheckoutMode = 'bulk_pay';
    targetCheckoutTotal = itemsToPay.reduce((sum, i) => sum + (i.price * (i.quantity || 1)), 0);
    itemsPendingPaymentSuccess = itemsToPay;
    
    document.getElementById('modal-total').innerText = `GH₵ ${targetCheckoutTotal.toFixed(2)}`;
    const networkEl = document.getElementById('momo-network');
    if (networkEl && !networkEl.value) networkEl.value = 'Greater Accra';
    updateCheckoutSummaryDetails();
    document.getElementById('momo-modal').classList.remove('hidden');
}

function closeCheckoutModal() {
    document.getElementById('momo-modal').classList.add('hidden');
}

function finalizeOrder(event) {
    event.preventDefault();
    if (typeof PaystackPop === 'undefined') {
        alert("Paystack interface not ready. Check internet connection.");
        return;
    }

    const customerEmail = (currentUser && currentUser.email) ? currentUser.email : "customer@winestcollection.com";

    if (targetCheckoutTotal <= 0) {
        alert("Checkout processing amount error.");
        return;
    }

    const phoneEl = document.getElementById('momo-number');
    const nameEl = document.getElementById('momo-name');
    const addressEl = document.getElementById('momo-address');
    const networkEl = document.getElementById('momo-network');
    const emailEl = document.getElementById('momo-email');
    const notesEl = document.getElementById('momo-notes');

    const customerPhone = phoneEl ? phoneEl.value.trim() : "";
    const customerName = nameEl ? nameEl.value.trim() : "Customer";
    const deliveryAddress = addressEl ? addressEl.value.trim() : "";
    const chosenRegion = networkEl ? networkEl.value : "Greater Accra";
    const customerEmailField = emailEl && emailEl.value.trim() ? emailEl.value.trim() : customerEmail;
    const deliveryNotes = notesEl ? notesEl.value.trim() : "";
    const merchantMobileWallet = "0534199945";

    const handler = PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY, 
        email: customerEmailField,
        amount: Math.round(targetCheckoutTotal * 100), 
        currency: 'GHS',
        metadata: {
            custom_fields: [
                { display_name: "Target Merchant Wallet", variable_name: "merchant_wallet", value: merchantMobileWallet },
                { display_name: "Payer Name", variable_name: "customer_name", value: customerName },
                { display_name: "Payer Mobile", variable_name: "customer_phone", value: customerPhone },
                { display_name: "Delivery Region", variable_name: "delivery_region", value: chosenRegion },
                { display_name: "Delivery Address", variable_name: "delivery_address", value: deliveryAddress }
            ]
        },
        channels: ['mobile_money', 'card'],
        callback: function(transaction) {
            alert(`Payment authorized successfully! Reference: ${transaction.reference}`);
            const purchaseTime = Date.now();
            
            itemsPendingPaymentSuccess.forEach(item => {
                const uniqueId = "REC-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
                orderState.receive.push({
                    ...item,
                    orderId: uniqueId,
                    amountPaid: item.price * (item.quantity || 1),
                    purchaseDate: purchaseTime,
                    status: 0,
                    trackingNumber: generateTrackingNumber(),
                    customerName,
                    customerPhone,
                    customerEmail: customerEmailField,
                    deliveryRegion: chosenRegion,
                    deliveryAddress,
                    deliveryNotes,
                    paymentNetwork: chosenRegion
                });

                if (currentCheckoutMode === 'single_pay' || currentCheckoutMode === 'bulk_pay') {
                    orderState.pay = orderState.pay.filter(i => i.orderId !== item.orderId);
                }
            });

            if (currentCheckoutMode === 'cart') {
                cart = [];
                updateCartUI();
            }
            
            bulkSelectedOrderIds = [];
            saveToCache();
            closeCheckoutModal();
            recalculateBulkTotalValue();
            
            const cartPanel = document.getElementById('cart-panel');
            if (cartPanel) cartPanel.classList.remove('open');

            const ordersSection = document.getElementById('my-orders-view-section');
            if (ordersSection && !ordersSection.classList.contains('hidden')) {
                renderOrdersViewList();
            }
        },
        onClose: function() {
            alert('Payment sequence aborted before checkout authorization step could be completed.');
        }
    });

    handler.openIframe();
}

function persistAppViewState() {
    const currentPage = (window.location.pathname.split('/').pop() || '').toLowerCase();
    const ordersSection = document.getElementById('my-orders-view-section');
    const isOrdersVisible = currentPage === 'orders.html' && ordersSection && !ordersSection.classList.contains('hidden');
    localStorage.setItem('winest_active_view', isOrdersVisible ? 'orders' : 'store');
    localStorage.setItem('winest_active_order_tab', currentOrderTab || 'all');
}

function restoreAppViewState() {
    const currentPage = (window.location.pathname.split('/').pop() || '').toLowerCase();
    const savedView = localStorage.getItem('winest_active_view');
    const savedOrderTab = localStorage.getItem('winest_active_order_tab') || 'all';

    if (currentPage !== 'orders.html') {
        localStorage.setItem('winest_active_view', 'store');
        closeOrdersPage();
        return;
    }

    if (savedView === 'orders') {
        currentOrderTab = savedOrderTab;
        openOrdersPage();
        switchOrderStatusTab(savedOrderTab);
        return;
    }

    closeOrdersPage();
}

function openOrdersPage() {
    if (!requireAuth('orders')) return;

    const currentPage = (window.location.pathname.split('/').pop() || '').toLowerCase();
    const hasStoreCatalog = !!document.getElementById('store-catalog-view');
    const hasOrdersSection = !!document.getElementById('my-orders-view-section');

    if (!hasStoreCatalog || !hasOrdersSection) {
        if (currentPage !== 'orders.html') {
            window.location.href = 'orders.html';
            return;
        }
    }

    const storeCatalog = document.getElementById('store-catalog-view');
    const ordersSection = document.getElementById('my-orders-view-section');

    if (storeCatalog) storeCatalog.classList.add('hidden');
    if (ordersSection) ordersSection.classList.remove('hidden');
    bulkSelectedOrderIds = [];
    persistAppViewState();
    renderOrdersViewList();
    syncOrderSelectionBadge();
}

function closeOrdersPage() {
    const ordersSection = document.getElementById('my-orders-view-section');
    const storeCatalog = document.getElementById('store-catalog-view');

    if (ordersSection) ordersSection.classList.add('hidden');
    if (storeCatalog) storeCatalog.classList.remove('hidden');
    persistAppViewState();
}

function switchOrderStatusTab(tabKey) {
    currentOrderTab = tabKey;
    localStorage.setItem('winest_active_order_tab', tabKey);
    
    const tabButtons = document.querySelectorAll('.order-tab-link');
    tabButtons.forEach(btn => {
        if(btn.getAttribute('onclick').includes(`'${tabKey}'`)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    renderOrdersViewList();
}

function syncOrderSelectionBadge() {
    const badge = document.getElementById('nav-order-select-badge');
    if (!badge) return;

    const safeCount = Math.max(0, bulkSelectedOrderIds.length);
    badge.textContent = String(safeCount);
    badge.classList.toggle('hidden', safeCount === 0);
}

function toggleBulkItemSelection(orderId) {
    const idx = bulkSelectedOrderIds.indexOf(orderId);
    if (idx === -1) {
        bulkSelectedOrderIds.push(orderId);
    } else {
        bulkSelectedOrderIds.splice(idx, 1);
    }
    
    const nodeBtn = document.getElementById(`select-circle-${orderId}`);
    if (nodeBtn) nodeBtn.classList.toggle('selected');
    
    recalculateBulkTotalValue();
}

function recalculateBulkTotalValue() {
    const itemsToPay = orderState.pay.filter(i => bulkSelectedOrderIds.includes(i.orderId));
    const total = itemsToPay.reduce((sum, i) => sum + getOrderDisplayPrice(i), 0);
    
    const label = document.getElementById('bulk-selected-total-label');
    if (label) {
        label.innerHTML = `<span style="color: #f5b942; font-weight: 700;">GH₵ ${total.toFixed(2)}</span>`;
    }

    syncOrderSelectionBadge();
}

function logItemToAllTab(productId, addedQty = 1) {
    const item = products.find(p => p.id === productId);
    if (!item) return;

    const isAlreadyInAll = orderState.all.some(o => o.id === productId);
    if (!isAlreadyInAll) {
        orderState.all.push({
            ...item,
            orderId: "ALL-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
            quantity: addedQty
        });
    }

    const isAlreadyInPay = orderState.pay.some(o => o.id === productId);
    if (!isAlreadyInPay) {
        orderState.pay.push({
            ...item,
            orderId: "PAY-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
            timestamp: Date.now(),
            quantity: addedQty
        });
    }

    saveToCache();
}

function renderOrdersViewList() {
    const container = document.getElementById('orders-list-target-container');
    const bulkFooter = document.getElementById('bulk-pay-footer-panel');
    if (!container) return;

    if (currentOrderTab === 'pay' && orderState.pay.length > 0) {
        if (bulkFooter) bulkFooter.classList.remove('hidden');
        recalculateBulkTotalValue();
    } else {
        if (bulkFooter) bulkFooter.classList.add('hidden');
    }

    const dataList = orderState[currentOrderTab];

    if (!dataList || dataList.length === 0) {
        container.innerHTML = `
            <div class="empty-orders-view">
                <i class="fas fa-folder-open"></i>
                <p>${t('emptyOrdersMessage', 'No transactions or history logs found under this status layer.')}</p>
            </div>`;
        return;
    }

    if (currentOrderTab === 'all') {
        container.innerHTML = dataList.map(item => {
            const resolvedImg = item.image || (item.images && item.images.length > 0 ? item.images[0] : 'images/winest.png');
            const displayPrice = getOrderDisplayPrice(item);
            return `
                <div class="order-list-item-card">
                    <img src="${resolvedImg}" alt="${item.name}" class="order-item-thumb" onclick="openImagePopout(${item.id}, event)" onerror="this.src='images/winest.png'">
                    <div class="order-item-meta">
                        <h4>${item.name}</h4>
                        <p class="order-item-price">GH₵ ${displayPrice.toFixed(2)}</p>
                        <button class="btn-primary add-to-cart-btn" style="width:auto; padding:6px 14px; font-size:0.85rem;" 
                            onclick="toggleCartFromOrdersHub(${item.id})"><i class="fas fa-shopping-cart"></i> ${t('cartButtonAdd', 'Add to Cart')}</button>
                    </div>
                    <button class="order-delete-trash-btn" onclick="deleteItemFromTabState('all', '${item.orderId}')" title="Delete completely">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
        }).join('');
    } 
    
    else if (currentOrderTab === 'pay') {
        container.innerHTML = dataList.map(item => {
            const isSelected = bulkSelectedOrderIds.includes(item.orderId) ? 'selected' : '';
            const itemQty = Number(item.quantity) || 1;
            const displayPrice = getOrderDisplayPrice(item);
            const resolvedImg = item.image || (item.images && item.images.length > 0 ? item.images[0] : 'images/winest.png');
            return `
                <div class="order-item-selection-wrapper">
                    <button id="select-circle-${item.orderId}" class="bulk-select-circle-btn ${isSelected}" onclick="toggleBulkItemSelection('${item.orderId}')"></button>
                    
                    <div class="order-list-item-card" id="pay-card-${item.orderId}" style="flex-grow: 1;">
                        <img src="${resolvedImg}" alt="${item.name}" class="order-item-thumb" onclick="openImagePopout(${item.id}, event)" onerror="this.src='images/winest.png'">
                        <div class="order-item-meta">
                            <h4>${item.name} (x${itemQty})</h4>
                            <p class="order-item-price">GH₵ ${displayPrice.toFixed(2)}</p>
                            <div style="display:flex; align-items:center; gap:10px; margin-top:5px;">
                                <button class="pay-now-action-btn" onclick="triggerSingleOrderMoMoCheckout('${item.orderId}')">${t('payNow', 'Pay Now')}</button>
                            </div>
                            <div class="countdown-timer-line" id="timer-${item.orderId}" style="margin-top:5px;">
                                <i class="fas fa-clock"></i> ${t('orderStatusExpiring', 'Expiring in:')} --:--:--
                            </div>
                        </div>
                        <button class="order-delete-trash-btn" onclick="deleteItemFromTabState('pay', '${item.orderId}')" title="Delete completely">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
        updatePayTabCountdownTicks();
    } 
    
    else if (currentOrderTab === 'receive') {
        container.innerHTML = dataList.map(item => {
            const fifteenDaysMs = 14 * 24 * 3600 * 1000;
            const timeDifference = Date.now() - item.purchaseDate;
            
            let statusLabel = "PENDING";
            let statusClass = "status-pending-red";
            
            if (timeDifference > fifteenDaysMs) {
                statusLabel = "PACKAGING RECEIVED";
                statusClass = "status-received-green";
            }

            const whatsAppMessage = encodeURIComponent(`Hello Supplier, I am contacting you regarding my verified purchase order for ${item.name} (x${item.quantity || 1}) amounting to GH₵ ${item.amountPaid.toFixed(2)}.`);
            const whatsAppUrl = `https://wa.me/233505592866?text=${whatsAppMessage}`;
            const resolvedImg = item.image || (item.images && item.images.length > 0 ? item.images[0] : 'images/winest.png');

            return `
                <div class="order-list-item-card">
                    <img src="${resolvedImg}" alt="${item.name}" class="order-item-thumb" onclick="openImagePopout(${item.id}, event)" onerror="this.src='images/winest.png'">
                    <div class="order-item-meta" style="flex-grow:1;">
                        <h4>${item.name} (x${item.quantity || 1})</h4>
                        <p class="order-item-price">GH₵ ${item.amountPaid.toFixed(2)}</p>
                        
                        <div class="receive-actions-row" style="margin-top:10px; display:flex; align-items:center; gap:15px; flex-wrap:wrap;">
                            <a href="${whatsAppUrl}" target="_blank" class="whatsapp-supplier-link-btn">
                                <i class="fab fa-whatsapp"></i> ${t('whatsappChatPrompt', 'Click to chat supplier to receive your package')}
                            </a>
                        </div>
                        ${renderUserTrackingUI(item)}
                    </div>
                    <button class="order-delete-trash-btn" onclick="deleteItemFromTabState('receive', '${item.orderId}')" title="Delete completely">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            `;
        }).join('');
    }
}

function toggleCartFromOrdersHub(productId) {
    const index = cart.findIndex(c => c.id === productId);
    if (index === -1) {
        const product = products.find(p => p.id === productId);
        if (product) cart.push({ ...product, quantity: 1 });
    } else {
        cart.splice(index, 1);
    }
    updateCartUI();
    renderOrdersViewList();
}

function getOrderStatusSteps(orderStatus = 0) {
    const normalizedStatus = Math.max(0, Math.min(Number(orderStatus || 0), 4));
    const steps = [
        { label: t('statusOrderPlaced', 'Order placed'), icon: 'fas fa-file-alt' },
        { label: t('statusPending', 'Pending'), icon: 'fas fa-hourglass-half' },
        { label: t('statusConfirmed', 'Confirmed'), icon: 'fas fa-check-double' },
        { label: t('statusShipped', 'Shipped'), icon: 'fas fa-truck' },
        { label: t('statusPickedUp', 'Picked up'), icon: 'fas fa-box-open' }
    ];

    return { steps, activeIndex: normalizedStatus };
}

function confirmOrderStatus(orderId, event) {
    if (event) event.stopPropagation();

    const matchingOrder = orderState.receive.find(item => item.orderId === orderId);
    if (!matchingOrder) return;

    matchingOrder.status = 2;
    saveToCache();
    renderOrdersViewList();
}

function renderUserTrackingUI(order) {
    const status = order.status || 0;
    const { steps, activeIndex } = getOrderStatusSteps(status);
    const currentStatusLabel = steps[Math.min(activeIndex, steps.length - 1)].label;

    if (!order.trackingNumber || String(order.trackingNumber).trim() === '') {
        order.trackingNumber = generateTrackingNumber();
        saveToCache();
    }

    const trackingNumber = order.trackingNumber;
    const isConfirmed = status >= 2;

    return `
        <div class="tracking-info">
            <p>${t('trackingLabel', 'Tracking #:')} <span class="tracking-number">${trackingNumber}</span></p>
            <p class="current-order-status-label" style="margin-top:6px; font-weight:600;">${t('currentOrderStatus', 'Current status')}: ${currentStatusLabel}</p>
            <div class="tracking-status-icons">
                ${steps.map((step, index) => `
                    <div class="status-step ${index <= activeIndex ? 'active' : ''}">
                        <i class="${step.icon}"></i>
                        <span>${step.label}</span>
                    </div>
                `).join('')}
            </div>
            <button class="pay-now-action-btn confirm-order-btn" style="margin-top:10px;" onclick="confirmOrderStatus('${order.orderId}', event)" ${isConfirmed ? 'disabled' : ''}>${isConfirmed ? t('statusConfirmed', 'Confirmed') : t('confirmOrder', 'Confirm order')}</button>
        </div>
    `;
}

function deleteItemFromTabState(tabKey, orderId) {
    orderState[tabKey] = orderState[tabKey].filter(item => item.orderId !== orderId);
    bulkSelectedOrderIds = bulkSelectedOrderIds.filter(id => id !== orderId);
    saveToCache();
    renderOrdersViewList();
}

function startCountdownClockEngine() {
    if (countdownTimerInterval) clearInterval(countdownTimerInterval);

    countdownTimerInterval = setInterval(() => {
        const ordersSection = document.getElementById('my-orders-view-section');
        if (ordersSection && !ordersSection.classList.contains('hidden') && currentOrderTab === 'pay') {
            updatePayTabCountdownTicks();
        } else {
            processSilentCountdownChecks();
        }
    }, 1000);
}

function updatePayTabCountdownTicks() {
    const fortyEightHoursMs = 48 * 3600 * 1000;
    let stateChanged = false;

    orderState.pay.forEach(item => {
        const timeElapsed = Date.now() - item.timestamp;
        const timeRemaining = fortyEightHoursMs - timeElapsed;

        const clockDisplayNode = document.getElementById(`timer-${item.orderId}`);

        if (timeRemaining <= 0) {
            orderState.pay = orderState.pay.filter(i => i.orderId !== item.orderId);
            bulkSelectedOrderIds = bulkSelectedOrderIds.filter(id => id !== item.orderId);
            stateChanged = true;
        } else if (clockDisplayNode) {
            const totalSeconds = Math.floor(timeRemaining / 1000);
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            const format = (num) => String(num).padStart(2, '0');
            clockDisplayNode.innerHTML = `<i class="fas fa-clock"></i> ${t('orderStatusExpiring', 'Expiring in:')} ${format(hours)}:${format(minutes)}:${format(seconds)}`;
        }
    });

    if (stateChanged) {
        saveToCache();
        renderOrdersViewList();
    }
}

function processSilentCountdownChecks() {
    const fortyEightHoursMs = 48 * 3600 * 1000;
    const initialLength = orderState.pay.length;
    
    orderState.pay = orderState.pay.filter(item => (Date.now() - item.timestamp) < fortyEightHoursMs);
    
    if (orderState.pay.length !== initialLength) {
        bulkSelectedOrderIds = bulkSelectedOrderIds.filter(id => orderState.pay.some(p => p.orderId === id));
        saveToCache();
    }
}

function toggleProfileMenu(event) {
    event.stopPropagation();
    const dropdown = document.getElementById('profile-dropdown');
    if (!dropdown) return;
    
    dropdown.classList.toggle('hidden');
    if (!dropdown.classList.contains('hidden')) {
        revertToMainDropdown();
        loadProfileFieldData();
    }
}

function loadProfileFieldData() {
    if (!currentUser) return;
    const nameField = document.getElementById('profile-edit-name');
    const passField = document.getElementById('profile-edit-pass');
    
    if (nameField) nameField.value = currentUser.name || "";
    
    const registeredUsers = JSON.parse(localStorage.getItem('winest_users')) || [];
    const activeAccount = registeredUsers.find(user => user.email === currentUser.email);
    if (activeAccount && passField) {
        passField.value = activeAccount.password || "";
    }
}

function togglePasswordVisibility(fieldId) {
    const input = document.getElementById(fieldId);
    if (!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
}

function updateAccountPassword() {
    const newPassInput = document.getElementById('profile-new-pass');
    if (!newPassInput || !newPassInput.value.trim()) {
        alert("Please enter a valid new password.");
        return;
    }

    let registeredUsers = JSON.parse(localStorage.getItem('winest_users')) || [];
    const index = registeredUsers.findIndex(user => user.email === currentUser.email);

    if (index !== -1) {
        registeredUsers[index].password = newPassInput.value.trim();
        localStorage.setItem('winest_users', JSON.stringify(registeredUsers));
        alert("Password securely modified in registry!");
        newPassInput.value = "";
        loadProfileFieldData();
        revertToMainDropdown();
    } else {
        alert("Error modifying password: user session reference not found.");
    }
}

function showSubMenu(menuId) {
    document.getElementById('dropdown-main-view').classList.add('hidden');
    document.querySelectorAll('.dropdown-submenu-view').forEach(menu => menu.classList.add('hidden'));
    document.getElementById(menuId).classList.remove('hidden');
}

function revertToMainDropdown() {
    document.querySelectorAll('.dropdown-submenu-view').forEach(menu => menu.classList.add('hidden'));
    document.getElementById('dropdown-main-view').classList.remove('hidden');
}

function switchDisplayTheme(mode) {
    if (mode === 'dark') {
        document.body.classList.add('dark-mode-active');
        localStorage.setItem('winest_display_theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode-active');
        localStorage.setItem('winest_display_theme', 'light');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

window.addEventListener('scroll', () => {
    const btn = document.getElementById('scroll-to-top-btn');
    if (!btn) return;

    if (window.scrollY > 300) {
        btn.classList.add('show');
    } else {
        btn.classList.remove('show');
    }
});

function applyLanguageTranslation(langCode) {
    const translation = languages[langCode];
    if (!translation) return;

    document.documentElement.lang = langCode;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translation[key]) el.innerText = translation[key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translation[key]) el.placeholder = translation[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.dataset.i18nTitle;
        if (translation[key]) el.title = translation[key];
    });

    const staticTextMap = {
        'Guest User': translation.guestUser || 'Guest User',
        'My Profile': translation.menuMyProfile || 'My Profile',
        'My Shopping Cart': translation.cartHeading || 'My Shopping Cart',
        'Saved Favorites': translation.favoritesHeading || 'Saved Favorites',
        'Back to Store': translation.backToStore || 'Back to Store',
        'My Orders Hub': translation.ordersHubTitle || 'My Orders Hub',
        'Selected Queue Total:': translation.selectedQueueTotal || 'Selected Queue Total:',
        'Pay Selected in Bulk': translation.paySelectedInBulk || 'Pay Selected in Bulk',
        'All': translation.orderTabAll || 'All',
        'To Pay': translation.orderTabPay || 'To Pay',
        'To Receive': translation.orderTabReceive || 'To Receive',
        'Login': translation.tabLogin || 'Login',
        'Register': translation.tabRegister || 'Register',
        'Sign In': translation.btnSignIn || 'Sign In',
        'Create Account': translation.btnCreateAccount || 'Create Account',
        'Profile': translation.tooltipProfile || 'Profile',
        'Favorites': translation.tooltipFavorites || 'Favorites',
        'Cart': translation.tooltipCart || 'Cart',
        'My Orders': translation.tooltipOrders || 'My Orders',
        'Settings': translation.settings || 'Settings',
        'Notifications': translation.notifications || 'Notifications',
        'Vouchers': translation.vouchers || 'Vouchers',
        'Pending Reviews': translation.pendingReviews || 'Pending Reviews',
        'Orders': translation.ordersTitle || 'Orders',
        'NEED HELP?': translation.sidebarNeedHelp || 'NEED HELP?',
        'MY WINEST ACCOUNT': translation.sidebarMyAccount || 'MY WINEST ACCOUNT',
        'OUR CATEGORIES': translation.sidebarCategories || 'OUR CATEGORIES',
        'Phones & Accessories': translation.categoryPhonesAccessories || 'Phones & Accessories',
        'Health & Beauty': translation.categoryHealthBeauty || 'Health & Beauty',
        'Fashion': translation.pageFashion || translation.categoryFashion || 'Fashion'
    };

    document.querySelectorAll('button, span, strong, h1, h2, h3, h4, label, small, p').forEach(node => {
        if (!node || !node.textContent) return;
        const rawText = node.textContent.trim();
        if (staticTextMap[rawText]) node.textContent = staticTextMap[rawText];
    });

    const textSearch = document.getElementById('text-search');
    if (textSearch && translation.searchPlace) textSearch.placeholder = translation.searchPlace;

    const topNavSearch = document.getElementById('top-nav-search');
    if (topNavSearch && translation.searchPlace) topNavSearch.placeholder = translation.searchPlace;

    const sidebarProfileLabel = document.querySelector('.sidebar-profile-label');
    if (sidebarProfileLabel) sidebarProfileLabel.textContent = translation.sidebarSignedInAs || 'Signed in as';

    const sidebarProfileName = document.getElementById('sidebar-profile-name');
    if (sidebarProfileName) sidebarProfileName.textContent = translation.guestUser || 'Guest User';

    const favCountLabel = document.querySelector('#fav-count')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (favCountLabel) favCountLabel.textContent = translation.tooltipFavorites || 'Favorites';

    const cartCountLabel = document.querySelector('#cart-count')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (cartCountLabel) cartCountLabel.textContent = translation.tooltipCart || 'Cart';

    const orderCountLabel = document.querySelector('.box-order-btn')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (orderCountLabel) orderCountLabel.textContent = translation.tooltipOrders || 'My Orders';

    const profileToolTip = document.querySelector('.avatar-btn')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (profileToolTip) profileToolTip.textContent = translation.tooltipProfile || 'Profile';

    const myCartTitle = document.querySelector('#cart-panel h3');
    if (myCartTitle) myCartTitle.textContent = translation.cartHeading || 'My Shopping Cart';

    const myFavTitle = document.querySelector('#favorites-panel h3');
    if (myFavTitle) myFavTitle.textContent = translation.favoritesHeading || 'Saved Favorites';

    localStorage.setItem('winest_language_preference', langCode);

    renderProducts();
    updateCartUI();
    updateFavoritesUI();

    const ordersSection = document.getElementById('my-orders-view-section');
    if (ordersSection && !ordersSection.classList.contains('hidden')) {
        renderOrdersViewList();
    }
}

const languages = {
    en: {
        authTitle: "Winest Collection",
        authSubtitle: "Where Quality Meets Affordability",
        tabLogin: "Login",
        tabRegister: "Register",
        loginEmailPlaceholder: "Email Address",
        loginPasswordPlaceholder: "Password",
        btnSignIn: "Sign In",
        registerNamePlaceholder: "Full Name",
        registerEmailPlaceholder: "Email Address",
        registerPhonePlaceholder: "Phone Number (e.g. 054...)",
        registerPasswordPlaceholder: "Password",
        btnCreateAccount: "Create Account",
        tooltipFavorites: "Favorites",
        tooltipCart: "Cart",
        tooltipOrders: "My Orders",
        tooltipProfile: "Profile",
        menuMyProfile: "My Profile",
        menuLanguage: "Language",
        menuDisplayMode: "Display Mode",
        menuLogout: "Logout",
        menuBackToSettings: "Back to Settings",
        menuUpdatePassword: "Update Password",
        profileUploadPicture: "Upload Picture",
        profileAccountName: "Account Holder Name",
        categoryPhonesAccessories: "Phones & Accessories",
        categoryHealthBeauty: "Health & Beauty",
        pageFashion: "Fashion",
        pageNotifications: "Notifications",
        pageVouchers: "Coupons & Vouchers",
        pageFavorites: "Saved Favorites",
        pageOrders: "Orders",
        pageSettings: "Settings",
        pagePendingReviews: "Pending Reviews",
        profileCurrentPassword: "Current Password",
        profilePasswordMasked: "Password masked",
        profileShowPassword: "Show",
        profileNewPassword: "New Secure Password",
        profileEnterNewPassword: "Enter new password",
        settingsOpen: "Open",
        settingsSet: "Set",
        settingsTheme: "Theme",
        settingsPageTitle: "Settings",
        settingsPageIntro: "Adjust your account details, display theme, and language preferences from one place.",
        settingsMyProfile: "My Profile",
        settingsMyProfileText: "Manage your name, profile picture, and password.",
        settingsLanguage: "Language",
        settingsLanguageText: "Switch between English, French, Spanish, and Twi.",
        settingsDisplayMode: "Display Mode",
        settingsDisplayText: "Choose between light and dark themes.",
        themeLight: "Light Theme",
        themeDark: "Dark Theme",
        sidebarSignedInAs: "Signed in as",
        guestUser: "Guest User",
        sidebarNeedHelp: "NEED HELP?",
        sidebarMyAccount: "MY WINEST ACCOUNT",
        sidebarCategories: "OUR CATEGORIES",
        ordersTitle: "Orders",
        pendingReviews: "Pending Reviews",
        vouchers: "Vouchers",
        notifications: "Notifications",
        settings: "Settings",
        accessoriesLabel: "Phones & Accessories",
        healthBeautyLabel: "Health & Beauty",
        categoryAll: "All Items",
        categoryFashion: "Fashion",
        categoryBags: "Bags",
        categoryAccessories: "Accessories",
        categoryMachines: "Machines",
        categorySkincare: "Skincare",
        categoryHealth: "Health",
        backToStore: "Back to Store",
        ordersHubTitle: "My Orders Hub",
        orderTabAll: "All",
        orderTabPay: "To Pay",
        orderTabReceive: "To Receive",
        selectedQueueTotal: "Selected Queue Total:",
        paySelectedInBulk: "Pay Selected in Bulk",
        selectSize: "Select Size:",
        quantityLabel: "Quantity:",
        selectColor: "Select Color:",
        customerFeedback: "Customer Feedback",
        typeCommentPlaceholder: "Type your comment...",
        postComment: "Post",
        moreItemsYouMayLike: "More items you may like",
        seeMore: "See more",
        productDetailsTitle: "Product Details",
        premiumService: "Premium Service",
        shoppingSiteTitle: "The Best Online Shopping Site in Ghana",
        faqsTitle: "FAQs",
        howToOrder: "How Can I Place an Order?",
        paymentMethods: "What Payment Methods Do You Accept?",
        deliveryTime: "How Long Does Delivery Take?",
        refundsTitle: "Do You Offer Refunds or Returns?",
        personalInfo: "Is My Personal Information Safe?",
        cartHeading: "My Shopping Cart",
        cartTotalLabel: "Total:",
        checkoutButton: "Checkout",
        favoritesHeading: "Saved Favorites",
        selectNetworkLabel: "Select Network",
        optionMtn: "MTN MoMo",
        optionTelecel: "Telecel Cash",
        optionAt: "AT Money",
        momoNumberLabel: "Mobile Money Number",
        momoNumberPlaceholder: "e.g. 0541234567",
        momoNameLabel: "Account Holder Name",
        momoNamePlaceholder: "Registered Wallet Name",
        searchByPhoto: "Search by Photo",
        searchPlace: "Search item by name...",
        cartButtonAdded: "Added",
        cartButtonAdd: "Add to Cart",
        orderButton: "Details",
        emptyCartMessage: "Your cart is empty.",
        emptyOrdersMessage: "No transactions or history logs found under this status layer.",
        payNow: "Pay Now",
        orderStatusExpiring: "Expiring in:",
        whatsappChatPrompt: "Click to chat supplier to receive your package",
        trackingLabel: "Tracking #: ",
        currentOrderStatus: "Current status",
        confirmOrder: "Confirm order",
        statusOrderPlaced: "Order placed",
        statusPending: "Pending",
        statusConfirmed: "Confirmed",
        statusShipped: "Shipped",
        statusPickedUp: "Picked up",
        favoritesMoveToCart: "Move to Cart"
    },
    fr: {
        authTitle: "Winest Collection",
        authSubtitle: "Où la qualité rencontre l'accessibilité",
        tabLogin: "Connexion",
        tabRegister: "Inscription",
        loginEmailPlaceholder: "Adresse e-mail",
        loginPasswordPlaceholder: "Mot de passe",
        btnSignIn: "Se connecter",
        registerNamePlaceholder: "Nom complet",
        registerEmailPlaceholder: "Adresse e-mail",
        registerPhonePlaceholder: "Numéro de téléphone (ex. 054...)",
        registerPasswordPlaceholder: "Mot de passe",
        btnCreateAccount: "Créer un compte",
        tooltipFavorites: "Favoris",
        tooltipCart: "Panier",
        tooltipOrders: "Mes commandes",
        tooltipProfile: "Profil",
        menuMyProfile: "Mon profil",
        menuLanguage: "Langue",
        menuDisplayMode: "Mode d'affichage",
        menuLogout: "Se déconnecter",
        menuBackToSettings: "Retour aux paramètres",
        menuUpdatePassword: "Mettre à jour le mot de passe",
        profileUploadPicture: "Télécharger une photo",
        profileAccountName: "Nom du titulaire du compte",
        categoryPhonesAccessories: "Téléphones & accessoires",
        categoryHealthBeauty: "Santé & beauté",
        pageFashion: "Mode",
        pageNotifications: "Notifications",
        pageVouchers: "Coupons & bons",
        pageFavorites: "Favoris enregistrés",
        pageOrders: "Commandes",
        pageSettings: "Paramètres",
        pagePendingReviews: "Avis en attente",
        profileCurrentPassword: "Mot de passe actuel",
        profilePasswordMasked: "Mot de passe masqué",
        profileShowPassword: "Afficher",
        profileNewPassword: "Nouveau mot de passe sécurisé",
        profileEnterNewPassword: "Entrez un nouveau mot de passe",
        settingsOpen: "Ouvrir",
        settingsSet: "Définir",
        settingsTheme: "Thème",
        settingsPageTitle: "Paramètres",
        settingsPageIntro: "Modifiez vos détails de compte, le thème et la langue depuis un seul endroit.",
        settingsMyProfile: "Mon profil",
        settingsMyProfileText: "Gérez votre nom, votre photo et votre mot de passe.",
        settingsLanguage: "Langue",
        settingsLanguageText: "Passez de l'anglais, au français, à l'espagnol et au twi.",
        settingsDisplayMode: "Mode d'affichage",
        settingsDisplayText: "Choisissez entre les thèmes clair et sombre.",
        themeLight: "Thème clair",
        themeDark: "Thème sombre",
        sidebarSignedInAs: "Connecté en tant que",
        guestUser: "Utilisateur invité",
        sidebarNeedHelp: "BESOIN D'AIDE ?",
        sidebarMyAccount: "MON COMPTE WINEST",
        sidebarCategories: "NOS CATÉGORIES",
        ordersTitle: "Commandes",
        pendingReviews: "Avis en attente",
        vouchers: "Bons",
        notifications: "Notifications",
        settings: "Paramètres",
        accessoriesLabel: "Téléphones & accessoires",
        healthBeautyLabel: "Santé & beauté",
        categoryAll: "Tous les articles",
        categoryFashion: "Mode",
        categoryBags: "Sacs",
        categoryAccessories: "Accessoires",
        categoryMachines: "Machines",
        categorySkincare: "Soins",
        categoryHealth: "Santé",
        backToStore: "Retour au magasin",
        ordersHubTitle: "Mon espace commandes",
        orderTabAll: "Tout",
        orderTabPay: "À payer",
        orderTabReceive: "À recevoir",
        selectedQueueTotal: "Total sélectionné :",
        paySelectedInBulk: "Payer sélection en masse",
        selectSize: "Choisir la taille :",
        quantityLabel: "Quantité :",
        selectColor: "Choisir la couleur :",
        customerFeedback: "Avis clients",
        typeCommentPlaceholder: "Tapez votre commentaire...",
        postComment: "Publier",
        moreItemsYouMayLike: "Plus d'articles que vous pourriez aimer",
        seeMore: "Voir plus",
        productDetailsTitle: "Détails du produit",
        premiumService: "Service premium",
        shoppingSiteTitle: "Le meilleur site de shopping en ligne au Ghana",
        faqsTitle: "FAQ",
        howToOrder: "Comment puis-je passer une commande ?",
        paymentMethods: "Quels moyens de paiement acceptez-vous ?",
        deliveryTime: "Combien de temps faut-il pour la livraison ?",
        refundsTitle: "Offrez-vous des remboursements ou des retours ?",
        personalInfo: "Mes informations personnelles sont-elles sûres ?",
        cartHeading: "Mon panier",
        cartTotalLabel: "Total :",
        checkoutButton: "Checkout",
        favoritesHeading: "Favoris enregistrés",
        selectNetworkLabel: "Sélectionner le réseau",
        optionMtn: "MTN MoMo",
        optionTelecel: "Telecel Cash",
        optionAt: "AT Money",
        momoNumberLabel: "Numéro Mobile Money",
        momoNumberPlaceholder: "ex. 0541234567",
        momoNameLabel: "Nom du titulaire du compte",
        momoNamePlaceholder: "Nom enregistré du portefeuille",
        searchByPhoto: "Recherche par photo",
        searchPlace: "Rechercher un article par nom...",
        cartButtonAdded: "Ajouté",
        cartButtonAdd: "Add to Cart",
        orderButton: "Détails",
        emptyCartMessage: "Votre panier est vide.",
        emptyOrdersMessage: "Aucune transaction ou historique trouvé sous ce statut.",
        payNow: "Payer maintenant",
        orderStatusExpiring: "Expire dans :",
        whatsappChatPrompt: "Cliquez pour discuter avec le fournisseur afin de recevoir votre colis",
        trackingLabel: "Suivi #: ",
        currentOrderStatus: "Statut actuel",
        confirmOrder: "Confirmer la commande",
        statusOrderPlaced: "Commande passée",
        statusPending: "En attente",
        statusConfirmed: "Confirmé",
        statusShipped: "Expédié",
        statusPickedUp: "Retiré",
        favoritesMoveToCart: "Déplacer vers le panier"
    },
    es: {
        authTitle: "Winest Collection",
        authSubtitle: "Donde la calidad se encuentra con la asequibilidad",
        tabLogin: "Iniciar sesión",
        tabRegister: "Registrarse",
        loginEmailPlaceholder: "Dirección de correo",
        loginPasswordPlaceholder: "Contraseña",
        btnSignIn: "Entrar",
        registerNamePlaceholder: "Nombre completo",
        registerEmailPlaceholder: "Dirección de correo",
        registerPhonePlaceholder: "Número de teléfono (ej. 054...)",
        registerPasswordPlaceholder: "Contraseña",
        btnCreateAccount: "Crear cuenta",
        tooltipFavorites: "Favoritos",
        tooltipCart: "Carrito",
        tooltipOrders: "Mis pedidos",
        tooltipProfile: "Perfil",
        menuMyProfile: "Mi perfil",
        menuLanguage: "Idioma",
        menuDisplayMode: "Modo de visualización",
        menuLogout: "Cerrar sesión",
        menuBackToSettings: "Volver a ajustes",
        menuUpdatePassword: "Actualizar contraseña",
        profileUploadPicture: "Subir foto",
        profileAccountName: "Nombre del titular",
        categoryPhonesAccessories: "Teléfonos y accesorios",
        categoryHealthBeauty: "Salud y belleza",
        pageFashion: "Moda",
        pageNotifications: "Notificaciones",
        pageVouchers: "Cupones y bonos",
        pageFavorites: "Favoritos guardados",
        pageOrders: "Pedidos",
        pageSettings: "Configuración",
        pagePendingReviews: "Revisiones pendientes",
        profileCurrentPassword: "Contraseña actual",
        profilePasswordMasked: "Contraseña oculta",
        profileShowPassword: "Mostrar",
        profileNewPassword: "Nueva contraseña segura",
        profileEnterNewPassword: "Introduce una nueva contraseña",
        settingsOpen: "Abrir",
        settingsSet: "Configurar",
        settingsTheme: "Tema",
        settingsPageTitle: "Configuración",
        settingsPageIntro: "Ajusta los detalles de tu cuenta, el tema y el idioma desde un solo lugar.",
        settingsMyProfile: "Mi perfil",
        settingsMyProfileText: "Administra tu nombre, foto de perfil y contraseña.",
        settingsLanguage: "Idioma",
        settingsLanguageText: "Cambia entre inglés, francés, español y twi.",
        settingsDisplayMode: "Modo de visualización",
        settingsDisplayText: "Elige entre temas claros y oscuros.",
        themeLight: "Tema claro",
        themeDark: "Tema oscuro",
        sidebarSignedInAs: "Iniciado como",
        guestUser: "Usuario invitado",
        sidebarNeedHelp: "¿NECESITAS AYUDA?",
        sidebarMyAccount: "MI CUENTA WINEST",
        sidebarCategories: "NUESTRAS CATEGORÍAS",
        ordersTitle: "Pedidos",
        pendingReviews: "Revisiones pendientes",
        vouchers: "Cupones",
        notifications: "Notificaciones",
        settings: "Configuración",
        accessoriesLabel: "Teléfonos y accesorios",
        healthBeautyLabel: "Salud y belleza",
        categoryAll: "Todos los artículos",
        categoryFashion: "Moda",
        categoryBags: "Bolsas",
        categoryAccessories: "Accesorios",
        categoryMachines: "Máquinas",
        categorySkincare: "Cuidado de la piel",
        categoryHealth: "Salud",
        backToStore: "Volver a la tienda",
        ordersHubTitle: "Mi centro de pedidos",
        orderTabAll: "Todos",
        orderTabPay: "Por pagar",
        orderTabReceive: "Por recibir",
        selectedQueueTotal: "Total seleccionado:",
        paySelectedInBulk: "Pagar selección en masa",
        selectSize: "Selecciona talla:",
        quantityLabel: "Cantidad:",
        selectColor: "Selecciona color:",
        customerFeedback: "Opiniones de clientes",
        typeCommentPlaceholder: "Escribe tu comentario...",
        postComment: "Publicar",
        moreItemsYouMayLike: "Más artículos que te pueden gustar",
        seeMore: "Ver más",
        productDetailsTitle: "Detalles del producto",
        premiumService: "Servicio premium",
        shoppingSiteTitle: "El mejor sitio de compras en línea en Ghana",
        faqsTitle: "Preguntas frecuentes",
        howToOrder: "¿Cómo puedo hacer un pedido?",
        paymentMethods: "¿Qué métodos de pago aceptan?",
        deliveryTime: "¿Cuánto tarda la entrega?",
        refundsTitle: "¿Ofrecen reembolsos o devoluciones?",
        personalInfo: "¿Es segura mi información personal?",
        cartHeading: "Mi carrito",
        cartTotalLabel: "Total:",
        checkoutButton: "Checkout",
        favoritesHeading: "Favoritos guardados",
        selectNetworkLabel: "Seleccionar red",
        optionMtn: "MTN MoMo",
        optionTelecel: "Telecel Cash",
        optionAt: "AT Money",
        momoNumberLabel: "Número Mobile Money",
        momoNumberPlaceholder: "ej. 0541234567",
        momoNameLabel: "Nombre del titular de la cuenta",
        momoNamePlaceholder: "Nombre de billetera registrado",
        searchByPhoto: "Buscar por foto",
        searchPlace: "Buscar artículo por nombre...",
        cartButtonAdded: "Agregado",
        cartButtonAdd: "Add to Cart",
        orderButton: "Detalles",
        emptyCartMessage: "Tu carrito está vacío.",
        emptyOrdersMessage: "No se encontraron transacciones o historial bajo este estado.",
        payNow: "Pagar ahora",
        orderStatusExpiring: "Expira en:",
        whatsappChatPrompt: "Haz clic para chatear con el proveedor y recibir tu paquete",
        trackingLabel: "Seguimiento #: ",
        currentOrderStatus: "Estado actual",
        confirmOrder: "Confirmar pedido",
        statusOrderPlaced: "Pedido realizado",
        statusPending: "Pendiente",
        statusConfirmed: "Confirmado",
        statusShipped: "Enviado",
        statusPickedUp: "Recogido",
        favoritesMoveToCart: "Mover al carrito"
    },
    tw: {
        authTitle: "Winest Collection",
        authSubtitle: "Ba yɛn anɔpa a, yɛn ho yɛ fɛ na ɛyɛ deɛ",
        tabLogin: "Mmuadadie",
        tabRegister: "Kyerɛw din",
        loginEmailPlaceholder: "Email Address",
        loginPasswordPlaceholder: "Katawodeɛ",
        btnSignIn: "Kɔ mu",
        registerNamePlaceholder: "Din a ɛwɔ he",
        registerEmailPlaceholder: "Email Address",
        registerPhonePlaceholder: "Fon Number (e.g. 054...)",
        registerPasswordPlaceholder: "Katawodeɛ",
        btnCreateAccount: "Bɔ din",
        tooltipFavorites: "Medeɛ Mepɛ",
        tooltipCart: "Kɔt",
        tooltipOrders: "Me Mmomfa",
        tooltipProfile: "Profail",
        menuMyProfile: "Me Profail",
        menuLanguage: "Kasa",
        menuDisplayMode: "Nhwɛbea",
        menuLogout: "Pue",
        menuBackToSettings: "San kɔ nhyehyɛe",
        menuUpdatePassword: "San sesa asɛmfua a wɔde hyɛ mu",
        profileUploadPicture: "Fa foto to",
        profileAccountName: "Akrabɔfo din",
        categoryPhonesAccessories: "Fona & Nneɛma a wɔde ka ho",
        categoryHealthBeauty: "Apɔwmuden & Fɛfɛ",
        pageFashion: "Atadeɛ",
        pageNotifications: "Nkrataho",
        pageVouchers: "Coupons & Vouchers",
        pageFavorites: "Ahyɛdeɛ a mete aseɛ",
        pageOrders: "Mmomfa",
        pageSettings: "Nhyehyɛe",
        pagePendingReviews: "Nkyerɛwee a wɔretwɛn",
        profileCurrentPassword: "Asɛmfua a ɛwɔ hɔ",
        profilePasswordMasked: "Asɛmfua a wɔayɛ no nsɛm",
        profileShowPassword: "Kyerɛ",
        profileNewPassword: "Asɛm a ɛyɛ den foforo",
        profileEnterNewPassword: "Hyehyɛ asɛm foforo",
        settingsOpen: "Bue",
        settingsSet: "Hwɛ",
        settingsTheme: "Tema",
        settingsPageTitle: "Nhyehyɛe",
        settingsPageIntro: "Sesa wo akontaabu ho nsɛm, nhyehyɛe ne kasa fi beae kor mu.",
        settingsMyProfile: "Me Profail",
        settingsMyProfileText: "Hwɛ wo din, profail mfonini, ne password.",
        settingsLanguage: "Kasa",
        settingsLanguageText: "Swap ntam English, French, Spanish, ne Twi.",
        settingsDisplayMode: "Nhwɛbea",
        settingsDisplayText: "Paw kane anaa sum tema.",
        themeLight: "Hɔw Tema",
        themeDark: "Sum Tema",
        sidebarSignedInAs: "Wɔbɛkyerɛw mu sɛ",
        guestUser: "Akɔntabɔfo a ɔnkyerɛw",
        sidebarNeedHelp: "HIA MBOA?",
        sidebarMyAccount: "ME WINEST ACCOUNT",
        sidebarCategories: "YƐN NNEƐMA",
        ordersTitle: "Mmomfa",
        pendingReviews: "Nkyerɛwee a wɔretwɛn",
        vouchers: "Vouchers",
        notifications: "Nkrataho",
        settings: "Nhyehyɛe",
        accessoriesLabel: "Fona & Nneɛma a wɔde ka ho",
        healthBeautyLabel: "Apɔwmuden & Fɛfɛ",
        categoryAll: "Nyinaa Nnwom",
        categoryFashion: "Atadeɛ",
        categoryBags: "Bɔs",
        categoryAccessories: "Nneɛma a wɔde ka ho",
        categoryMachines: "Mashin",
        categorySkincare: "Honam Hwɛ",
        categoryHealth: "Apɔwmuden",
        backToStore: "San kɔ duka no mu",
        ordersHubTitle: "Me Mmomfa Hub",
        orderTabAll: "Nyinaa",
        orderTabPay: "Sɛɛtoa",
        orderTabReceive: "Fa No",
        selectedQueueTotal: "Ahyɛdeɛ a wɔapaw no nyinaa:",
        paySelectedInBulk: "Tua nea wɔapaw no nyinaa",
        selectSize: "Paw kɛseyɛ:",
        quantityLabel: "Dodoɔ:",
        selectColor: "Paw kɔlor:",
        customerFeedback: "Nnipa adwen",
        typeCommentPlaceholder: "Hyehyɛ wo adwene...",
        postComment: "Twere",
        moreItemsYouMayLike: "Nneɛma foforo a wopɛ",
        seeMore: "Hunu bio",
        productDetailsTitle: "Nneɛma a ɛwɔ aduan no ho",
        premiumService: "Premium som",
        shoppingSiteTitle: "Onua a ɛyɛ papa sen biara a wotu nneɛma wɔ Ghana",
        faqsTitle: "FAQ",
        howToOrder: "How Can I Place an Order?",
        paymentMethods: "Mfaso a wɔde tua adeɛ no yɛ dɛn?",
        deliveryTime: "Wɔde nnansa bɛn na wɔde brɛ me nneɛma?",
        refundsTitle: "Wɔma sika san kɔ anaa wɔsan de nneɛma kɔ?",
        personalInfo: "Me ho nsɛm ho yɛ den?",
        cartHeading: "Me Kɔt",
        cartTotalLabel: "Ka no:",
        checkoutButton: "Checkout",
        favoritesHeading: "Ahyɛdeɛ a mete aseɛ",
        selectNetworkLabel: "Paw Network",
        optionMtn: "MTN MoMo",
        optionTelecel: "Telecel Cash",
        optionAt: "AT Money",
        momoNumberLabel: "Mobile Money Number",
        momoNumberPlaceholder: "e.g. 0541234567",
        momoNameLabel: "Account Holder Name",
        momoNamePlaceholder: "Registered Wallet Name",
        searchByPhoto: "Hwe Mfonini Mu",
        searchPlace: "Hwe nneɛma dodoɔ din...",
        cartButtonAdded: "Aka ho",
        cartButtonAdd: "Add to Cart",
        orderButton: "Details",
        emptyCartMessage: "Me kɔt no yɛ dɛdɛɛdɛ.",
        emptyOrdersMessage: "Nnipa anaa history a ɛwɔ saa status yi mu nni hɔ.",
        payNow: "Tua seesei",
        orderStatusExpiring: "Bɛfuw mu wɔ :",
        whatsappChatPrompt: "Paw so na nkɔ WhatsApp sukuu ho na wobenya wo nkwantanan",
        trackingLabel: "Tracking #: ",
        currentOrderStatus: "Status a ɛwɔ hɔ",
        confirmOrder: "Kyerɛkyerɛ ma no",
        statusOrderPlaced: "Wɔde too hɔ",
        statusPending: "Retwɛn",
        statusConfirmed: "Wɔakyerɛkyerɛ mu",
        statusShipped: "Ahyɛdeɛ kɔɔ mu",
        statusPickedUp: "Wɔakefa no",
        favoritesMoveToCart: "Fa kɔt mu"
    }
};

function t(key, fallback = '') {
    const lang = localStorage.getItem('winest_language_preference') || 'en';
    const translation = languages[lang] || languages.en;
    return translation[key] || languages.en[key] || fallback || key;
}

function syncLanguageDrivenText() {
    const activeLang = localStorage.getItem('winest_language_preference') || 'en';
    const translation = languages[activeLang] || languages.en;

    const staticTextMap = {
        'Guest User': translation.guestUser || 'Guest User',
        'My Profile': translation.menuMyProfile || 'My Profile',
        'My Shopping Cart': translation.cartHeading || 'My Shopping Cart',
        'Saved Favorites': translation.favoritesHeading || 'Saved Favorites',
        'Back to Store': translation.backToStore || 'Back to Store',
        'My Orders Hub': translation.ordersHubTitle || 'My Orders Hub',
        'Selected Queue Total:': translation.selectedQueueTotal || 'Selected Queue Total:',
        'Pay Selected in Bulk': translation.paySelectedInBulk || 'Pay Selected in Bulk',
        'All': translation.orderTabAll || 'All',
        'To Pay': translation.orderTabPay || 'To Pay',
        'To Receive': translation.orderTabReceive || 'To Receive',
        'Login': translation.tabLogin || 'Login',
        'Register': translation.tabRegister || 'Register',
        'Sign In': translation.btnSignIn || 'Sign In',
        'Create Account': translation.btnCreateAccount || 'Create Account',
        'Profile': translation.tooltipProfile || 'Profile',
        'Favorites': translation.tooltipFavorites || 'Favorites',
        'Cart': translation.tooltipCart || 'Cart',
        'My Orders': translation.tooltipOrders || 'My Orders',
        'Settings': translation.settings || 'Settings',
        'Notifications': translation.notifications || 'Notifications',
        'Vouchers': translation.vouchers || 'Vouchers',
        'Pending Reviews': translation.pendingReviews || 'Pending Reviews',
        'Orders': translation.ordersTitle || 'Orders',
        'NEED HELP?': translation.sidebarNeedHelp || 'NEED HELP?',
        'MY WINEST ACCOUNT': translation.sidebarMyAccount || 'MY WINEST ACCOUNT',
        'OUR CATEGORIES': translation.sidebarCategories || 'OUR CATEGORIES',
        'Phones & Accessories': translation.categoryPhonesAccessories || 'Phones & Accessories',
        'Health & Beauty': translation.categoryHealthBeauty || 'Health & Beauty',
        'Fashion': translation.pageFashion || translation.categoryFashion || 'Fashion'
    };

    document.querySelectorAll('button, span, strong, h1, h2, h3, h4, label, small, p').forEach(node => {
        if (!node || !node.textContent) return;
        const rawText = node.textContent.trim();
        if (staticTextMap[rawText]) node.textContent = staticTextMap[rawText];
    });

    const topNavSearch = document.getElementById('top-nav-search');
    if (topNavSearch && translation.searchPlace) topNavSearch.placeholder = translation.searchPlace;

    const favTooltip = document.querySelector('#fav-count')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (favTooltip) favTooltip.textContent = translation.tooltipFavorites || 'Favorites';

    const cartTooltip = document.querySelector('#cart-count')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (cartTooltip) cartTooltip.textContent = translation.tooltipCart || 'Cart';

    const ordersTooltip = document.querySelector('.box-order-btn')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (ordersTooltip) ordersTooltip.textContent = translation.tooltipOrders || 'My Orders';

    const profileTooltip = document.querySelector('.avatar-btn')?.closest('.order-icon-wrapper')?.querySelector('.order-tooltip');
    if (profileTooltip) profileTooltip.textContent = translation.tooltipProfile || 'Profile';

    const sidebarProfileLabel = document.querySelector('.sidebar-profile-label');
    if (sidebarProfileLabel) sidebarProfileLabel.textContent = translation.sidebarSignedInAs || 'Signed in as';

    const sidebarProfileName = document.getElementById('sidebar-profile-name');
    if (sidebarProfileName) sidebarProfileName.textContent = translation.guestUser || 'Guest User';

    const cartHeading = document.querySelector('#cart-panel h3');
    if (cartHeading) cartHeading.textContent = translation.cartHeading || 'My Shopping Cart';

    const favHeading = document.querySelector('#favorites-panel h3');
    if (favHeading) favHeading.textContent = translation.favoritesHeading || 'Saved Favorites';

    const textSearch = document.getElementById('text-search');
    if (textSearch && translation.searchPlace) textSearch.placeholder = translation.searchPlace;
}

document.addEventListener('click', (e) => {
    const dropdown = document.getElementById('profile-dropdown');
    const avatarBtn = document.querySelector('.avatar-btn');
    if (dropdown && !dropdown.classList.contains('hidden')) {
        if (avatarBtn && !avatarBtn.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.classList.add('hidden');
        }
    }
});

window.addEventListener('DOMContentLoaded', () => {
    localStorage.setItem('winest_language_preference', 'en');

    const savedTheme = localStorage.getItem('winest_display_theme');
    if (savedTheme) switchDisplayTheme(savedTheme);

    applyLanguageTranslation('en');
});

function filterCatalogByCategory(category, element) {
    currentCategoryFilter = category;
    currentPage = 1; 
    
    document.querySelectorAll('.category-pill, .category-container button, .category-glass-wrapper button').forEach(pill => {
        pill.classList.remove('active');
        pill.style.transform = 'scale(1)';
    });
    
    if (element) {
        element.classList.add('active');
        element.style.transition = 'transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        element.style.transform = 'scale(1.15)'; 
        
        setTimeout(() => {
            if (element.classList.contains('active')) {
                element.style.transform = 'scale(1.05)';
            }
        }, 200);
    }
    
    renderProducts();
}

// NEW ADDITION: Discovery Hub Handler to switch views on click
let activeDiscoveryHubFilter = 'recommended';

function filterCatalogByDiscoveryHub(hubTag, cardElement) {
    activeDiscoveryHubFilter = hubTag;
    currentPage = 1;
    currentCategoryFilter = 'all';
    currentSearchQuery = '';

    document.querySelectorAll('.discovery-hub-card').forEach(card => {
        card.style.background = 'rgba(255, 255, 255, 0.04)';
        card.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        card.classList.remove('active');
    });

    if (cardElement) {
        cardElement.classList.add('active');
        cardElement.style.background = 'rgba(255, 255, 255, 0.08)';
        cardElement.style.borderColor = 'rgba(255, 255, 255, 0.2)';
    }

    let pool = [...products];

    if (hubTag === 'affordable') {
        pool = products.filter(p => p.price <= 60);
    } else if (hubTag === 'trendy') {
        pool = products.filter(p => ['fashion', 'bags', 'accessories'].includes(p.category) && p.price >= 40 && p.price <= 200);
    } else if (hubTag === 'essentials') {
        pool = products.filter(p => p.price <= 80 || p.category === 'health' || p.category === 'skincare');
    } else if (hubTag === 'premium') {
        pool = products.filter(p => p.price >= 120);
    } else if (hubTag === 'deals') {
        pool = products.filter(p => p.price <= 30);
    } else if (hubTag === 'new') {
        pool = [...products].sort((a, b) => b.id - a.id);
    } else {
        pool = [...products];
    }

    if (!pool.length) pool = [...products];

    activeFilteredProducts = shuffleArrayForDisplay(pool).slice(0, Math.min(18, pool.length));

    if (document.getElementById('top-nav-search')) {
        document.getElementById('top-nav-search').value = '';
    }

    renderProducts();
}

// Global configuration data for the preview topic mappings
const previewHubMeta = {
    'recommended': { title: 'For You', icon: 'fa-thumbs-up', color: '#ff9800' },
    'affordable': { title: 'Affordable Styles', icon: 'fa-tags', color: '#4caf50' },
    'trendy': { title: 'Trendy Choices', icon: 'fa-fire', color: '#e91e63' },
    'essentials': { title: 'Daily Essentials', icon: 'fa-box-open', color: '#2196f3' },
    'premium': { title: 'Premium Choice', icon: 'fa-crown', color: '#ffd700' },
    'deals': { title: 'Unmissable Deals', icon: 'fa-percent', color: '#ff5722' },
    'new': { title: 'New Arrivals', icon: 'fa-sparkles', color: '#00bcd4' }
};

function updatePreviewContainer(hubTag) {
    const container = document.getElementById('single-topic-preview-container');
    const titleHeader = document.getElementById('preview-container-title');
    const moreBtn = document.getElementById('preview-container-more-btn');
    const grid = document.getElementById('preview-container-grid');
    
    if (!container || !titleHeader || !grid || !moreBtn) return;
    
    const meta = previewHubMeta[hubTag];
    if (!meta) {
        container.style.display = 'none';
        return;
    }

    // 1. Filter the items based on the active selection
    let filteredList = [];
    if (hubTag === 'affordable') {
        filteredList = products.filter(p => p.price <= 60);
    } else if (hubTag === 'premium') {
        filteredList = products.filter(p => p.price >= 120);
    } else if (hubTag === 'deals') {
        filteredList = products.filter(p => p.price <= 30);
    } else if (hubTag === 'new') {
        filteredList = [...products].sort((a, b) => b.id - a.id);
    } else {
        filteredList = [...products]; // Default/Recommended fallback items
    }

    // Grab up to a maximum of 5 items for the snapshot showcase row
    const displayItems = filteredList.slice(0, 5);

    if (displayItems.length === 0) {
        container.style.display = 'none';
        return;
    }

    // 2. Update the dynamic title text, colors, and font-awesome icon
    titleHeader.innerHTML = `<i class="fas ${meta.icon}" style="color: ${meta.color}; font-size: 1rem;"></i> ${meta.title}`;
    
    // 3. Attach actions to the right-side view-more arrow action handler
    moreBtn.onclick = () => {
        // If you have a function that loads the full category on the main grid, call it here
        if (typeof filterCatalogByDiscoveryHub === 'function') {
            filterCatalogByDiscoveryHub(hubTag);
        }
        // Smooth scroll to your product grid
        document.getElementById('product-grid-container')?.scrollIntoView({ behavior: 'smooth' });
    };

    // 4. Render the 5 item cards cleanly WITHOUT any cart functionality or buttons
    grid.innerHTML = displayItems.map(item => `
        <div class="product-preview-card" style="background: #a80f12; padding: 10px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.08); text-align: center; color: #fff; height: 100%; min-height: 220px; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;">
            <img src="${item.image || 'images/placeholder.jpeg'}" alt="${item.name}" style="width: 100%; height: 110px; object-fit: cover; border-radius: 8px; margin-bottom: 8px; cursor: pointer;" onclick="if(typeof openImagePopout==='function') openImagePopout('${item.image || 'images/placeholder.jpeg'}')">
            <div style="font-size: 0.8rem; font-weight: bold; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 4px;">${item.name}</div>
            <div style="font-size: 0.75rem; color: #ffebc2; font-weight: bold;">GH₵ ${parseFloat(item.price).toFixed(2)}</div>
        </div>
    `).join('');

    // Reveal the container display smoothly
    container.style.display = 'block';
}

// Optional: Automatically trigger the default "recommended" view on boot
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => updatePreviewContainer('recommended'), 400);
});


/**
 * Accepts any uploaded profile image, applies it immediately, and keeps the saved payload
 * compact enough for browser localStorage by resizing and compressing as needed.
 */
function executeProfileImageSerialization(event) {
    const uploadedFileInstance = event.target.files[0];
    if (!uploadedFileInstance) return;

    const imageBufferReader = new FileReader();
    imageBufferReader.onload = function (readerLoadEvent) {
        const sourceImageUrl = readerLoadEvent.target.result;
        const imageObject = new Image();

        imageObject.onload = function () {
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            const maxDimension = 1200;
            let scaleFactor = Math.min(1, maxDimension / Math.max(imageObject.width, imageObject.height));
            let outputWidth = Math.max(1, Math.round(imageObject.width * scaleFactor));
            let outputHeight = Math.max(1, Math.round(imageObject.height * scaleFactor));

            canvas.width = outputWidth;
            canvas.height = outputHeight;

            context.fillStyle = '#ffffff';
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(imageObject, 0, 0, outputWidth, outputHeight);

            let encodedPayload = canvas.toDataURL('image/jpeg', 0.85);
            let quality = 0.85;

            while (encodedPayload.length > 900000 && quality > 0.35) {
                quality -= 0.1;
                scaleFactor *= 0.9;
                outputWidth = Math.max(1, Math.round(imageObject.width * scaleFactor));
                outputHeight = Math.max(1, Math.round(imageObject.height * scaleFactor));
                canvas.width = outputWidth;
                canvas.height = outputHeight;
                context.clearRect(0, 0, canvas.width, canvas.height);
                context.fillStyle = '#ffffff';
                context.fillRect(0, 0, canvas.width, canvas.height);
                context.drawImage(imageObject, 0, 0, outputWidth, outputHeight);
                encodedPayload = canvas.toDataURL('image/jpeg', quality);
            }

            localStorage.setItem('winest_user_custom_avatar_payload', encodedPayload);
            synchronizeUserAvatarImagesUI();
        };

        imageObject.src = sourceImageUrl;
    };

    imageBufferReader.readAsDataURL(uploadedFileInstance);
}

/**
 * Reads local storage to parse custom profile image strings and injects them
 * into the navigation bar icon node and settings submenu avatar layout.
 */
function synchronizeUserAvatarImagesUI() {
    const cachedAvatarStringData = localStorage.getItem('winest_user_custom_avatar_payload');
    
    // Target both image display nodes concurrently
    const navigationBarAvatarNode = document.getElementById('nav-profile-avatar');
    const profileSubmenuPreviewNode = document.getElementById('submenu-profile-preview');
    const sidebarAvatarNode = document.getElementById('sidebar-profile-avatar');

    if (cachedAvatarStringData) {
        if (navigationBarAvatarNode) navigationBarAvatarNode.src = cachedAvatarStringData;
        if (profileSubmenuPreviewNode) profileSubmenuPreviewNode.src = cachedAvatarStringData;
        if (sidebarAvatarNode) sidebarAvatarNode.src = cachedAvatarStringData;
    } else {
        // Fallback default state configuration if no custom picture is set
        if (navigationBarAvatarNode) navigationBarAvatarNode.src = 'images/default-profile.jpg';
        if (profileSubmenuPreviewNode) profileSubmenuPreviewNode.src = 'images/default-profile.jpg';
        if (sidebarAvatarNode) sidebarAvatarNode.src = 'images/default-profile.jpg';
    }
}

function syncSidebarProfileInfo() {
    const activeName = currentUser && currentUser.name ? currentUser.name : 'Guest User';
    const sidebarName = document.getElementById('sidebar-profile-name');
    if (sidebarName) sidebarName.textContent = activeName;

    const sidebarAvatar = document.getElementById('sidebar-profile-avatar');
    const cachedAvatar = localStorage.getItem('winest_user_custom_avatar_payload');
    if (sidebarAvatar) {
        sidebarAvatar.src = cachedAvatar || 'images/default-profile.jpg';
    }
}

function openSidebarNavigation(routeKey) {
    const pageMap = {
        orders: 'orders.html',
        favorites: 'favorites.html',
        'pending-reviews': 'pending-reviews.html',
        vouchers: 'vouchers.html',
        notifications: 'notifications.html',
        settings: 'settings.html',
        'category-fashion': 'more-items.html',
        'category-accessories': 'more-items.html',
        'category-health-beauty': 'more-items.html'
    };

    if (pageMap[routeKey]) {
        window.location.href = pageMap[routeKey];
        return;
    }

    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const panel = document.getElementById('menu-page-panel');
    const titleNode = document.getElementById('menu-page-title');
    const contentNode = document.getElementById('menu-page-content');

    if (sidebar) sidebar.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    if (!panel || !titleNode || !contentNode) return;

    let title = 'Winest';
    let html = '<p>Content not available.</p>';

    switch (routeKey) {
        case 'orders':
            title = 'My Order Hub';
            html = `
                <h4>Your Orders</h4>
                <p>View recent purchases and track what is still pending or awaiting delivery.</p>
                <ul>
                  <li>Orders overview</li>
                  <li>To pay list</li>
                  <li>To receive list</li>
                </ul>
                <button class="btn-primary" style="margin-top:16px;" onclick="closeMenuPagePanel(); openOrdersPage();">Open Orders Page</button>
            `;
            break;
        case 'favorites':
            title = 'Favorites';
            html = `
                <h4>Saved Favorites</h4>
                <p>Items you saved for later are listed here. Jump back in anytime.</p>
                <ul>
                  <li>${favorites.length} item(s) saved</li>
                  <li>Quick add to cart</li>
                  <li>Easy reorder from favorites</li>
                </ul>
                <button class="btn-primary" style="margin-top:16px;" onclick="closeMenuPagePanel(); togglePanel('favorites-panel');">Open Favorites</button>
            `;
            break;
        case 'pending-reviews':
            title = 'Pending Reviews';
            html = `
                <h4>Awaiting Your Review</h4>
                <p>These are products you have received and can now leave feedback for.</p>
                <div class="review-item">
                  <div>
                    <strong>Airpod 4th Gen</strong><br>
                    <span>Awaiting rating</span>
                  </div>
                  <button type="button" onclick="closeMenuPagePanel(); window.location.href='product.html?id=18'">Review</button>
                </div>
                <div class="review-item">
                  <div>
                    <strong>Summer Croptop</strong><br>
                    <span>Awaiting feedback</span>
                  </div>
                  <button type="button" onclick="closeMenuPagePanel(); window.location.href='product.html?id=25'">Review</button>
                </div>
            `;
            break;
        case 'vouchers':
            title = 'Coupons & Vouchers';
            html = `
                <h4>Redeem Coupon</h4>
                <p>Enter a promo code to unlock a discount before checkout.</p>
                <div class="menu-voucher-form">
                  <input id="menu-voucher-input" type="text" placeholder="Enter code" maxlength="20">
                  <button type="button" onclick="redeemMenuCoupon()">Redeem</button>
                </div>
                <div id="menu-voucher-feedback" class="menu-feedback"></div>
            `;
            break;
        case 'notifications':
            title = 'Notifications';
            html = `
                <h4>Supplier Updates</h4>
                <p>Messages sent by the supplier and admin team will appear here.</p>
                <ul>
                  <li>New stock drop for Fashion</li>
                  <li>Health & Beauty restock in progress</li>
                  <li>Weekend shipping update</li>
                </ul>
            `;
            break;
        case 'settings':
            title = 'Settings';
            html = `
                <h4>Account Settings</h4>
                <p>Manage your profile, password, display theme, and language preferences.</p>
                <button class="btn-primary" style="margin-top:12px;" onclick="closeMenuPagePanel(); const dropdown = document.getElementById('profile-dropdown'); if(dropdown) dropdown.classList.remove('hidden');">Open Settings</button>
            `;
            break;
        case 'category-fashion':
            title = 'Fashion';
            html = `
                <h4>Fashion Collection</h4>
                <p>Browse all items tagged as fashion.</p>
                <button class="btn-primary" style="margin-top:12px;" onclick="closeMenuPagePanel(); currentCategoryFilter='fashion'; currentPage=1; renderProducts(); window.scrollTo({top:0, behavior:'smooth'});">View Fashion Items</button>
            `;
            break;
        case 'category-accessories':
            title = 'Phones & Accessories';
            html = `
                <h4>Accessories Collection</h4>
                <p>Browse items tagged as accessories and phone essentials.</p>
                <button class="btn-primary" style="margin-top:12px;" onclick="closeMenuPagePanel(); currentCategoryFilter='accessories'; currentPage=1; renderProducts(); window.scrollTo({top:0, behavior:'smooth'});">View Accessories</button>
            `;
            break;
        case 'category-health-beauty':
            title = 'Health & Beauty';
            html = `
                <h4>Health & Beauty</h4>
                <p>Find skincare and health products in one place.</p>
                <button class="btn-primary" style="margin-top:12px;" onclick="closeMenuPagePanel(); currentCategoryFilter='health-beauty'; currentPage=1; renderProducts(); window.scrollTo({top:0, behavior:'smooth'});">View Health & Beauty</button>
            `;
            break;
        default:
            html = '<p>Content not available.</p>';
    }

    titleNode.textContent = title;
    contentNode.innerHTML = html;
    panel.classList.remove('hidden');
    syncSidebarProfileInfo();
}

function closeMenuPagePanel() {
    const panel = document.getElementById('menu-page-panel');
    if (panel) panel.classList.add('hidden');
}

function redeemMenuCoupon() {
    const input = document.getElementById('menu-voucher-input');
    const feedback = document.getElementById('menu-voucher-feedback');
    if (!input || !feedback) return;

    const code = (input.value || '').trim().toUpperCase();
    if (!code) {
        feedback.textContent = 'Please enter a coupon code.';
        feedback.style.color = '#fca5a5';
        return;
    }

    const status = activateDiscountCode(code, feedback, 'menu');
    if (status === 'success') {
        input.value = '';
    }
}

// Attach modules onto the global window runtime context mapping wrapper securely
window.executeProfileImageSerialization = executeProfileImageSerialization;
window.synchronizeUserAvatarImagesUI = synchronizeUserAvatarImagesUI;
window.openSidebarNavigation = openSidebarNavigation;
window.closeMenuPagePanel = closeMenuPagePanel;
window.redeemMenuCoupon = redeemMenuCoupon;
window.syncSidebarProfileInfo = syncSidebarProfileInfo;

activeFilteredProducts = [...products];
    renderProducts();
    startCountdownClockEngine();
    
    // RUN SYNC INITIALIZER ON APP BOOTSTRAP
    synchronizeUserAvatarImagesUI();

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('winest_current_user');
    synchronizeUserAvatarImagesUI();
    syncSidebarProfileInfo();

    document.getElementById('main-app').classList.add('hidden');
    document.getElementById('auth-section').classList.remove('hidden');
    
    const welcomeEl = document.getElementById('user-welcome');
    if (welcomeEl) welcomeEl.innerText = "";

    currentUser = null;
    cart = [];
    favorites = [];
    closeOrdersPage();
    saveToCache();
    updateCartUI();
    updateFavoritesUI();
    renderProducts();
}
// Find your switchDisplayTheme function and change it to this:
window.switchDisplayTheme = function(mode) {
    if (mode === 'dark') {
        document.body.classList.add('dark-mode-active');
        localStorage.setItem('winest_display_theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode-active');
        localStorage.setItem('winest_display_theme', 'light');
    }
};

// Function to show a specific section and hide the others
function showView(viewId) {
    const views = ['store-catalog-view', 'product-details-view', 'my-orders-view-section'];
    views.forEach(id => {
        const section = document.getElementById(id);
        if (!section) return;

        if (id === viewId) {
            section.classList.remove('hidden');
        } else {
            section.classList.add('hidden');
        }
    });
}

function getCurrentUserDiscountKey() {
    const rawUser = localStorage.getItem('winest_current_user');
    if (!rawUser) return 'guest';

    try {
        const parsedUser = JSON.parse(rawUser);
        const identity = parsedUser.email || parsedUser.username || parsedUser.name || 'guest';
        return String(identity).toLowerCase().replace(/[^a-z0-9]+/g, '_');
    } catch (error) {
        return 'guest';
    }
}

function getDiscountCodeMap() {
    return {
        WELCOME24: 'WELCOME24',
        WINEST31: 'WINEST31',
        FREEGIFT11: 'FREEGIFT11',
        HOLIDAY06: 'HOLIDAY06'
    };
}

function getDiscountState() {
    const userKey = getCurrentUserDiscountKey();
    const activeValue = localStorage.getItem(`winest_discount_active_${userKey}`);
    const expiryValue = Number(localStorage.getItem(`winest_discount_expiry_${userKey}`) || 0);

    return {
        active: activeValue === 'true' && Date.now() < expiryValue,
        expiry: expiryValue,
        usedCode: localStorage.getItem(`winest_discount_used_code_${userKey}`) || ''
    };
}

function saveDiscountState(active, expiry, usedCode) {
    const userKey = getCurrentUserDiscountKey();
    localStorage.setItem(`winest_discount_active_${userKey}`, active ? 'true' : 'false');
    localStorage.setItem(`winest_discount_expiry_${userKey}`, String(expiry));
    localStorage.setItem(`winest_discount_used_code_${userKey}`, usedCode || '');
}

function isDiscountCodeValid(code) {
    const normalizedInput = (code || '').trim().toUpperCase();
    return Boolean(getDiscountCodeMap()[normalizedInput]);
}

function activateDiscountCode(code, messageNode, source) {
    const normalizedInput = (code || '').trim().toUpperCase();

    if (!normalizedInput) {
        if (messageNode) {
            messageNode.style.color = '#f87171';
            messageNode.innerText = 'Please enter a promo code.';
        }
        return 'empty';
    }

    const discountState = getDiscountState();
    if (discountState.usedCode && discountState.usedCode !== normalizedInput) {
        if (messageNode) {
            messageNode.style.color = '#f87171';
            messageNode.innerText = 'A discount code has already been redeemed for this account.';
        }
        return 'used';
    }

    if (!isDiscountCodeValid(normalizedInput)) {
        if (messageNode) {
            messageNode.style.color = '#f87171';
            messageNode.innerText = 'Invalid coupon code.';
        }
        return 'invalid';
    }

    const expiry = Date.now() + (24 * 60 * 60 * 1000);
    saveDiscountState(true, expiry, normalizedInput);

    if (messageNode) {
        messageNode.style.color = '#4ade80';
        messageNode.innerText = source === 'menu'
            ? `Success! ${normalizedInput} has been redeemed for 5% off across all products.`
            : `Success! 5% discount redeemed with ${normalizedInput}. It applies across all products.`;
    }

    if (typeof renderProducts === 'function') renderProducts();
    if (typeof updateCartUI === 'function') updateCartUI();
    return 'success';
}

function applyCoupon() {
    const input = document.getElementById('promo-input')?.value || '';
    const message = document.getElementById('promo-message');
    return activateDiscountCode(input, message, 'voucher');
}

function initWelcomeTimer() {
    const banner = document.getElementById('welcome-coupon-banner');
    const timerDisplay = document.getElementById('countdown-timer');
    const couponDisplay = document.getElementById('coupon-code-display');

    if (!banner && !timerDisplay && !couponDisplay) return;

    if (banner) banner.classList.remove('hidden');
    if (couponDisplay) couponDisplay.classList.remove('hidden');

    let joinTime = localStorage.getItem('user_join_time');
    if (!joinTime) {
        joinTime = Date.now();
        localStorage.setItem('user_join_time', joinTime);
    }

    const expiryTime = parseInt(joinTime) + (24 * 60 * 60 * 1000);

    const update = () => {
        const now = Date.now();
        const distance = expiryTime - now;

        if (distance <= 0) {
            if (timerDisplay) {
                timerDisplay.innerText = 'Offer expired';
                timerDisplay.style.fontSize = '1.05rem';
                timerDisplay.style.padding = '10px 14px';
                timerDisplay.style.opacity = '0.8';
            }
            if (banner) banner.classList.remove('hidden');
            if (couponDisplay) couponDisplay.classList.remove('hidden');
            return;
        }

        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        if (timerDisplay) timerDisplay.innerText = `${hours}h ${minutes}m ${seconds}s`;
    };

    update();
    setInterval(update, 1000);
}

function startFlashSaleCountdown() {
    const timerNode = document.getElementById('flash-sale-countdown');
    if (!timerNode) return;

    const saleEndsAt = Date.now() + (9 * 60 * 60 * 1000) + (60 * 1000) + 13000;

    const updateFlashSaleTimer = () => {
        const remaining = saleEndsAt - Date.now();

        if (remaining <= 0) {
            timerNode.textContent = 'TIME LEFT: 00:00:00';
            return;
        }

        const totalSeconds = Math.floor(remaining / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        timerNode.textContent = `TIME LEFT: ${String(hours).padStart(2, '0')}h : ${String(minutes).padStart(2, '0')}m : ${String(seconds).padStart(2, '0')}s`;
    };

    updateFlashSaleTimer();
    setInterval(updateFlashSaleTimer, 1000);
}

// Call this on page load
window.onload = function () {
    initWelcomeTimer();
    startFlashSaleCountdown();
};

function redeemDiscountCode(code) {
    const normalizedInput = (code || '').trim().toUpperCase();
    const discountState = getDiscountState();

    if (discountState.usedCode) {
        alert('A discount code has already been redeemed for this account.');
        return;
    }

    if (!isDiscountCodeValid(normalizedInput)) {
        alert('Invalid discount code.');
        return;
    }

    const expiry = Date.now() + (24 * 60 * 60 * 1000);
    saveDiscountState(true, expiry, normalizedInput);
    alert(`Success! 5% discount redeemed with ${normalizedInput}.`);
    if (typeof renderProducts === 'function') renderProducts();
    if (typeof updateCartUI === 'function') updateCartUI();
}

/**
 * Triggers the Paystack popup directly for individual items
 * @param {string} productName 
 * @param {number} amount 
 */
function initiatePurchase(productName, amount) {
    const customerEmail = (currentUser && currentUser.email) ? currentUser.email : "customer@winestcollection.com";

    const handler = PaystackPop.setup({
        key: PAYSTACK_PUBLIC_KEY, 
        email: customerEmail,
        amount: Math.round(amount * 100), // Paystack requires amount in kobo/pesewas
        currency: 'GHS',
        metadata: {
            custom_fields: [
                { display_name: "Item", variable_name: "item_name", value: productName }
            ]
        },
        channels: ['mobile_money', 'card'],
        callback: function(transaction) {
            alert(`Payment successful for ${productName}! Reference: ${transaction.reference}`);
            // Optional: Logic to move this to your 'receive' order list
        },
        onClose: function() {
            alert('Payment cancelled.');
        }
    });

    handler.openIframe();
}

window.switchPrimaryDisplayPhoto = function(thumbnailElement, targetedImageSrcPath) {
    const primaryPhoto = document.getElementById('primary-product-photo');
    if (!primaryPhoto) return;
    primaryPhoto.src = targetedImageSrcPath;
    const carouselSiblings = thumbnailElement.parentElement.children;
    for (let imgNode of carouselSiblings) { imgNode.style.borderColor = 'transparent'; }
    thumbnailElement.style.borderColor = '#6366f1';
};

window.selectRoundSizePillOption = function(clickedElement, sizeStringPayload) {
    if (!clickedElement || !clickedElement.parentElement) return;
    const selectedSizeValue = sizeStringPayload || '';
    if (typeof window !== 'undefined') {
        window.selectedActiveSizeValue = selectedSizeValue;
    }
    const sizePillSiblings = clickedElement.parentElement.children;
    for (let pill of sizePillSiblings) { pill.classList.remove('active'); }
    clickedElement.classList.add('active');
};

window.selectRoundColorPillOption = function(clickedElement, colorStringPayload) {
    if (!clickedElement || !clickedElement.parentElement) return;
    if (typeof window !== 'undefined') {
        window.selectedActiveColorValue = colorStringPayload || '';
    }
    const colorPillSiblings = clickedElement.parentElement.children;
    for (let swt of colorPillSiblings) { swt.classList.remove('active'); }
    clickedElement.classList.add('active');
};

function hydrateProductSpecificDetailsViewDOM() {
    // 1. Populate standard meta details
    document.getElementById('meta-product-title').innerText = currentTargetProductProfile.name;
    document.getElementById('meta-product-category').innerText = currentTargetProductProfile.category || "General";

    const priceTagNode = document.getElementById('meta-product-live-price');
    const priceLineNode = document.querySelector('.price-tier-tag-line');
    if (priceTagNode) {
        priceTagNode.innerText = parseFloat(currentTargetProductProfile.price).toFixed(2);
        priceTagNode.style.color = '#d4af37';
        priceTagNode.style.setProperty('color', '#d4af37', 'important');
    }
    if (priceLineNode) {
        priceLineNode.style.color = '#d4af37';
        priceLineNode.style.setProperty('color', '#d4af37', 'important');
    }

    // 2. Generate or inject the professional description
    const descElement = document.getElementById('meta-product-description');
    if (currentTargetProductProfile.description) {
        descElement.innerText = currentTargetProductProfile.description;
    } else {
        // Fallback to the automated generator if no description exists in your database
        descElement.innerText = generateAutoDescription(currentTargetProductProfile);
    }

    // 3. Establish primary display image rendering
    const activeDefaultPhotoPath = currentTargetProductProfile.image || 'images/winest.png';
    document.getElementById('primary-product-photo').src = activeDefaultPhotoPath;

    // 4. Build imagery carousel strip
    const dynamicCarouselStripNode = document.getElementById('multi-images-carousel-strip');
    const imagerySourceCollectionList = currentTargetProductProfile.images && currentTargetProductProfile.images.length > 0 
        ? currentTargetProductProfile.images 
        : [activeDefaultPhotoPath];

    dynamicCarouselStripNode.innerHTML = imagerySourceCollectionList.map((imgSrc, index) => `
        <img src="${imgSrc}" alt="Angle-${index}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 6px; cursor: pointer; border: 2px solid ${index === 0 ? '#6366f1' : 'transparent'}; background: rgba(255,255,255,0.02);" onclick="switchPrimaryDisplayPhoto(this, '${imgSrc}')" onerror="this.src='images/winest.png'">
    `).join('');

    // 5. Build dynamic size selection
    const sizesRowContainer = document.getElementById('dynamic-sizes-round-wrapper-row');
    const sizeSelectionBlock = document.getElementById('size-selection-block');
    const contextCategoryString = ((currentTargetProductProfile.category || '') + ' ' + (currentTargetProductProfile.name || '')).toLowerCase();
    const requiresSize = contextCategoryString.includes('dress') || contextCategoryString.includes('sneaker') || contextCategoryString.includes('shoe');

    if (!requiresSize && sizeSelectionBlock) {
        sizeSelectionBlock.style.display = 'none';
        sizesRowContainer.innerHTML = '';
    } else {
        let sizesListOptionsArray = ["S", "M", "L", "XL", "XXL"];
        if (contextCategoryString.includes('sneaker') || contextCategoryString.includes('shoe')) {
            sizesListOptionsArray = ["34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45"];
        }

        if (sizeSelectionBlock) sizeSelectionBlock.style.display = 'block';
        sizesRowContainer.innerHTML = sizesListOptionsArray.map(sizeValue => `
            <div class="round-selection-pill" onclick="selectRoundSizePillOption(this, '${sizeValue}')">${sizeValue}</div>
        `).join('');
        if (sizesRowContainer.firstElementChild) sizesRowContainer.firstElementChild.click();
    }

    // 6. Build dynamic color selection
    const colorsRowContainer = document.querySelector('.color-options');
    const availableColorsListArray = currentTargetProductProfile.colors || ["Black", "White", "Red", "Blue", "Gray"];
    colorsRowContainer.innerHTML = availableColorsListArray.map(colorName => {
        const hexColorCode = colorPaletteTokensMap[colorName] || "#555555";
        return `<button class="color-circle" style="background-color: ${hexColorCode};" onclick="selectRoundColorPillOption(this, '${colorName}')"></button>`;
    }).join('');
    if (colorsRowContainer.firstElementChild) colorsRowContainer.firstElementChild.click();
}

function buildFallbackProductFromQuery() {
    const urlParametersTracker = new URLSearchParams(window.location.search);
    const routeProductName = urlParametersTracker.get('name');
    const routeProductCategory = urlParametersTracker.get('category') || 'fashion';
    const routeProductPrice = parseFloat(urlParametersTracker.get('price')) || 0;
    const routeProductImage = urlParametersTracker.get('image') || 'images/winest.png';

    if (!routeProductName) return null;

    return {
        id: Date.now() + Math.floor(Math.random() * 1000),
        name: routeProductName,
        category: routeProductCategory,
        price: routeProductPrice,
        image: routeProductImage,
        images: [routeProductImage],
        description: `The ${routeProductName} is a curated product from Winest Collection. Designed for style, comfort, and everyday value, this item includes a premium finish and easy everyday functionality.`,
        colors: ['Black', 'White', 'Gold', 'Brown']
    };
}

function generateAutoDescription(product) {
    const category = (product.category || "").toLowerCase();
    const name = product.name;

    // Define templates for categories
    const templates = {
        'accessories': `Elevate your everyday style with the ${name}. Crafted with premium materials to ensure durability and a sleek finish that complements your unique look.`,
        'skincare': `Discover the soothing benefits of ${name}. Formulated to provide gentle care, this product is designed to enhance your natural radiance and keep your skin feeling refreshed.`,
        'bags': `Designed for both utility and fashion, the ${name} offers ample storage with a sophisticated aesthetic. Perfect for any occasion, whether you are on the go or attending an event.`,
        'fashion': `Experience unmatched comfort with our ${name}. Made with breathable, high-quality fabric, it provides the perfect fit for a stylish and confident appearance.`,
        'machine': `The ${name} is engineered for efficiency and performance. A must-have tool for your home that combines modern functionality with user-friendly operation.`
    };

    // Return the specific template, or a generic one if category isn't matched
    return templates[category] || `The ${name} is a high-quality product from Winest Collection, specifically selected to meet your needs for style, quality, and reliability.`;
}

if (window.location.pathname.toLowerCase().endsWith('more-items.html')) {
        window.addEventListener('DOMContentLoaded', async () => {
            await initializeGlobalProductsEngine();
            products = Array.isArray(products) && products.length ? products : [...defaultProductsDataset];
            currentCategoryFilter = 'all';
            currentSearchQuery = '';
            currentPage = 1;
            activeFilteredProducts = [...products];
            renderProducts();
            updateCartUI();
            updateFavoritesUI();
        });
    }

    if (window.location.pathname.toLowerCase().endsWith('product.html')) {
    window.addEventListener('DOMContentLoaded', () => {
        // 1. Read target URL query product identifier token
        const urlParametersTracker = new URLSearchParams(window.location.search);
        const routeProductUrlId = parseInt(urlParametersTracker.get('id'));

        // 2. De-serialize inventory
        const globalCachedProductsSnapshot = localStorage.getItem('winest_cached_products_snapshot');
        if (globalCachedProductsSnapshot) {
            const totalInventoryArray = JSON.parse(globalCachedProductsSnapshot);
            currentTargetProductProfile = totalInventoryArray.find(item => item.id === routeProductUrlId);
        }

        // 3. Fallback for item cards that do not yet exist in the catalog snapshot
        if (!currentTargetProductProfile) {
            currentTargetProductProfile = buildFallbackProductFromQuery();
        }

        // 4. Populate the UI
        if (currentTargetProductProfile) {
            hydrateProductSpecificDetailsViewDOM();
        } else {
            const titleEl = document.getElementById('meta-product-title');
            if (titleEl) titleEl.innerText = "Product Profile Not Found";
        }
    });
}

function renderTrackingUI(order) {
    const status = order.status || 0;
    return `
        <div class="progress-container">
            <div class="step ${status >= 0 ? 'active' : ''}"></div>
            <div class="step ${status >= 1 ? 'active' : ''}"></div>
            <div class="step ${status >= 2 ? 'active' : ''}"></div>
        </div>
        <p>Tracking #: ${order.trackingNumber}</p>
    `;
}

const trackingNumber = 'WST-' + Math.floor(Math.random() * 1000000);
// Save this trackingNumber into the order object in localStorage

function toggleContent() {
    const textContainer = document.getElementById("seo-text");
    const toggleButton = document.getElementById("toggle-btn");

    if (textContainer.classList.contains("collapsed")) {
        textContainer.classList.remove("collapsed");
        toggleButton.textContent = "Show Less";
    } else {
        textContainer.classList.add("collapsed");
        toggleButton.textContent = "Show More";
    }
}

const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-btn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function applySidebarState(open) {
  if (!sidebar) return;
  sidebar.classList.toggle('active', open);
  if (overlay) overlay.classList.toggle('active', open);
  localStorage.setItem('winest_sidebar_open', String(open));
}

if (sidebar) {
  localStorage.setItem('winest_sidebar_open', 'false');
  applySidebarState(false);
}

if (menuBtn && sidebar && overlay) {
  menuBtn.addEventListener('click', () => {
    const isOpen = !sidebar.classList.contains('active');
    applySidebarState(isOpen);
  });
}

if (closeBtn && sidebar && overlay) {
  closeBtn.addEventListener('click', () => {
    applySidebarState(false);
  });
}

if (overlay && sidebar) {
  overlay.addEventListener('click', () => {
    applySidebarState(false);
  });
}

document.addEventListener('click', (event) => {
  const liveSidebar = document.getElementById('sidebar');
  const liveMenuButton = document.getElementById('menu-btn') || document.querySelector('.menu-btn');
  const liveOverlay = document.getElementById('overlay');

  if (!liveSidebar || !liveSidebar.classList.contains('active')) return;

  const clickInsideSidebar = liveSidebar.contains(event.target);
  const clickOnMenuButton = event.target.closest('#menu-btn') || event.target.closest('.menu-btn');
  const clickOnOverlay = event.target.closest('#overlay');

  if (!clickInsideSidebar && !clickOnMenuButton && !clickOnOverlay) {
    applySidebarState(false);
  }
});