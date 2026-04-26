const setupScrollAnimations = () => {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.hidden').forEach((element) => {
        observer.observe(element);
    });
};

// Navbar scroll shrink effect
const setupNavbarEffects = () => {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle 
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
};

const handleHeroMouseMovement = () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    hero.addEventListener('mousemove', (e) => {
        const orbs = document.querySelectorAll('.orb');
        const glassPanel = document.querySelector('.glass-panel');
        
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;

        orbs.forEach((orb, index) => {
            const factor = index === 0 ? 40 : -40;
            orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
        });

        if (glassPanel && window.innerWidth > 992) {
            const rotX = y * -10;
            const rotY = x * 10;
            glassPanel.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(6deg)`;
        }
    });

    hero.addEventListener('mouseleave', () => {
        const orbs = document.querySelectorAll('.orb');
        const glassPanel = document.querySelector('.glass-panel');
        
        orbs.forEach((orb) => {
            orb.style.transform = 'translate(0, 0)';
        });
        
        if (glassPanel) {
            glassPanel.style.transform = 'rotate(6deg)';
        }
    });
};

document.addEventListener('DOMContentLoaded', () => {
    setupScrollAnimations();
    setupNavbarEffects();
    handleHeroMouseMovement();
});

// EmailJS Setup and Form Handling
const setupContactForm = () => {
   const PUBLIC_KEY = "isH3jK-OeZUMhAG80";
const SERVICE_ID = "service_q58094l";
const TEMPLATE_ID = "template_r32v39e";

    // Initialize EmailJS
    if(typeof emailjs !== 'undefined') {
        emailjs.init(PUBLIC_KEY);
    } else {
        console.warn("EmailJS SDK not loaded.");
    }

    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
    const spinner = submitBtn ? submitBtn.querySelector('.spinner') : null;
    const formStatus = document.getElementById('form-status');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Basic validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showStatus('Please fill in all fields.', 'error');
            return;
        }

        // Set Loading State
        submitBtn.disabled = true;
        btnText.textContent = "Sending...";
        spinner.classList.remove('hidden-spinner');
        formStatus.classList.add('hidden-status');

        // Send Email
        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
            .then(() => {
                showStatus('Message sent successfully!', 'success');
                contactForm.reset();
            })
            .catch((error) => {
                console.error("EmailJS Error:", error);
                showStatus('Failed to send message. Please try again later.', 'error');
            })
            .finally(() => {
                // Reset Button State
                submitBtn.disabled = false;
                btnText.textContent = "Send Message";
                spinner.classList.add('hidden-spinner');
            });
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status status-${type}`;
        
        // Hide status after 5 seconds
        setTimeout(() => {
            formStatus.classList.add('hidden-status');
        }, 5000);
    }
};

// Initialize form handler on load
document.addEventListener('DOMContentLoaded', setupContactForm);
