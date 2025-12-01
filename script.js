// Leon France Portfolio - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all interactive features
    initSmoothScrolling();
    initButtonEffects();
    initImageLoading();
    initPhotoDrag();
});

/**
 * Smooth scrolling for anchor links
 */
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Button ripple effect on click
 */
function initButtonEffects() {
    const buttons = document.querySelectorAll('.email-btn, .outline-btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            // Add ripple animation keyframes if not exists
            if (!document.querySelector('#ripple-style')) {
                const style = document.createElement('style');
                style.id = 'ripple-style';
                style.textContent = `
                    @keyframes ripple {
                        to {
                            transform: scale(2);
                            opacity: 0;
                        }
                    }
                `;
                document.head.appendChild(style);
            }
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/**
 * Progressive image loading with fade-in effect
 */
function initImageLoading() {
    const images = document.querySelectorAll('.profile-photo');
    
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.5s ease';
            
            img.addEventListener('load', function() {
                this.style.opacity = '1';
                this.classList.add('loaded');
            });
            
            img.addEventListener('error', function() {
                // Fallback to a placeholder if image fails to load
                this.src = 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
                        <rect fill="#e0e0e0" width="400" height="500"/>
                        <text fill="#999" font-family="Arial" font-size="20" text-anchor="middle" x="200" y="250">Photo</text>
                    </svg>
                `);
                this.style.opacity = '1';
            });
        }
    });
}

/**
 * Photo drag functionality - allows vertical repositioning
 */
function initPhotoDrag() {
    const photo = document.querySelector('.profile-photo');
    if (!photo) return;

    let isDragging = false;
    let startY = 0;
    let currentPosition = 50; // Start at center (50%)

    photo.addEventListener('mousedown', function(e) {
        isDragging = true;
        startY = e.clientY;
        photo.classList.add('dragging');
        e.preventDefault();
    });

    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;

        const deltaY = e.clientY - startY;
        const sensitivity = 0.3; // Adjust for smoother/faster movement
        
        // Calculate new position (invert direction for natural feel)
        let newPosition = currentPosition - (deltaY * sensitivity);
        
        // Clamp between 0% and 100%
        newPosition = Math.max(0, Math.min(100, newPosition));
        
        photo.style.objectPosition = `center ${newPosition}%`;
        
        // Update start position for continuous dragging
        startY = e.clientY;
        currentPosition = newPosition;
    });

    document.addEventListener('mouseup', function() {
        if (isDragging) {
            isDragging = false;
            photo.classList.remove('dragging');
        }
    });

    // Touch support for mobile devices
    photo.addEventListener('touchstart', function(e) {
        isDragging = true;
        startY = e.touches[0].clientY;
        photo.classList.add('dragging');
    }, { passive: true });

    document.addEventListener('touchmove', function(e) {
        if (!isDragging) return;

        const deltaY = e.touches[0].clientY - startY;
        const sensitivity = 0.3;
        
        let newPosition = currentPosition - (deltaY * sensitivity);
        newPosition = Math.max(0, Math.min(100, newPosition));
        
        photo.style.objectPosition = `center ${newPosition}%`;
        
        startY = e.touches[0].clientY;
        currentPosition = newPosition;
    }, { passive: true });

    document.addEventListener('touchend', function() {
        if (isDragging) {
            isDragging = false;
            photo.classList.remove('dragging');
        }
    });
}

/**
 * Social icon interaction enhancement
 */
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.15) translateY(-2px)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });
});

/**
 * Email button - Copy email to clipboard as fallback
 */
document.querySelector('.email-btn')?.addEventListener('click', function(e) {
    // Allow default mailto behavior, but also show a tooltip
    const email = 'leon@example.com';
    
    // Create tooltip
    const tooltip = document.createElement('div');
    tooltip.textContent = 'Opening email client...';
    tooltip.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #1a1a1a;
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        font-size: 14px;
        z-index: 1000;
        animation: fadeInUp 0.3s ease;
    `;
    
    document.body.appendChild(tooltip);
    
    setTimeout(() => {
        tooltip.style.animation = 'fadeIn 0.3s ease reverse';
        setTimeout(() => tooltip.remove(), 300);
    }, 2000);
});

// Console greeting
console.log('%c🎬 Leon France Portfolio', 'font-size: 20px; font-weight: bold; color: #1a1a1a;');
console.log('%cModel and Actor based in France', 'font-size: 14px; color: #666;');


