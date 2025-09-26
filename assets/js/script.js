// Nhuresom - Professional Violin Website
// Enhanced with Bootstrap 5 and AOS animations

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Spy scroll functionality
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        const headerHeight = document.querySelector('.navbar').offsetHeight;
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // Add active class styles
    const style = document.createElement('style');
    style.textContent = `
        .navbar-nav .nav-link.active {
            color: var(--primary-color) !important;
            font-weight: 600;
        }
        .navbar-nav .nav-link.active::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(style);

    // Call spy scroll on page load
    updateActiveNavLink();

    // Navbar background change on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Back to top button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    document.body.appendChild(backToTopBtn);

    // Show/hide back to top button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // Back to top functionality
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Contact form handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = window.SecurityManager.sanitizeInput(formData.get('name'), 'name');
            const email = window.SecurityManager.sanitizeInput(formData.get('email'), 'email');
            const phone = window.SecurityManager.sanitizeInput(formData.get('phone'), 'phone');
            const interest = window.SecurityManager.sanitizeInput(formData.get('interest'), 'text');
            const message = window.SecurityManager.sanitizeInput(formData.get('message'), 'message');
            
            // Validar inputs
            const nameValidation = window.SecurityManager.validateInput(name, 'name');
            const emailValidation = window.SecurityManager.validateInput(email, 'email');
            const phoneValidation = window.SecurityManager.validateInput(phone, 'phone');
            
            if (!nameValidation.isValid) {
                showNotification('Nome inválido: ' + nameValidation.errors.join(', '), 'error');
                return;
            }
            
            if (!emailValidation.isValid) {
                showNotification('Email inválido: ' + emailValidation.errors.join(', '), 'error');
                return;
            }
            
            if (!phoneValidation.isValid) {
                showNotification('Telefone inválido: ' + phoneValidation.errors.join(', '), 'error');
                return;
            }
            
            // Verificar rate limiting
            const clientId = window.location.hostname + '_contact';
            if (window.SecurityManager.isRateLimited(clientId, 3, 5 * 60 * 1000)) {
                showNotification('Muitas tentativas de envio. Tente novamente em 5 minutos.', 'error');
                return;
            }
            
            // Basic validation
            if (!name || !email || !interest || !message) {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Por favor, insira um email válido.', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                this.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }

    // Gallery modal functionality
    let galleryModal = null;
    
    // Initialize modal when DOM is ready
    const modalElement = document.getElementById('galleryModal');
    if (modalElement) {
        galleryModal = new bootstrap.Modal(modalElement, {
            backdrop: true,
            keyboard: true,
            focus: true
        });
    }
    
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function() {
            const imageNumber = this.getAttribute('data-image');
            const modalImage = modalElement.querySelector('.gallery-modal-image');
            
            // Update modal content based on image
            modalImage.innerHTML = `<i class="fas fa-music"></i>`;
            
            // Show modal
            if (galleryModal) {
                galleryModal.show();
            }
        });
    });

    // Fix modal close functionality - multiple approaches
    if (modalElement) {
        // Method 1: Direct event listener on close button
        const closeButton = modalElement.querySelector('.btn-close');
        if (closeButton) {
            closeButton.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                if (galleryModal) {
                    galleryModal.hide();
                }
            });
        }

        // Method 2: Bootstrap modal events
        modalElement.addEventListener('hide.bs.modal', function() {
            console.log('Modal is being hidden');
        });

        modalElement.addEventListener('hidden.bs.modal', function() {
            console.log('Modal is fully hidden');
        });

        // Method 3: Global click handler for close button
        document.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-close') || 
                e.target.closest('.btn-close') ||
                e.target.getAttribute('data-bs-dismiss') === 'modal') {
                e.preventDefault();
                e.stopPropagation();
                if (galleryModal) {
                    galleryModal.hide();
                }
            }
        });

        // Method 4: Escape key handler
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modalElement.classList.contains('show')) {
                if (galleryModal) {
                    galleryModal.hide();
                }
            }
        });
    }

    // Product card hover effects
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Team card hover effects
    document.querySelectorAll('.team-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Feature card hover effects
    document.querySelectorAll('.feature-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.violin-showcase');
        if (heroImage) {
            const rate = scrolled * -0.3;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });

    // Loading animation
    document.body.classList.add('loading');
    window.addEventListener('load', function() {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Close modals with Escape key
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal.show');
            openModals.forEach(modal => {
                const bsModal = bootstrap.Modal.getInstance(modal);
                if (bsModal) {
                    bsModal.hide();
                }
            });
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.product-card, .team-card, .feature-card, .gallery-item').forEach(el => {
        observer.observe(el);
    });

    // Counter animation for stats
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-item h4');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            const increment = target / 100;
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target + '+';
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current) + '+';
                }
            }, 20);
        });
    }

    // Trigger counter animation when stats section is visible
    const statsSection = document.querySelector('.stats-overlay');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    // Testimonials carousel auto-play
    const testimonialsCarousel = document.getElementById('testimonialsCarousel');
    if (testimonialsCarousel) {
        const carousel = new bootstrap.Carousel(testimonialsCarousel, {
            interval: 5000,
            wrap: true
        });
    }

    // Form validation enhancement
    const formInputs = document.querySelectorAll('.form-control, .form-select');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });

    // Social media links
    document.querySelectorAll('.social-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Redes sociais em breve!', 'info');
        });
    });

    // Admin login functionality
    const adminLoginForm = document.getElementById('adminLoginForm');
    if (adminLoginForm) {
        adminLoginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Sanitizar inputs
            const username = window.SecurityManager.sanitizeInput(document.getElementById('adminUsername').value, 'name');
            const password = document.getElementById('adminPassword').value;
            
            // Validar inputs
            const usernameValidation = window.SecurityManager.validateInput(username, 'name');
            if (!usernameValidation.isValid) {
                showNotification('Usuário inválido: ' + usernameValidation.errors.join(', '), 'error');
                return;
            }
            
            // Verificar rate limiting
            const clientId = window.location.hostname + '_' + username;
            if (window.SecurityManager.isRateLimited(clientId, 5, 15 * 60 * 1000)) {
                showNotification('Muitas tentativas de login. Tente novamente em 15 minutos.', 'error');
                return;
            }
            
            // Verificar se conta está bloqueada
            if (window.SecurityManager.isAccountLocked(clientId)) {
                showNotification('Conta temporariamente bloqueada. Tente novamente em 15 minutos.', 'error');
                return;
            }
            
            // Registrar tentativa de login
            const attempts = window.SecurityManager.trackLoginAttempt(clientId);
            if (attempts > 3) {
                showNotification(`Tentativa ${attempts} de 5. Conta será bloqueada após 5 tentativas.`, 'warning');
            }
            
            // Wait for Firebase to be ready
            const checkFirebase = setInterval(async () => {
                if (window.firebase) {
                    clearInterval(checkFirebase);
                    
                    try {
                        // Try Firebase authentication first
                        await window.firebase.signInWithEmailAndPassword(
                            window.firebase.auth, 
                            `${username}@nhuresom.com`, 
                            password
                        );
                        
                        // Store authentication
                        localStorage.setItem('adminLoggedIn', 'true');
                        
                        // Close modal
                        const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                        if (loginModal) {
                            loginModal.hide();
                        }
                        
                        // Redirect to admin panel
                        setTimeout(() => {
                            window.location.href = 'admin/admin.html';
                        }, 500);
                        
                        // Log de segurança
                        window.SecurityManager.logSecurityEvent('login_success', { username: username });
                        showNotification('Login realizado com sucesso!', 'success');
                    } catch (firebaseError) {
                        // Log de tentativa de login falhada
                        window.SecurityManager.logSecurityEvent('login_failed', { 
                            username: username, 
                            error: firebaseError.message 
                        });
                        
                        // Fallback to simple authentication
                        if (username === 'admin' && password === 'nhuresom2024') {
                            // Store authentication
                            localStorage.setItem('adminLoggedIn', 'true');
                            
                            // Close modal
                            const loginModal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
                            if (loginModal) {
                                loginModal.hide();
                            }
                            
                            // Redirect to admin panel
                            setTimeout(() => {
                                window.location.href = 'admin/admin.html';
                            }, 500);
                            
                            // Log de login bem-sucedido
                            window.SecurityManager.logSecurityEvent('login_success_fallback', { username: username });
                            showNotification('Login realizado com sucesso!', 'success');
                        } else {
                            // Log de tentativa de login falhada
                            window.SecurityManager.logSecurityEvent('login_failed_fallback', { username: username });
                            showNotification('Usuário ou senha incorretos!', 'error');
                        }
                    }
                }
            }, 100);
        });
    }

    // Performance optimization: Debounce scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Apply debouncing to scroll events
    const debouncedScrollHandler = debounce(() => {
        // Navbar background change
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
        
        // Back to top button visibility
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
        
        // Update active nav link (spy scroll)
        updateActiveNavLink();
    }, 10);

    window.addEventListener('scroll', debouncedScrollHandler);
});

// Utility Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const isRequired = field.hasAttribute('required');
    
    // Remove existing validation classes
    field.classList.remove('is-valid', 'is-invalid');
    
    // Check if field is required and empty
    if (isRequired && !value) {
        field.classList.add('is-invalid');
        return false;
    }
    
    // Email validation
    if (fieldType === 'email' && value && !isValidEmail(value)) {
        field.classList.add('is-invalid');
        return false;
    }
    
    // Phone validation (basic)
    if (fieldType === 'tel' && value && !/^[\d\s\-\+\(\)]+$/.test(value)) {
        field.classList.add('is-invalid');
        return false;
    }
    
    // If field has value and passes validation
    if (value) {
        field.classList.add('is-valid');
    }
    
    return true;
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="Fechar notificação">&times;</button>
        </div>
    `;
    
    // Add styles
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        info: '#17a2b8',
        warning: '#ffc107'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Export functions for global access
window.Nhuresom = {
    showNotification,
    isValidEmail,
    validateField
};