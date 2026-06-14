// Produits de base
const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'smartphones',
        price: 1099,
        description: 'Dernier modèle avec caméra avancée',
        icon: '📱',
        rating: 4.8,
        reviews: 245
    },
    {
        id: 2,
        name: 'Samsung Galaxy S24',
        category: 'smartphones',
        price: 999,
        description: 'Écran AMOLED 120Hz',
        icon: '📱',
        rating: 4.7,
        reviews: 189
    },
    {
        id: 3,
        name: 'MacBook Pro 16"',
        category: 'laptops',
        price: 2499,
        description: 'M3 Max avec 36GB RAM',
        icon: '💻',
        rating: 4.9,
        reviews: 512
    },
    {
        id: 4,
        name: 'Dell XPS 15',
        category: 'laptops',
        price: 1799,
        description: 'Intel Core i7, RTX 4070',
        icon: '💻',
        rating: 4.6,
        reviews: 328
    },
    {
        id: 5,
        name: 'AirPods Pro',
        category: 'accessoires',
        price: 249,
        description: 'Réduction active du bruit',
        icon: '🎧',
        rating: 4.7,
        reviews: 1203
    },
    {
        id: 6,
        name: 'Samsung Buds 2',
        category: 'accessoires',
        price: 149,
        description: 'Son haute qualité',
        icon: '🎧',
        rating: 4.5,
        reviews: 876
    },
    {
        id: 7,
        name: 'iPad Air',
        category: 'smartphones',
        price: 599,
        description: 'Tablette 11" avec M1',
        icon: '📱',
        rating: 4.8,
        reviews: 432
    },
    {
        id: 8,
        name: 'Sony WH-1000XM5',
        category: 'accessoires',
        price: 399,
        description: 'Casque sans fil premium',
        icon: '🎧',
        rating: 4.9,
        reviews: 567
    }
];

// Panier
let cart = [];
let currentFilter = 'tous';

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    displayProducts(products);
});

// Afficher les produits
function displayProducts(productsToDisplay) {
    const produitGrid = document.getElementById('produits-grid');
    produitGrid.innerHTML = '';

    if (productsToDisplay.length === 0) {
        produitGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">Aucun produit trouvé</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = createProductCard(product);
        produitGrid.appendChild(productCard);
    });
}

// Créer une carte produit
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    const categoryClass = product.category === 'laptops' ? 'laptop' : 
                         product.category === 'accessoires' ? 'accessoire' : '';

    card.innerHTML = `
        <div class="product-image ${categoryClass}">
            ${product.icon}
        </div>
        <div class="product-info">
            <div class="product-name">${product.name}</div>
            <div class="product-category">${capitalizeCategory(product.category)}</div>
            <div class="product-description">${product.description}</div>
            <div class="product-rating">
                <span class="stars">${generateStars(product.rating)}</span>
                <span>(${product.reviews})</span>
            </div>
            <div class="product-price">${product.price} €</div>
            <button class="add-to-cart-btn" onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                Ajouter au panier
            </button>
        </div>
    `;

    return card;
}

// Générer les étoiles
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '★'.repeat(fullStars);
    if (hasHalfStar) stars += '½';
    return stars;
}

// Capitaliser la catégorie
function capitalizeCategory(category) {
    const categoryMap = {
        'smartphones': 'Smartphones',
        'laptops': 'Ordinateurs',
        'accessoires': 'Accessoires'
    };
    return categoryMap[category] || category;
}

// Filtrer par catégorie
function filterByCategory(category) {
    currentFilter = category;
    
    // Mettre à jour les boutons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filtrer les produits
    let filtered = products;
    if (category !== 'tous') {
        filtered = products.filter(p => p.category === category);
    }
    displayProducts(filtered);
}

// Chercher des produits
function filterProducts() {
    const searchInput = document.getElementById('search-input').value.toLowerCase();
    
    let filtered = products.filter(p => 
        p.name.toLowerCase().includes(searchInput) ||
        p.description.toLowerCase().includes(searchInput)
    );

    if (currentFilter !== 'tous') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }

    displayProducts(filtered);
}

// Ajouter au panier
function addToCart(productId, productName, productPrice) {
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    // Animation du bouton
    const btn = event.target;
    btn.textContent = '✓ Ajouté';
    btn.classList.add('added');
    setTimeout(() => {
        btn.textContent = 'Ajouter au panier';
        btn.classList.remove('added');
    }, 1500);

    updateCart();
    showNotification(`${productName} ajouté au panier!`);
}

// Mettre à jour le panier
function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const totalPrice = document.getElementById('total-price');

    // Nombre d'articles
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalQuantity;

    // Prix total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = total.toFixed(2) + ' €';

    // Afficher les articles
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Votre panier est vide</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price} € x ${item.quantity}</div>
            </div>
            <div class="cart-item-quantity">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Supprimer</button>
        </div>
    `).join('');
}

// Mettre à jour la quantité
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Supprimer du panier
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    showNotification('Article supprimé du panier');
}

// Basculer le panier
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');
    
    sidebar.classList.toggle('open');
    overlay.classList.toggle('active');
}

// Basculer la recherche
function toggleSearch() {
    const searchBar = document.getElementById('search-bar');
    searchBar.classList.toggle('active');
    
    if (searchBar.classList.contains('active')) {
        document.getElementById('search-input').focus();
    }
}

// Défiler vers les produits
function scrollToProduits() {
    document.getElementById('produits').scrollIntoView({ behavior: 'smooth' });
}

// Passer la commande
function checkout() {
    if (cart.length === 0) {
        alert('Votre panier est vide!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const summary = cart.map(item => `${item.name} x${item.quantity}`).join('\n');

    alert(`Merci pour votre commande!\n\nArticles:\n${summary}\n\nTotal: ${total.toFixed(2)} €\n\nVotre commande a été enregistrée.`);
    
    // Réinitialiser le panier
    cart = [];
    updateCart();
    toggleCart();
}

// Gérer le formulaire de contact
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    
    // Simuler l'envoi
    alert('Merci pour votre message! Nous vous recontacterons bientôt.');
    form.reset();
}

// Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
        z-index: 300;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Animations de notification
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
