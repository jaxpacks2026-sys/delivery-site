const API_URL = 'https://script.google.com/macros/s/AKfycbxUDkDPyLClmLBbyqBUBsaOqFX7B5CJqu9bWR2mKIW6b1r_e_qyLJ7pJApvn8-KisUk/exec';

// --- Page Views ---
const homeView = document.getElementById('home-view');
const collectionView = document.getElementById('collection-view');
const infoView = document.getElementById('info-view');
const allViews = [homeView, collectionView, infoView];

// --- Buttons ---
const viewCollectionBtn = document.getElementById('view-collection-btn');
const viewInfoBtn = document.getElementById('view-info-btn');
const backBtns = document.querySelectorAll('.back-btn');

// --- Content Containers ---
const productsContainer = document.getElementById('products-container');
const sloganContainer = document.getElementById('site-slogan');
const infoContentContainer = document.getElementById('info-content');


// --- Main Function ---
document.addEventListener('DOMContentLoaded', () => {
    fetchData();
    setupEventListeners();
});

function switchView(viewToShow) {
    allViews.forEach(view => view.classList.add('hidden'));
    viewToShow.classList.remove('hidden');
    window.scrollTo(0, 0); // Scroll to top on view change
}

function setupEventListeners() {
    viewCollectionBtn.addEventListener('click', () => switchView(collectionView));
    viewInfoBtn.addEventListener('click', () => switchView(infoView));
    backBtns.forEach(btn => btn.addEventListener('click', () => switchView(homeView)));
}

function fetchData() {
    const urlWithCacheBuster = API_URL + '?t=' + new Date().getTime();
    
    fetch(urlWithCacheBuster)
        .then(response => response.ok ? response.json() : Promise.reject('Network response was not ok'))
        .then(data => {
            renderProducts(data.products);
            renderSiteInfo(data.site);
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            productsContainer.innerHTML = '<p style="text-align: center; color: red;">Could not load website data. Please try again later.</p>';
        });
}

function renderProducts(products) {
    if (!products || products.length === 0) {
        productsContainer.innerHTML = '<p>No products found.</p>';
        return;
    }
    productsContainer.innerHTML = ''; // Clear loader
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const cleanPrice = String(product.price).replace(/\$/g, '');
        card.innerHTML = `
            <div class="product-image-wrapper"><img src="${product.image}" alt="${product.name}" loading="lazy"></div>
            <div class="product-card-content">
                <h3>${product.name}</h3>
                <p class="price">$${cleanPrice}</p>
                <p class="description">${product.description}</p>
                <span class="meta">${product.meta}</span>
            </div>
        `;
        productsContainer.appendChild(card);
    });
}

function renderSiteInfo(siteInfo) {
    // --- All key info is now hard-coded for performance and professional presentation ---
    const phoneNumber = '(585) 269-2300';
    
    const phoneIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>`;
    const mapIconSVG = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>`;

    let slogan = '';
    let deliveryNotes = ''; 

    if (siteInfo && siteInfo.length > 0) {
        const info = siteInfo[0];
        slogan = info.slogan || '';
        deliveryNotes = info.delivery_info || '';
    }

    if (sloganContainer) {
        sloganContainer.textContent = slogan;
    }

    infoContentContainer.innerHTML = `
        <div class="info-block">
            <div class="info-icon">${phoneIconSVG}</div>
            <div class="info-text">
                <h4>How to Order</h4>
                <p>To place an order or for any inquiries, please send a text message directly to:</p>
                <p class="phone-number">${phoneNumber}</p>
            </div>
        </div>

        <div class="info-block">
            <div class="info-icon">${mapIconSVG}</div>
            <div class="info-text">
                <h4>Travel Gratuity</h4>
                <p>Fees are based on the travel time from our central dispatch location.</p>
            </div>
        </div>

        <div class="delivery-grid">
            <div class="zone-card">
                <h5>Local Zone</h5>
                <p class="zone-time">Within 15 Minutes</p>
                <p class="zone-price">FREE</p>
            </div>
            <div class="zone-card">
                <h5>Standard Zone</h5>
                <p class="zone-time">15 – 20 Minutes</p>
                <p class="zone-price">$5</p>
            </div>
            <div class="zone-card">
                <h5>Extended Zone</h5>
                <p class="zone-time">20 – 30 Minutes</p>
                <p class="zone-price">$10</p>
            </div>
            <div class="zone-card special">
                <h5>Regional Zone</h5>
                <p class="zone-time">30+ Minutes</p>
                <p class="zone-price">Text Us</p>
            </div>
        </div>
        
        <p class="info-footer"><em>${deliveryNotes}</em></p>
    `;
}