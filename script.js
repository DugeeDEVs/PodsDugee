const searchInput = document.getElementById('search-input');
const cards = document.querySelectorAll('.box');
const feedback = document.getElementById('search-feedback');

if (searchInput && cards.length) {
    searchInput.addEventListener('input', () => {
        const term = searchInput.value.trim().toLowerCase();
        let visible = 0;

        cards.forEach((card) => {
            const text = `${card.innerText} ${card.dataset.search || ''}`.toLowerCase();
            const match = !term || text.includes(term);
            card.classList.toggle('hidden', !match);
            if (match) visible += 1;
        });

        if (!feedback) return;

        if (term && visible === 0) {
            feedback.innerHTML = 'Não encontrou o que deseja? <a href="https://wa.me/5511966175931?text=Ol%C3%A1%2C%20n%C3%A3o%20encontrei%20o%20pod%20que%20procuro.%20Pode%20me%20ajudar%3F" target="_blank" rel="noopener noreferrer">Chama a gente</a>';
            feedback.classList.add('active');
        } else if (term) {
            feedback.textContent = `${visible} resultado(s) encontrado(s).`;
            feedback.classList.add('active');
        } else {
            feedback.textContent = '';
            feedback.classList.remove('active');
        }
    });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');

function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
}

if (lightbox && lightboxImg) {
    document.querySelectorAll('.box img, .brand-main-img, .about img').forEach((img) => {
        img.addEventListener('click', (event) => {
            event.preventDefault();
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('show');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeLightbox();
    });
}
