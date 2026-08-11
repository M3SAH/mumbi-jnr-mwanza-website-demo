/**
 * Mumbi Jnr Mwanza - Properties for Sale
 * Vanilla JS functionality
 */

// ==========================================
// Property Data (Based strictly on provided info)
// ==========================================
const propertiesData = [
    {
        id: 1,
        type: 'plot',
        typeLabel: 'Plot',
        location: 'kasisi',
        locationLabel: 'Kasisi Airport Area',
        priceLabel: 'K75,000',
        priceValue: 75000,
        title: '50 × 50 Plot',
        size: '50 × 50',
        image: 'https://images.unsplash.com/photo-1511452885600-a3d2c9148a31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Demo Land Image
        description: 'Prime 50 × 50 plot located approximately 16 km from the international airport. Title available with mother title.',
        features: [
            'Approximately 16 km from international airport',
            'Power lines nearby',
            'Title available (mother title)'
        ],
        paymentInfo: 'Installment payment arrangement mentioned by seller. Ask the seller for the exact payment terms.'
    },
    {
        id: 2,
        type: 'land',
        typeLabel: 'Customary Land',
        location: 'chinkuli',
        locationLabel: 'Kasisi Airport / Chinkuli Area',
        priceLabel: 'K270,000',
        priceValue: 270000,
        title: '6.4+ Acres Land',
        size: '6.4+ Acres',
        image: 'https://images.unsplash.com/photo-1625904835711-0988de47a828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Demo Large Acreage Image
        description: 'Large 6.4+ acres customary land situated in a developing area. Highly versatile property suitable for various business ventures including piggery or poultry farming.',
        features: [
            'Approx. 700 metres from the main road',
            'Approx. 2 km from the tarred road',
            'Borehole available',
            '2 small shops on site',
            'ZESCO power line nearby',
            'Suitable for business (piggery, poultry)'
        ],
        paymentInfo: 'Contact seller for payment details.'
    }
    // Note: Houses/Other properties can be added here following the same structure.
];

// ==========================================
// DOM Elements
// ==========================================
const propertiesGrid = document.getElementById('properties-grid');
const filterType = document.getElementById('filter-type');
const filterLocation = document.getElementById('filter-location');
const filterPrice = document.getElementById('filter-price');
const btnSearch = document.getElementById('btn-search');
const modal = document.getElementById('propertyModal');
const closeModalBtn = document.getElementById('closeModal');
const modalBody = document.getElementById('modalBody');

// ==========================================
// Render Functions
// ==========================================

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('year').textContent = new Date().getFullYear();
    renderProperties(propertiesData);
});

// Render Property Cards
function renderProperties(properties) {
    propertiesGrid.innerHTML = '';
    
    if (properties.length === 0) {
        propertiesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No properties found matching your criteria.</p>';
        return;
    }

    properties.forEach(prop => {
        const card = document.createElement('div');
        card.className = 'property-card';
        card.innerHTML = `
            <div class="property-img-wrapper">
                <span class="badge">Recently Added</span>
                <img src="${prop.image}" alt="${prop.title}">
            </div>
            <div class="property-info">
                <div class="property-price">${prop.priceLabel}</div>
                <h3 class="property-title">${prop.title}</h3>
                <div class="property-meta">
                    <div class="meta-item">
                        <span class="material-symbols-outlined">pin_drop</span>
                        ${prop.locationLabel}
                    </div>
                    <div class="meta-item">
                        <span class="material-symbols-outlined">aspect_ratio</span>
                        ${prop.size}
                    </div>
                </div>
                <div class="property-actions">
                    <button class="btn btn-outline w-full" onclick="openPropertyModal(${prop.id})">View Details</button>
                    <a href="https://wa.me/260969595066?text=I'm interested in the ${prop.title} (${prop.priceLabel})" target="_blank" class="btn btn-primary">
                        <span class="material-symbols-outlined">chat</span>
                    </a>
                </div>
            </div>
        `;
        propertiesGrid.appendChild(card);
    });
}

// ==========================================
// Filter Logic
// ==========================================
btnSearch.addEventListener('click', () => {
    const typeVal = filterType.value;
    const locVal = filterLocation.value;
    const priceVal = filterPrice.value;

    const filtered = propertiesData.filter(prop => {
        // Type match
        const matchType = typeVal === 'all' || prop.type === typeVal || (typeVal === 'house' && prop.type !== 'land' && prop.type !== 'plot'); // specific fallback for demo
        
        // Location match
        let matchLoc = locVal === 'all';
        if (locVal === 'kasisi' && prop.location.includes('kasisi')) matchLoc = true;
        if (locVal === 'chinkuli' && prop.location.includes('chinkuli')) matchLoc = true;
        if (locVal === 'other' && !prop.location.includes('kasisi') && !prop.location.includes('chinkuli')) matchLoc = true;

        // Price match
        let matchPrice = true;
        if (priceVal === 'low') matchPrice = prop.priceValue < 100000;
        if (priceVal === 'medium') matchPrice = prop.priceValue >= 100000 && prop.priceValue <= 300000;
        if (priceVal === 'high') matchPrice = prop.priceValue > 300000;

        return matchType && matchLoc && matchPrice;
    });

    renderProperties(filtered);
    
    // Smooth scroll to results
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
});

// ==========================================
// Modal Logic
// ==========================================
window.openPropertyModal = function(id) {
    const prop = propertiesData.find(p => p.id === id);
    if (!prop) return;

    let featuresHtml = prop.features.map(f => `<li><span class="material-symbols-outlined">check_circle</span> ${f}</li>`).join('');

    modalBody.innerHTML = `
        <div class="modal-body-content">
            <img src="${prop.image}" alt="${prop.title}" class="modal-img">
            <div class="modal-info">
                <div class="modal-header">
                    <div>
                        <h2>${prop.title}</h2>
                        <p style="color: #64748b; display: flex; align-items: center; gap: 0.25rem; margin-top: 0.5rem;">
                            <span class="material-symbols-outlined" style="font-size: 1rem;">pin_drop</span> ${prop.locationLabel}
                        </p>
                    </div>
                    <div class="modal-price">${prop.priceLabel}</div>
                </div>
                
                <p>${prop.description}</p>
                
                <div class="modal-features">
                    <h3>Key Features</h3>
                    <ul style="margin-top: 1rem;">
                        ${featuresHtml}
                        <li><span class="material-symbols-outlined">aspect_ratio</span> Size: ${prop.size}</li>
                        <li><span class="material-symbols-outlined">category</span> Type: ${prop.typeLabel}</li>
                    </ul>
                </div>
                
                <div class="modal-notice">
                    <strong>Payment Information:</strong> ${prop.paymentInfo}
                </div>
                
                <div style="display: flex; gap: 1rem; margin-top: 2rem;">
                    <a href="tel:0969595066" class="btn btn-outline" style="flex: 1;">Call Seller</a>
                    <a href="https://wa.me/260969595066?text=I'm interested in the ${prop.title} (${prop.priceLabel})" target="_blank" class="btn btn-primary" style="flex: 1;">WhatsApp Seller</a>
                </div>
            </div>
        </div>
    `;

    modal.showModal();
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

closeModalBtn.addEventListener('click', () => {
    modal.close();
    document.body.style.overflow = '';
});

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    const dialogDimensions = modal.getBoundingClientRect();
    if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
    ) {
        modal.close();
        document.body.style.overflow = '';
    }
});

// ==========================================
// UI Interactions (Nav, Menu, Form)
// ==========================================

// Sticky Navbar Background
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// Contact Form Simulation
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    alert(`Thank you, ${name}! Your enquiry has been received. (Note: This is a demo. Please use WhatsApp or Call for direct contact).`);
    e.target.reset();
});