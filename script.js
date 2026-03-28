// ===================================
// CUSTOM CURSOR
// ===================================

const customCursor = document.getElementById('customCursor');
const customCursorDot = document.getElementById('customCursorDot');

document.addEventListener('mousemove', (e) => {
    customCursor.style.left = e.clientX - 16 + 'px';
    customCursor.style.top = e.clientY - 16 + 'px';
    
    customCursorDot.style.left = e.clientX - 3 + 'px';
    customCursorDot.style.top = e.clientY - 3 + 'px';
});

// Cursor effects on interactive elements
const interactiveElements = document.querySelectorAll('a, button, .filter-btn, .project-card');
interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
        customCursor.style.transform = 'scale(1.5)';
        customCursor.style.borderColor = 'var(--secondary-color)';
    });
    
    element.addEventListener('mouseleave', () => {
        customCursor.style.transform = 'scale(1)';
        customCursor.style.borderColor = 'var(--primary-color)';
    });
});

// ===================================
// GEOMETRIC SHAPE ANIMATION
// ===================================

const particlesContainer = document.getElementById('particlesContainer');
const shapes = ['shape-square', 'shape-circle', 'shape-triangle'];
const shapeElements = [];

function createShapes() {
    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        const shapeType = shapes[Math.floor(Math.random() * shapes.length)];
        shape.className = `geometry-shape ${shapeType}`;
        
        // Random initial position
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        shape.style.left = `${x}%`;
        shape.style.top = `${y}%`;
        
        // Random rotation
        const rotation = Math.random() * 360;
        shape.style.transform = `rotate(${rotation}deg)`;
        
        particlesContainer.appendChild(shape);
        shapeElements.push({
            element: shape,
            x: x,
            y: y,
            rotation: rotation,
            vx: (Math.random() - 0.5) * 0.05,
            vy: (Math.random() - 0.5) * 0.05,
            vr: (Math.random() - 0.5) * 0.2
        });
    }
}

function animateShapes() {
    shapeElements.forEach(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.rotation += s.vr;
        
        // Bounce off edges
        if (s.x < -10 || s.x > 110) s.vx *= -1;
        if (s.y < -10 || s.y > 110) s.vy *= -1;
        
        s.element.style.left = `${s.x}%`;
        s.element.style.top = `${s.y}%`;
        s.element.style.transform = `rotate(${s.rotation}deg)`;
    });
    requestAnimationFrame(animateShapes);
}

// React to mouse
document.addEventListener('mousemove', (e) => {
    const mouseX = (e.clientX / window.innerWidth) * 100;
    const mouseY = (e.clientY / window.innerHeight) * 100;
    
    shapeElements.forEach(s => {
        const dx = mouseX - s.x;
        const dy = mouseY - s.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 20) {
            s.vx -= dx * 0.001;
            s.vy -= dy * 0.001;
        }
    });
});

createShapes();
animateShapes();

// ===================================
// NAVIGATION
// ===================================

const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
    
    // Add scrolled class to navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for nav links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===================================
// THEME TOGGLE (Dark/Light Mode)
// ===================================

const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ===================================
// SCROLL ANIMATIONS
// ===================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.project-card, .skill-category, .timeline-item, .footer-section').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(element);
});

// Animate progress bars on scroll
const progressBars = document.querySelectorAll('.progress-bar');
let animatedBars = new Set();

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !animatedBars.has(entry.target)) {
            const fill = entry.target.querySelector('.progress-fill');
            if (fill) {
                // Trigger animation by momentarily removing animation
                const width = fill.style.width;
                fill.style.animation = 'none';
                setTimeout(() => {
                    fill.style.animation = '';
                }, 10);
                animatedBars.add(entry.target);
            }
        }
    });
}, observerOptions);

progressBars.forEach(bar => progressObserver.observe(bar));

// ===================================
// PROJECT FILTERING
// ===================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterValue = button.getAttribute('data-filter');
        
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        // Filter projects
        projectCards.forEach((card, index) => {
            const category = card.getAttribute('data-category');
            
            if (filterValue === 'all' || category === filterValue) {
                card.classList.remove('hidden');
                // Re-trigger animation
                card.style.animation = 'none';
                card.offsetHeight; // Trigger reflow
                card.style.animation = 'slideInUp 0.6s ease-out forwards';
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.opacity = '1';
                }, 10);
                card.style.animationDelay = (index * 0.1) + 's';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// ===================================
// FORM VALIDATION & SUBMISSION
// ===================================

const contactForm = document.getElementById('contactForm');
const formInputs = contactForm.querySelectorAll('.form-input');

// Real-time validation
formInputs.forEach(input => {
    input.addEventListener('blur', () => validateInput(input));
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            validateInput(input);
        }
    });
});

function validateInput(input) {
    const errorElement = document.getElementById(input.name + 'Error');
    let isValid = true;
    let errorMessage = '';
    
    if (input.value.trim() === '') {
        isValid = false;
        errorMessage = 'This field is required';
    } else if (input.name === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address';
        }
    } else if (input.name === 'name') {
        if (input.value.trim().length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters';
        }
    } else if (input.name === 'message') {
        if (input.value.trim().length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters';
        }
    }
    
    if (!isValid) {
        input.classList.add('error');
        if (errorElement) {
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        }
    } else {
        input.classList.remove('error');
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }
    }
    
    return isValid;
}

function validateForm() {
    let isFormValid = true;
    formInputs.forEach(input => {
        if (!validateInput(input)) {
            isFormValid = false;
        }
    });
    return isFormValid;
}

// Form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        // Show success message
        const formMessage = document.getElementById('formMessage');
        formMessage.textContent = '✓ Your message has been sent successfully! I\'ll get back to you soon.';
        formMessage.classList.add('show', 'success');
        
        // Reset form
        contactForm.reset();
        formInputs.forEach(input => input.classList.remove('error'));
        
        // Remove message after 5 seconds
        setTimeout(() => {
            formMessage.classList.remove('show');
        }, 5000);
        
        // In a real application, you would send the form data to a server here
        console.log('Form data:', {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        });
    }
});

// ===================================
// RIPPLE EFFECT ON BUTTONS
// ===================================

const buttons = document.querySelectorAll('.btn, .filter-btn, .project-link, .social-icon');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation to stylesheet
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// SCROLL TO TOP BUTTON
// ===================================

const scrollToTopButton = document.createElement('button');
scrollToTopButton.innerHTML = '↑';
scrollToTopButton.className = 'scroll-to-top';
scrollToTopButton.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    border: none;
    color: var(--bg-primary);
    font-size: 1.5rem;
    font-weight: bold;
    cursor: pointer;
    z-index: 50;
    opacity: 0;
    transform: translateY(100px);
    transition: all 0.3s ease;
    box-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
`;

document.body.appendChild(scrollToTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollToTopButton.style.opacity = '1';
        scrollToTopButton.style.transform = 'translateY(0)';
    } else {
        scrollToTopButton.style.opacity = '0';
        scrollToTopButton.style.transform = 'translateY(100px)';
    }
});

scrollToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// NEWSLETTER SUBSCRIPTION
// ===================================

const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-input');

if (newsletterForm) {
    const newsletterBtn = document.querySelector('.newsletter-btn');
    
    newsletterBtn.addEventListener('click', (e) => {
        const email = newsletterInput.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailRegex.test(email)) {
            // Show success feedback
            const originalText = newsletterBtn.textContent;
            newsletterBtn.textContent = '✓ Subscribed!';
            newsletterBtn.style.background = 'linear-gradient(135deg, var(--accent-color), var(--primary-color))';
            
            newsletterInput.value = '';
            
            setTimeout(() => {
                newsletterBtn.textContent = originalText;
                newsletterBtn.style.background = 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))';
            }, 2000);
        } else {
            newsletterInput.style.borderColor = 'var(--tertiary-color)';
            setTimeout(() => {
                newsletterInput.style.borderColor = 'var(--border-color)';
            }, 2000);
        }
    });
}

// ===================================
// TILT EFFECT ON PROJECT CARDS (Optional Enhancement)
// ===================================

projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
    });
});

// ===================================
// LAZY LOAD IMAGES
// ===================================

if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(image => imageObserver.observe(image));
}

// ===================================
// PERFORMANCE: Debounce function
// ===================================

function debounce(func, timeout = 300) {
    let timer;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timer);
            func(...args);
        };
        clearTimeout(timer);
        timer = setTimeout(later, timeout);
    };
}

// ===================================
// DOWNLOAD CV FUNCTIONALITY
// ===================================

const downloadCVBtn = document.getElementById('downloadCVBtn');

if (downloadCVBtn) {
    downloadCVBtn.addEventListener('click', () => {
        // Fetch the PDF file as a blob
        fetch('resume.pdf')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to download CV');
                }
                return response.blob();
            })
            .then(blob => {
                // Create a blob URL
                const blobUrl = window.URL.createObjectURL(blob);
                
                // Create a temporary anchor element
                const link = document.createElement('a');
                link.href = blobUrl;
                link.download = 'Soumyaranjan-Resume.pdf'; // Name for downloaded file
                
                // Append to body, click it, and remove it
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Clean up the blob URL
                window.URL.revokeObjectURL(blobUrl);
            })
            .catch(error => {
                console.error('Download error:', error);
                // Fallback: open PDF in new tab if download fails
                window.open('resume.pdf', '_blank');
            });
    });
}

// ===================================
// INITIALIZE ON LOAD
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Animate hero text on load
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.style.animation = 'slideInUp 0.8s ease-out';
    }
    
    // Log message
    console.log('Portfolio loaded! 🚀');
});

// ===================================
// KEYBOARD ACCESSIBILITY
// ===================================

document.addEventListener('keydown', (e) => {
    // Scroll to top on Ctrl/Cmd + Home
    if ((e.ctrlKey || e.metaKey) && e.key === 'Home') {
        scrollToTopButton.click();
    }
    
    // Toggle theme with Ctrl/Cmd + Shift + D
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        themeToggle.click();
    }
});

// ===================================
// PREVENT LAYOUT SHIFT
// ===================================

// Add padding-right to body when scrollbar appears
function updateScrollbarCompensation() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
        document.body.style.paddingRight = scrollbarWidth + 'px';
    }
}

updateScrollbarCompensation();
window.addEventListener('resize', debounce(updateScrollbarCompensation, 250));
