// ============================
// Smooth Scroll Navigation
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// ============================
// Navbar Active Link Highlighting
// ============================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================
// Contact Form Handling
// ============================
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Bootstrap form validation
    if (!this.checkValidity() === false) {
        e.stopPropagation();
    }

    this.classList.add('was-validated');

    if (this.checkValidity() === false) {
        return;
    }

    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // For production, you would send this to a server
    // For now, we'll show a success message
    console.log('Form submitted:', { name, email, subject, message });

    // Simulate sending email (using EmailJS or similar service)
    // You can integrate EmailJS or another email service here
    
    // Show success message
    const formAlert = document.createElement('div');
    formAlert.className = 'alert alert-success alert-dismissible fade show';
    formAlert.innerHTML = `
        <strong>Success!</strong> Thank you for your message. I'll get back to you soon!
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const formContainer = document.getElementById('contactForm').parentElement;
    formContainer.insertBefore(formAlert, document.getElementById('contactForm'));

    // Reset form
    this.reset();
    this.classList.remove('was-validated');

    // Remove alert after 5 seconds
    setTimeout(() => {
        formAlert.remove();
    }, 5000);
});

// ============================
// Scroll Animations (AOS-like effect)
// ============================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all project cards and skill cards
document.querySelectorAll('.project-card, .skill-card, .timeline-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============================
// Navbar Collapse on Mobile
// ============================
const navbarToggler = document.querySelector('.navbar-toggler');
const navbarCollapse = document.querySelector('.navbar-collapse');

document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navbarToggler.offsetParent !== null) { // Check if on mobile
            navbarToggler.click();
        }
    });
});

// ============================
// Add Animation Delays
// ============================
window.addEventListener('load', () => {
    const projectCards = document.querySelectorAll('.project-card');
    const skillCards = document.querySelectorAll('.skill-card');

    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });

    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// ============================
// Scroll to Top Button
// ============================
const scrollTopButton = document.createElement('button');
scrollTopButton.id = 'scrollTopBtn';
scrollTopButton.innerHTML = '<i class="bi bi-arrow-up"></i>';
scrollTopButton.className = 'btn btn-primary rounded-circle';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    display: none;
    z-index: 999;
    width: 50px;
    height: 50px;
    padding: 0;
    font-size: 1.5rem;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopButton.style.display = 'block';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('mouseover', () => {
    scrollTopButton.style.transform = 'translateY(-3px)';
});

scrollTopButton.addEventListener('mouseout', () => {
    scrollTopButton.style.transform = 'translateY(0)';
});

// ============================
// Dark Mode Toggle (Optional)
// ============================
function initDarkMode() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.id = 'darkModeToggle';
    darkModeToggle.className = 'btn btn-outline-secondary rounded-circle';
    darkModeToggle.innerHTML = '<i class="bi bi-moon-fill"></i>';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        z-index: 999;
        width: 50px;
        height: 50px;
        padding: 0;
        font-size: 1.3rem;
        border-radius: 50%;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transition: all 0.3s ease;
    `;

    // Check for saved dark mode preference
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        enableDarkMode();
    }

    darkModeToggle.addEventListener('click', () => {
        if (document.body.classList.contains('dark-mode')) {
            disableDarkMode();
            localStorage.setItem('darkMode', 'false');
        } else {
            enableDarkMode();
            localStorage.setItem('darkMode', 'true');
        }
    });

    document.body.appendChild(darkModeToggle);
}

function enableDarkMode() {
    document.body.classList.add('dark-mode');
    const style = document.createElement('style');
    style.id = 'darkModeStyles';
    style.innerHTML = `
        body.dark-mode {
            background-color: #1a1a2e;
            color: #e0e0e0;
        }
        body.dark-mode .bg-light {
            background-color: #16213e !important;
        }
        body.dark-mode .form-control {
            background-color: #0f3460;
            border-color: #0f3460;
            color: #e0e0e0;
        }
        body.dark-mode .form-control:focus {
            background-color: #0f3460;
            border-color: #0d6efd;
            color: #e0e0e0;
        }
        body.dark-mode .project-card {
            background-color: #16213e;
            color: #e0e0e0;
        }
        body.dark-mode .skill-card {
            background: linear-gradient(135deg, #16213e 0%, #0f3460 100%);
            color: #e0e0e0;
        }
        body.dark-mode #about h3 {
            color: #e0e0e0;
        }
        body.dark-mode #about p {
            color: #b0b0b0;
        }
    `;
    document.head.appendChild(style);
}

function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    const darkModeStyles = document.getElementById('darkModeStyles');
    if (darkModeStyles) {
        darkModeStyles.remove();
    }
}

// Initialize dark mode (uncomment if you want to enable it)
// initDarkMode();

// ============================
// Lazy Load Images (Optional)
// ============================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ============================
// Counter Animation (Optional)
// ============================
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const observerOptions = {
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const count = parseInt(entry.target.getAttribute('data-count'));
                const duration = 2000;
                const start = performance.now();

                const animate = (time) => {
                    const progress = (time - start) / duration;
                    if (progress <= 1) {
                        entry.target.textContent = Math.floor(count * progress);
                        requestAnimationFrame(animate);
                    } else {
                        entry.target.textContent = count;
                        entry.target.classList.add('counted');
                    }
                };

                requestAnimationFrame(animate);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => counterObserver.observe(counter));
}

// Call counter animation when page loads
window.addEventListener('load', animateCounters);

// ============================
// Email Integration (using EmailJS)
// ============================
// To enable email functionality, uncomment and add your EmailJS credentials
/*
emailjs.init('YOUR_PUBLIC_KEY_HERE');

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const templateParams = {
        from_name: document.getElementById('name').value,
        from_email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    emailjs.send('service_id', 'template_id', templateParams)
        .then((response) => {
            console.log('SUCCESS!', response.status, response.text);
            // Show success message
        }, (error) => {
            console.log('FAILED...', error);
            // Show error message
        });
});
*/

// Log page load complete
console.log('Portfolio website loaded successfully!');
