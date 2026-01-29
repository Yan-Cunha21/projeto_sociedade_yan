let cart = {};

const orderContent = document.getElementById('orderContent');
const totalPriceElement = document.getElementById('totalPrice');
const btnFinalize = document.getElementById('btnFinalize');

function updateQuantityDisplay(name) {
    const quantityElement = document.querySelector(`.item-quantity[data-name="${name}"]`);
    if (quantityElement) {
        const quantity = cart[name] ? cart[name].quantity : 0;
        quantityElement.textContent = quantity;
    }
}

function addToCart(name, price) {
    if (cart[name]) {
        cart[name].quantity += 1;
    } else {
        cart[name] = {
            price: parseFloat(price),
            quantity: 1
        };
    }
    updateCart();
    updateQuantityDisplay(name);
    
    const btn = document.querySelector(`[data-name="${name}"].btn-add`);
    btn.style.transform = 'scale(1.3)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(name) {
    if (cart[name]) {
        cart[name].quantity -= 1;
        
        if (cart[name].quantity <= 0) {
            delete cart[name];
        }
        
        updateCart();
        updateQuantityDisplay(name);
        
        const btn = document.querySelector(`[data-name="${name}"].btn-remove`);
        btn.style.transform = 'scale(1.3)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 200);
    }
}

function updateCart() {
    orderContent.innerHTML = '';
    
    if (Object.keys(cart).length === 0) {
        orderContent.innerHTML = '<p class="empty-cart">Seu carrinho está vazio</p>';
        totalPriceElement.textContent = 'R$ 0,00';
        btnFinalize.disabled = true;
        return;
    }
    
    let total = 0;
    
    for (const [name, item] of Object.entries(cart)) {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-name">${name}</div>
            <div class="cart-item-details">
                <span class="cart-item-quantity">${item.quantity}x</span>
                <span class="cart-item-price">R$ ${itemTotal.toFixed(2).replace('.', ',')}</span>
            </div>
        `;
        
        orderContent.appendChild(cartItem);
    }
    
    totalPriceElement.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    btnFinalize.disabled = false;
}

function finalizeOrder() {
    if (Object.keys(cart).length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    
    let message = '*Novo Pedido - Salgados da Alessandra*%0A%0A';
    
    for (const [name, item] of Object.entries(cart)) {
        const itemTotal = item.price * item.quantity;
        message += `${name}: ${item.quantity}x - R$ ${itemTotal.toFixed(2).replace('.', ',')}%0A`;
    }
    
    const total = Object.values(cart).reduce((sum, item) => sum + (item.price * item.quantity), 0);
    message += `%0A*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;
    
    const whatsappNumber = '5527999791918';
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    setTimeout(() => {
        if (confirm('Pedido enviado! Deseja limpar o carrinho?')) {
            cart = {};
            updateCart();
            document.querySelectorAll('.item-quantity').forEach(el => {
                el.textContent = '0';
            });
            saveCart();
        }
    }, 1000);
}

document.querySelectorAll('.btn-add').forEach(button => {
    button.addEventListener('click', function() {
        const name = this.getAttribute('data-name');
        const price = this.getAttribute('data-price');
        addToCart(name, price);
    });
});

document.querySelectorAll('.btn-remove').forEach(button => {
    button.addEventListener('click', function() {
        const name = this.getAttribute('data-name');
        removeFromCart(name);
    });
});

ddEventListener('click', finalizeOrder);

function saveCart() {
    localStorage.setItem('salgadosCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('salgadosCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
        for (const name in cart) {
            updateQuantityDisplay(name);
        }
    }
}

const originalAddToCart = addToCart;
addToCart = function(name, price) {
    originalAddToCart(name, price);
    saveCart();
};

const originalRemoveFromCart = removeFromCart;
removeFromCart = function(name) {
    originalRemoveFromCart(name);
    saveCart();
};

loadCart();