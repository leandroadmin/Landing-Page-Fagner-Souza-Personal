// Fagner Souza Personal Studio - Interactions (Dark Neon Tech)

document.addEventListener('DOMContentLoaded', () => {
    
    // Configuração do ScrollReveal
    const sr = ScrollReveal({
        origin: 'bottom',
        distance: '60px',
        duration: 1000,
        delay: 200,
        reset: false // Para que a animação aconteça apenas uma vez
    });

    // Revelar do Topo (Fade In/Up)
    sr.reveal('.reveal-up', {
        interval: 100
    });

    // Revelar da Esquerda (Hero e Textos principais)
    sr.reveal('.reveal-left', {
        origin: 'left',
        distance: '80px',
        interval: 150
    });

    // Revelar da Direita (Imagens e Elementos visuais)
    sr.reveal('.reveal-right', {
        origin: 'right',
        distance: '80px',
        interval: 150
    });

    // Efeito magnético nos Botões Neon
    const magneticButtons = document.querySelectorAll('.btn--neon-green, .play-button');
    
    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Reduzida a intensidade para manter a sobriedade
            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0px, 0px)`;
        });
    });

    // Header Background na rolagem (Glass effect aprimorado)
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(5, 8, 12, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0, 229, 255, 0.1)';
            header.style.padding = '0.8rem 0';
        } else {
            header.style.background = 'rgba(5, 8, 12, 0.7)';
            header.style.boxShadow = 'none';
            header.style.padding = '1rem 0';
        }
    });

    // Smooth Scroll para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Ano dinâmico no Footer
    const yearSpan = document.getElementById('year');
    if(yearSpan) {
        yearSpan.innerText = new Date().getFullYear();
    }
});

// Lightbox functionality
window.openLightbox = function(src) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = src;
    lightbox.style.display = 'flex';
    
    // Trigger fade in animation
    setTimeout(() => {
        lightbox.classList.add('show');
    }, 10);
};

window.closeLightbox = function(event) {
    // Prevent close if user clicks directly on the image
    if(event && event.target.id === 'lightbox-img') return;
    
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('show');
    
    // Wait for animation to finish before hiding
    setTimeout(() => {
        lightbox.style.display = 'none';
        document.getElementById('lightbox-img').src = '';
    }, 300);
};
