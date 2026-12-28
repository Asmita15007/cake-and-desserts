let cart = [];
let total = 0;

document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.parentElement;
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        cart.push({ name, price });
        total += price;
        updateCart();
    });
});

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalEl = document.getElementById('total');
    const cartDiv = document.getElementById('cart');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} - $${item.price}`;
        cartItems.appendChild(li);
    });
    totalEl.textContent = total;
    cartDiv.style.display = cart.length > 0 ? 'block' : 'none';
}

document.getElementById('checkout-btn').addEventListener('click', () => {
    alert(`Order total: $${total}. We'll contact you soon!`);
    cart = [];
    total = 0;
    updateCart();
});

document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    alert('Message sent! Thank you.');
    e.target.reset();
});

document.getElementById('cta-btn').addEventListener('click', () => {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});