const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        if (!name || !email || !message) {
            showMessage('Por favor, preencha todos os campos.', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Por favor, insira um email válido.', 'error');
            return;
        }
        
        const whatsappMessage = `*Nova Mensagem de Contato*%0A%0A` +
                               `*Nome:* ${encodeURIComponent(name)}%0A` +
                               `*Email:* ${encodeURIComponent(email)}%0A` +
                               `*Mensagem:*%0A${encodeURIComponent(message)}`;
        
        const whatsappNumber = '5527999791918';
        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
        
        window.open(whatsappUrl, '_blank');
        
        showMessage('Mensagem enviada com sucesso! Você será redirecionado para o WhatsApp.', 'success');
        
        contactForm.reset();
    });
}


function showMessage(text, type) {
    const existingMessages = document.querySelectorAll('.success-message, .error-message');
    existingMessages.forEach(msg => msg.remove());
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'success' ? 'success-message' : 'error-message';
    messageDiv.textContent = text;
    
    const formWrapper = document.querySelector('.contact-form-wrapper');
    formWrapper.insertBefore(messageDiv, formWrapper.firstChild);
    
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');

if (nameInput && emailInput) {
    if (localStorage.getItem('contactName')) {
        nameInput.value = localStorage.getItem('contactName');
    }
    if (localStorage.getItem('contactEmail')) {
        emailInput.value = localStorage.getItem('contactEmail');
    }
    
    nameInput.addEventListener('blur', () => {
        localStorage.setItem('contactName', nameInput.value);
    });
    
    emailInput.addEventListener('blur', () => {
        localStorage.setItem('contactEmail', emailInput.value);
    });
}