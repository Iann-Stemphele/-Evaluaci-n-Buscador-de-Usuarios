const usersList = document.getElementById('usersList');
const searchInput = document.getElementById('searchInput');

let apiUsers = [];

// Renderizar usuarios desde la API
function renderUsers(list) {
    usersList.innerHTML = '';
    list.forEach(user => {
        const card = document.createElement('div');
        card.className = 'user-card';
        card.innerHTML = `
            <img src="https://randomuser.me/api/portraits/lego/${user.id % 10}.jpg" alt="${user.name}" class="user-img" />
            <div class="user-name">${user.name}</div>
            <div class="user-email">${user.email}</div>
        `;
        usersList.appendChild(card);
    });
    revealOnScroll();
}

// Buscador
searchInput.addEventListener('input', function() {
    const value = this.value.toLowerCase();
    const filtered = apiUsers.filter(u =>
        u.name.toLowerCase().includes(value) ||
        u.email.toLowerCase().includes(value)
    );
    renderUsers(filtered);
});

// Animación de aparición en scroll
function revealOnScroll() {
    const cards = document.querySelectorAll('.user-card');
    const reveal = () => {
        const trigger = window.innerHeight * 0.92;
        cards.forEach(card => {
            const top = card.getBoundingClientRect().top;
            if (top < trigger) {
                card.classList.add('visible');
            } else {
                card.classList.remove('visible');
            }
        });
    };
    window.addEventListener('scroll', reveal);
    reveal();
}

// Animación de fade para textos del header al hacer scroll
function fadeHeaderTextOnScroll() {
    const fadeEls = document.querySelectorAll('.fade-text');
    const trigger = window.innerHeight * 0.85;
    fadeEls.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < trigger) {
            el.style.opacity = 1;
            el.style.transform = 'translateY(0)';
        } else {
            el.style.opacity = 0;
            el.style.transform = 'translateY(24px)';
        }
    });
}
window.addEventListener('scroll', fadeHeaderTextOnScroll);
fadeHeaderTextOnScroll();

// Consumir la API y mostrar usuarios
fetch('https://jsonplaceholder.typicode.com/users')
    .then(res => res.json())
    .then(data => {
        apiUsers = data;
        renderUsers(apiUsers);
    })
    .catch(() => {
        usersList.innerHTML = '<div style="text-align:center;color:#b8a99a;">No se pudieron cargar los usuarios.</div>';
    });
window.addEventListener('scroll', fadeHeaderTextOnScroll);
fadeHeaderTextOnScroll();