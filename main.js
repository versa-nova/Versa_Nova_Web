// ===========================
// Initialize AOS (Animate On Scroll)
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: false,
        offset: 100,
        mirror: true
    });
    
    // Initialize Hero Background Slideshow
    initHeroSlideshow();
    
    // Initialize Hero Text Animation
    initHeroTextAnimation();
});

// ===========================
// Hero Text Animation
// ===========================
function initHeroTextAnimation() {
    const textElement = document.querySelector('.hero-text-animated');
    if (!textElement) return;

    const slogans = {
        en: [
            'We turn <span class="text-gradient">ideas into products.</span>',
            'Technology meets <span class="text-gradient">creativity.</span>',
            'Building across <span class="text-gradient">apps, AI, books and games.</span>',
            'From first concept to <span class="text-gradient">real-world experiences.</span>',
            'Creating digital products <span class="text-gradient">made to matter.</span>'
        ],
        de: [
            'Wir machen aus <span class="text-gradient">Ideen echte Produkte.</span>',
            'Technologie trifft auf <span class="text-gradient">Kreativität.</span>',
            'Wir entwickeln <span class="text-gradient">Apps, KI, Bücher und Games.</span>',
            'Vom ersten Konzept zu <span class="text-gradient">echten Erlebnissen.</span>',
            'Digitale Produkte entwickeln, <span class="text-gradient">die etwas bewegen.</span>'
        ]
    };

    let currentIndex = 0;
    let activeLanguage = document.documentElement.lang === 'de' ? 'de' : 'en';
    let timer;

    function renderSlogan() {
        const list = slogans[activeLanguage] || slogans.en;
        textElement.innerHTML = list[currentIndex % list.length];
    }

    function rotateSlogan() {
        textElement.classList.add('is-changing');
        window.setTimeout(() => {
            currentIndex = (currentIndex + 1) % (slogans[activeLanguage] || slogans.en).length;
            renderSlogan();
            textElement.classList.remove('is-changing');
        }, 450);
    }

    function startRotation() {
        window.clearInterval(timer);
        timer = window.setInterval(rotateSlogan, 4200);
    }

    window.setHeroSloganLanguage = function(lang) {
        activeLanguage = lang === 'de' ? 'de' : 'en';
        currentIndex = 0;
        textElement.classList.remove('is-changing');
        renderSlogan();
        startRotation();
    };

    renderSlogan();
    startRotation();
}
// ===========================
// Hero Background Slideshow
// ===========================
function initHeroSlideshow() {
    const slides = document.querySelectorAll('.hero-bg-slide');
    if (slides.length === 0) return;
    
    let currentSlide = 0;
    
    function nextSlide() {
        // Remove active class from current slide
        slides[currentSlide].classList.remove('active');
        
        // Move to next slide
        currentSlide = (currentSlide + 1) % slides.length;
        
        // Add active class to new slide
        slides[currentSlide].classList.add('active');
    }
    
    // Change slide every 3 seconds
    setInterval(nextSlide, 3000);
}

// ===========================
// Navbar Scroll Effect
// ===========================
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===========================
// Active Navigation Link
// ===========================
const sections = document.querySelectorAll('section[id]');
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
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===========================
// Smooth Scroll for Navigation Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        }
    });
});

// ===========================
// Newsletter Form Submission
// ===========================
const newsletterForms = document.querySelectorAll('.newsletter-form');
newsletterForms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        if (email) {
            showNotification('Thank you for subscribing!', 'success');
            this.reset();
        }
    });
});

// ===========================
// Notification System
// ===========================
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} notification`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'};
        color: white;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add notification animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===========================
// Parallax Effect for Hero
// ===========================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroContent = document.querySelector('.hero-content');
    const heroImage = document.querySelector('.hero-image');
    
    if (heroContent) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / 600);
    }
    
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// ===========================
// Portfolio Item Hover Effect
// ===========================
const portfolioItems = document.querySelectorAll('.portfolio-item');
portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// ===========================
// Service Card Tilt Effect
// ===========================
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===========================
// Loading Animation
// ===========================
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===========================
// Prevent Default Form Actions
// ===========================
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!form.getAttribute('action')) {
            e.preventDefault();
        }
    });
});

// ===========================
// Dynamic Year in Footer
// ===========================
const yearElement = document.querySelector('.footer p');
if (yearElement) {
    const currentYear = new Date().getFullYear();
    yearElement.innerHTML = yearElement.innerHTML.replace('2026', currentYear);
}
// ===========================
// Cookie Consent & Settings
// ===========================
// Consent is shared across every page on this origin and survives browser restarts.
// Renew the choice after 180 days, or when the consent schema changes.
const COOKIE_CONSENT_KEY = 'versanovaCookieConsent';
const LEGACY_COOKIE_KEY = 'cookiePreferences';
const COOKIE_CONSENT_VERSION = 1;
const COOKIE_CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;

const cookieModal = document.getElementById('cookieModal');
const openCookieSettings = document.getElementById('openCookieSettings');
const closeCookieModal = document.getElementById('closeCookieModal');
const closeCookieModalFooter = document.getElementById('closeCookieModalFooter');
const saveCookiePreferences = document.getElementById('saveCookiePreferences');
const acceptAllCookies = document.getElementById('acceptAllCookies');
const rejectAllCookies = document.getElementById('rejectAllCookies');
const cookiePreferences = document.getElementById('cookiePreferences');
const cookieAnalytics = document.getElementById('cookieAnalytics');
const cookieMarketing = document.getElementById('cookieMarketing');
const cookieBanner = document.getElementById('cookieBanner');
const acceptAllBanner = document.getElementById('acceptAllBanner');
const rejectAllBanner = document.getElementById('rejectAllBanner');
const cookieSettingsBanner = document.getElementById('cookieSettingsBanner');

function readStoredConsent() {
    try {
        const raw = localStorage.getItem(COOKIE_CONSENT_KEY);
        if (raw) {
            const consent = JSON.parse(raw);
            if (
                consent && consent.version === COOKIE_CONSENT_VERSION &&
                consent.status === 'saved' && Number.isFinite(consent.savedAt) &&
                Date.now() - consent.savedAt < COOKIE_CONSENT_MAX_AGE
            ) return consent;
            // An expired or outdated consent must be renewed; do not migrate the
            // legacy key again, otherwise its old timestamp would be refreshed forever.
            return null;
        }

        // Migrate choices saved by the previous site version. The old implementation
        // saved preferences but forgot to remember that the user had made a choice.
        const legacyRaw = localStorage.getItem(LEGACY_COOKIE_KEY);
        if (legacyRaw) {
            const legacy = JSON.parse(legacyRaw);
            if (legacy && typeof legacy === 'object') {
                const migrated = {
                    version: COOKIE_CONSENT_VERSION,
                    status: 'saved',
                    savedAt: Date.now(),
                    categories: {
                        essential: true,
                        preferences: !!legacy.preferences,
                        analytics: !!legacy.analytics,
                        marketing: !!legacy.marketing
                    }
                };
                localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(migrated));
                return migrated;
            }
        }
    } catch (error) {
        console.warn('Cookie consent could not be read from storage.', error);
    }
    return null;
}

function applyConsentToControls(consent) {
    const categories = consent?.categories || {};
    if (cookiePreferences) cookiePreferences.checked = !!categories.preferences;
    if (cookieAnalytics) cookieAnalytics.checked = !!categories.analytics;
    if (cookieMarketing) cookieMarketing.checked = !!categories.marketing;
}

function loadCookiePreferences() {
    const consent = readStoredConsent();
    if (consent) {
        applyConsentToControls(consent);
        return consent;
    }

    // No saved choice yet: keep non-essential categories off by default.
    if (cookiePreferences) cookiePreferences.checked = false;
    if (cookieAnalytics) cookieAnalytics.checked = false;
    if (cookieMarketing) cookieMarketing.checked = false;
    return null;
}

function saveCookieSettings(overrides = null) {
    const categories = {
        essential: true,
        preferences: overrides ? !!overrides.preferences : !!cookiePreferences?.checked,
        analytics: overrides ? !!overrides.analytics : !!cookieAnalytics?.checked,
        marketing: overrides ? !!overrides.marketing : !!cookieMarketing?.checked
    };
    const consent = {
        version: COOKIE_CONSENT_VERSION,
        status: 'saved',
        savedAt: Date.now(),
        categories
    };

    try {
        localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consent));
        // Keep the legacy key in sync for compatibility with any older site scripts.
        localStorage.setItem(LEGACY_COOKIE_KEY, JSON.stringify(categories));
    } catch (error) {
        console.warn('Cookie consent could not be saved.', error);
    }
    applyConsentToControls(consent);
    hideCookieBanner();
    return consent;
}

function hasValidCookieConsent() {
    return !!readStoredConsent();
}

function showCookieBanner() {
    if (!cookieBanner || hasValidCookieConsent()) return;
    window.setTimeout(() => {
        if (!hasValidCookieConsent()) cookieBanner.classList.add('show');
    }, 350);
}

function hideCookieBanner() {
    if (cookieBanner) cookieBanner.classList.remove('show');
}

function openCookieModalFunction() {
    if (!cookieModal) return;
    loadCookiePreferences();
    cookieModal.classList.add('show');
}

function closeCookieModalFunction() {
    if (cookieModal) cookieModal.classList.remove('show');
    // If the visitor closes settings without saving, keep asking for the initial choice.
    if (!hasValidCookieConsent()) showCookieBanner();
}

if (openCookieSettings) {
    openCookieSettings.addEventListener('click', function(event) {
        event.preventDefault();
        openCookieModalFunction();
    });
}
if (closeCookieModal) closeCookieModal.addEventListener('click', closeCookieModalFunction);
if (closeCookieModalFooter) closeCookieModalFooter.addEventListener('click', closeCookieModalFunction);
if (cookieModal) {
    cookieModal.addEventListener('click', function(event) {
        if (event.target === cookieModal) closeCookieModalFunction();
    });
}

if (saveCookiePreferences) {
    saveCookiePreferences.addEventListener('click', function() {
        saveCookieSettings();
        closeCookieModalFunction();
    });
}

function acceptAllCookieCategories() {
    saveCookieSettings({ preferences: true, analytics: true, marketing: true });
    if (cookieModal) cookieModal.classList.remove('show');
}
function rejectNonEssentialCookieCategories() {
    saveCookieSettings({ preferences: false, analytics: false, marketing: false });
    if (cookieModal) cookieModal.classList.remove('show');
}

if (acceptAllCookies) acceptAllCookies.addEventListener('click', acceptAllCookieCategories);
if (acceptAllBanner) acceptAllBanner.addEventListener('click', acceptAllCookieCategories);
if (rejectAllCookies) rejectAllCookies.addEventListener('click', rejectNonEssentialCookieCategories);
if (rejectAllBanner) rejectAllBanner.addEventListener('click', rejectNonEssentialCookieCategories);
if (cookieSettingsBanner) cookieSettingsBanner.addEventListener('click', openCookieModalFunction);

// Restore the previous choice on every page and only display the banner when needed.
loadCookiePreferences();
showCookieBanner();

// ===========================
// Back to Top Button
// ===========================
const backToTopBtn = document.getElementById('backToTop');

// Show/hide button based on scroll position
if (backToTopBtn) {
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
}

// Scroll to top when button is clicked
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===========================
// Contact Form Handling
// ===========================

// EmailJS Configuration
// IMPORTANT: You need to set up EmailJS account and replace these values:
// 1. Create free account at https://www.emailjs.com/
// 2. Add an email service (Gmail, Outlook, etc.)
// 3. Create an email template
// 4. Replace the values below with your own keys
const EMAILJS_PUBLIC_KEY = 'Ms5IFtaxQKy2ZGa4h'; // Get from EmailJS dashboard
const EMAILJS_SERVICE_ID = 'service_vehx97h'; // Your email service ID
const EMAILJS_TEMPLATE_ID = 'template_7ggy5om'; // Your template ID

// Initialize EmailJS
(function() {
    if (EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
        emailjs.init(EMAILJS_PUBLIC_KEY);
    }
})();

// Character counter for message field
const messageField = document.getElementById('contactMessage');
const charCount = document.getElementById('charCount');

if (messageField && charCount) {
    messageField.addEventListener('input', function() {
        const count = this.value.length;
        charCount.textContent = count;
        
        // Change color based on character count
        if (count < 50) {
            charCount.style.color = '#ff6b6b';
        } else {
            charCount.style.color = 'var(--primary-color)';
        }
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        // Validate fields
        if (!name || !email || !subject || !message) {
            showFormStatus('Please fill in all fields.', 'error');
            return;
        }
        
        // Validate message length
        if (message.length < 50) {
            showFormStatus('Message must be at least 50 characters long.', 'error');
            return;
        }
        
        // Check if EmailJS is configured
        if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
            showFormStatus('EmailJS is not configured yet. Please set up your EmailJS account and update the keys in main.js', 'error');
            console.error('EmailJS Configuration Required:', {
                instructions: 'Visit https://www.emailjs.com/ to create an account and get your keys',
                requiredKeys: ['EMAILJS_PUBLIC_KEY', 'EMAILJS_SERVICE_ID', 'EMAILJS_TEMPLATE_ID']
            });
            return;
        }
        
        // Disable submit button
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
        
        // Prepare template parameters
        const templateParams = {
            from_name: name,
            from_email: email,
            subject: subject,
            message: message,
            to_email: 'info@versanova.de'
        };
        
        // Send email using EmailJS
        emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                showFormStatus('Message sent successfully! We will get back to you soon.', 'success');
                contactForm.reset();
                charCount.textContent = '0';
                charCount.style.color = 'rgba(255, 255, 255, 0.6)';
            })
            .catch(function(error) {
                console.error('FAILED...', error);
                showFormStatus('Failed to send message. Please try again or contact us directly at info@versanova.de', 'error');
            })
            .finally(function() {
                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span data-translate="contact_form_btn">Send Message</span> <i class="bi bi-send ms-2"></i>';
            });
    });
}

// Show form status message
function showFormStatus(message, type) {
    if (!formStatus) return;
    
    formStatus.innerHTML = `
        <div class="alert alert-${type === 'success' ? 'success' : 'danger'}" role="alert" style="
            background: ${type === 'success' ? 'rgba(40, 167, 69, 0.15)' : 'rgba(220, 53, 69, 0.15)'};
            border: 1px solid ${type === 'success' ? 'rgba(40, 167, 69, 0.3)' : 'rgba(220, 53, 69, 0.3)'};
            color: ${type === 'success' ? '#28a745' : '#dc3545'};
            border-radius: 8px;
            padding: 12px 20px;
        ">
            <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
            ${message}
        </div>
    `;
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            formStatus.innerHTML = '';
        }, 5000);
    }
}

console.log('Versa Nova Website Loaded Successfully! 🚀');

/* Subtle pointer response for the hero brand core */
document.addEventListener('DOMContentLoaded', function() {
    const orbit = document.querySelector('.vn-hero-orbit');
    if (!orbit || !window.matchMedia('(hover: hover)').matches) return;
    orbit.addEventListener('pointermove', function(event) {
        const rect = orbit.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        const core = orbit.querySelector('.vn-orbit-core');
        if (core) core.style.transform = `translate(calc(-50% + ${x * 9}px), calc(-50% + ${y * 9}px))`;
    });
    orbit.addEventListener('pointerleave', function() {
        const core = orbit.querySelector('.vn-orbit-core');
        if (core) core.style.transform = 'translate(-50%, -50%)';
    });
});


/* Rotate the four approved home hero headlines in the active site language. */
document.addEventListener('DOMContentLoaded', function () {
    const headline = document.querySelector('.vn-rotating-headline');
    if (!headline) return;

    const slides = {
        en: [
            { before: 'We build ', highlight: 'digital products', after: ' & interactive experiences.' },
            { before: 'Bringing ', highlight: 'Stories, People And Technology', after: ' Together.' },
            { before: 'Interactive ', highlight: 'Worlds Designed', after: ' To Inspire And Entertain.' },
            { before: 'Turning Ambitious Ideas Into ', highlight: 'Meaningful Digital', after: ' Products.' }
        ],
        de: [
            { before: 'Wir entwickeln ', highlight: 'digitale Produkte', after: ' & interaktive Erlebnisse.' },
            { before: 'Wir bringen ', highlight: 'Geschichten, Menschen und Technologie', after: ' zusammen.' },
            { before: 'Interaktive ', highlight: 'Welten, die begeistern', after: ' und inspirieren.' },
            { before: 'Wir verwandeln große Ideen in ', highlight: 'bedeutungsvolle digitale', after: ' Produkte.' }
        ]
    };

    const before = headline.querySelector('.vn-headline-before');
    const highlight = headline.querySelector('.vn-headline-highlight');
    const after = headline.querySelector('.vn-headline-after');
    if (!before || !highlight || !after) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let language = document.documentElement.lang === 'de' ? 'de' : 'en';
    let index = 0;
    let timer;

    function render() {
        const slide = slides[language][index];
        before.textContent = slide.before;
        highlight.textContent = slide.highlight;
        after.textContent = slide.after;
    }

    function startRotation() {
        window.clearInterval(timer);
        if (reducedMotion) return;
        timer = window.setInterval(function () {
            headline.classList.add('is-changing');
            window.setTimeout(function () {
                index = (index + 1) % slides[language].length;
                render();
                headline.classList.remove('is-changing');
            }, 460);
        }, 4200);
    }

    document.addEventListener('versanova:languagechange', function (event) {
        language = event.detail && event.detail.language === 'de' ? 'de' : 'en';
        index = 0;
        headline.classList.remove('is-changing');
        render();
        startRotation();
    });

    render();
    startRotation();
});
