/**
 * ============================================
 * JR BURGUER - CARDÁPIO DIGITAL (JavaScript)
 * ============================================
 * Funcionalidades:
 * - Renderização dinâmica dos produtos
 * - Sistema de carrinho completo
 * - Cálculo automático de totais
 * - Integração com WhatsApp
 * - Persistência no localStorage
 */

// ============================================
// DADOS DOS PRODUTOS
// ============================================

const products = [
    {
        id: 1,
        name: 'JR Burguer',
        description: 'Pão, molho caseiro, hambúrguer 200g e queijo cheddar.',
        price: 20.00,
        image: 'images/jr-burguer.jpg'
    },
    {
        id: 2,
        name: 'JR Salada',
        description: 'Pão, molho caseiro, hambúrguer 200g, queijo cheddar, alface americana e tomate.',
        price: 25.00,
        image: 'images/jr-salada.jpg'
    },
    {
        id: 3,
        name: 'JR Bacon',
        description: 'Pão, molho caseiro, hambúrguer 200g, queijo cheddar, bacon, alface americana e tomate.',
        price: 30.00,
        image: 'images/jr-bacon.jpg',
        featured: true  // Destaque no card
    },
    {
        id: 4,
        name: 'JR Duplo',
        description: 'Pão, molho caseiro, hambúrguer duplo (400g), queijo cheddar, alface americana e tomate.',
        price: 40.00,
        image: 'images/jr-duplo.jpg'
    }
];

// ============================================
// ESTADO DO CARRINHO
// ============================================

// Carrega o carrinho do localStorage ou inicia vazio
let cart = JSON.parse(localStorage.getItem('jrburguer_cart')) || [];

// ============================================
// FUNÇÕES DE RENDERIZAÇÃO
// ============================================

/**
 * Renderiza todos os cards de produtos na página
 * Cria dinamicamente os elementos HTML para cada hambúrguer
 */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    
    // Gera o HTML de cada card e junta tudo
    grid.innerHTML = products.map(product => `
        <article class="product-card ${product.featured ? 'featured' : ''}" data-id="${product.id}">
            <div class="product-image-wrapper">
                <img 
                    src="${product.image}" 
                    alt="${product.name} - ${product.description}" 
                    class="product-image"
                    loading="lazy"
                >
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price-row">
                    <span class="product-price">
                        R$ ${formatPrice(product.price)}
                    </span>
                </div>
                <button class="add-btn" onclick="addToCart(${product.id})">
                    ➕ Adicionar ao carrinho
                </button>
            </div>
        </article>
    `).join('');
}

/**
 * Renderiza os itens do carrinho no painel lateral
 * Mostra a lista com controles de quantidade e botão de remover
 */
function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const totalPriceEl = document.getElementById('totalPrice');
    const cartCount = document.getElementById('cartCount');
    const whatsappBtn = document.getElementById('whatsappBtn');
    
    // Atualiza o badge do carrinho
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Se o carrinho estiver vazio, mostra mensagem
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">🛒<br>Seu carrinho está vazio</p>';
        totalPriceEl.textContent = 'R$ 0,00';
        whatsappBtn.disabled = true;
        return;
    }
    
    // Renderiza cada item do carrinho
    cartItems.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        const itemTotal = product.price * item.quantity;
        
        return `
            <div class="cart-item">
                <img src="${product.image}" alt="${product.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">R$ ${formatPrice(itemTotal)}</div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="qty-value">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})" title="Remover item">
                    🗑️
                </button>
            </div>
        `;
    }).join('');
    
    // Calcula e exibe o total
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    
    totalPriceEl.textContent = `R$ ${formatPrice(total)}`;
    whatsappBtn.disabled = false;
}

// ============================================
// FUNÇÕES DO CARRINHO
// ============================================

/**
 * Adiciona um produto ao carrinho
 * Se já existir, aumenta a quantidade
 * @param {number} productId - ID do produto
 */
function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // Se já existe, aumenta a quantidade
        existingItem.quantity += 1;
    } else {
        // Se não existe, adiciona novo item
        cart.push({ id: productId, quantity: 1 });
    }
    
    saveCart();
    renderCart();
    
    // Feedback visual ao adicionar
    showAddFeedback();
}

/**
 * Atualiza a quantidade de um item no carrinho
 * @param {number} productId - ID do produto
 * @param {number} change - +1 para aumentar, -1 para diminuir
 */
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    
    if (!item) return;
    
    item.quantity += change;
    
    // Se a quantidade chegar a 0, remove o item
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    renderCart();
}

/**
 * Remove completamente um item do carrinho
 * @param {number} productId - ID do produto
 */
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

/**
 * Salva o carrinho no localStorage para persistência
 * O carrinho não se perde ao atualizar a página
 */
function saveCart() {
    localStorage.setItem('jrburguer_cart', JSON.stringify(cart));
}

// ============================================
// CONTROLE DO PAINEL DO CARRINHO
// ============================================

/**
 * Abre/fecha o painel lateral do carrinho
 * Controla a classe 'active' no overlay e no painel
 */
function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    const panel = document.getElementById('cartPanel');
    
    overlay.classList.toggle('active');
    panel.classList.toggle('active');
    
    // Impede o scroll da página quando o carrinho está aberto
    document.body.style.overflow = panel.classList.contains('active') ? 'hidden' : '';
}

// ============================================
// INTEGRAÇÃO COM WHATSAPP
// ============================================

/**
 * Gera e envia o pedido via WhatsApp
 * Formata a mensagem com todos os itens e abre o link do WhatsApp
 */
function sendOrder() {
    if (cart.length === 0) return;
    
    const phoneNumber = '5542999513216';
    
    // Monta a mensagem
    let message = '*Olá, quero fazer um pedido:*\n\n';
    
    // Lista cada item do carrinho
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        const itemTotal = product.price * item.quantity;
        message += `• *${item.quantity}x* ${product.name} — R$ ${formatPrice(itemTotal)}\n`;
    });
    
    // Calcula o total geral
    const total = cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product.price * item.quantity);
    }, 0);
    
    message += `\n*Total: R$ ${formatPrice(total)}*\n\n`;
    message += `_Pedido via JR Burguer Cardápio Digital_`;
    
    // Codifica a mensagem para URL
    const encodedMessage = encodeURIComponent(message);
    
    // Cria o link do WhatsApp (funciona em mobile e desktop)
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Abre em nova aba
    window.open(whatsappURL, '_blank');
}

// ============================================
// UTILITÁRIOS
// ============================================

/**
 * Formata o preço no padrão brasileiro
 * Ex: 20.00 -> "20,00"
 * @param {number} price - Valor a ser formatado
 * @returns {string} Valor formatado
 */
function formatPrice(price) {
    return price.toFixed(2).replace('.', ',');
}

/**
 * Mostra feedback visual ao adicionar item ao carrinho
 * Anima o botão do carrinho brevemente
 */
function showAddFeedback() {
    const cartBtn = document.getElementById('cartButton');
    cartBtn.style.transform = 'scale(1.2)';
    cartBtn.style.boxShadow = '0 0 30px rgba(255, 107, 0, 0.8)';
    
    setTimeout(() => {
        cartBtn.style.transform = '';
        cartBtn.style.boxShadow = '';
    }, 300);
}

// ============================================
// INICIALIZAÇÃO
// ============================================

// Executa quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();  // Renderiza os cards de produtos
    renderCart();      // Renderiza o estado atual do carrinho
});
