// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Membuat efek partikel di header
    const particlesContainer = document.getElementById('particles');
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Ukuran dan posisi acak
        const size = Math.random() * 4 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 15 + Math.random() * 20;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        
        particlesContainer.appendChild(particle);
    }
    
    // Animasi saat gambar dihover
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });
    
    // Efek parallax sederhana
    window.addEventListener('scroll', function() {
        const scrollPosition = window.pageYOffset;
        const header = document.querySelector('.header');
        
        header.style.backgroundPositionY = `${scrollPosition * 0.5}px`;
    });
});

// Menambahkan style untuk partikel
const style = document.createElement('style');
style.textContent = `
    .particle {
        position: absolute;
        background-color: rgba(0, 168, 255, 0.7);
        border-radius: 50%;
        pointer-events: none;
        animation: floatParticle linear infinite;
    }
    
    @keyframes floatParticle {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(calc(-50% + ${Math.random() * 100}px));
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);