// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navMenu = document.querySelector('.nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navMenu.classList.toggle('active');

    // Toggle hamburger animation
    const bars = document.querySelectorAll('.bar');
    if (mobileMenu.classList.contains('active')) {
        bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            navMenu.classList.remove('active');

            // Reset hamburger
            const bars = document.querySelectorAll('.bar');
            bars[0].style.transform = 'none';
            bars[1].style.opacity = '1';
            bars[2].style.transform = 'none';
        }
    });
});

// Testimonial Slider
const testimonials = document.querySelectorAll('.testimonial');
const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');
const dots = document.querySelectorAll('.dot');
const testimonialsTitle = document.querySelector('.testimonials h3');
let currentIndex = 0;

// Hide all testimonials except the first one
function initTestimonials() {
    testimonials.forEach((testimonial, index) => {
        if (index !== 0) {
            testimonial.classList.remove('active');
        } else {
            testimonial.classList.add('active');
        }
    });
    updateDots();

    // Animate title on page load
    if (testimonialsTitle) {
        setTimeout(() => {
            testimonialsTitle.classList.add('animate');
        }, 500);
    }
}

// Show the testimonial at the current index
function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove('active');
    });
    testimonials[index].classList.add('active');
    updateDots();
}

// Update active dot
function updateDots() {
    dots.forEach((dot, index) => {
        dot.classList.remove('active');
        // Add smooth transition effect
        dot.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    dots[currentIndex].classList.add('active');

    // Add entrance animation to active dot
    setTimeout(() => {
        dots[currentIndex].style.animation = 'dotEntrance 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }, 100);
}

// Next testimonial
function nextTestimonial() {
    currentIndex++;
    if (currentIndex >= testimonials.length) {
        currentIndex = 0;
    }
    showTestimonial(currentIndex);
}

// Previous testimonial
function prevTestimonial() {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = testimonials.length - 1;
    }
    showTestimonial(currentIndex);
}

// Event listeners for slider buttons
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
    nextBtn.addEventListener('click', nextTestimonial);
}

// Event listeners for dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentIndex = index;
        showTestimonial(currentIndex);
    });
});

// Auto slide testimonials every 5 seconds
let testimonialInterval;
function startTestimonialInterval() {
    testimonialInterval = setInterval(nextTestimonial, 5000);
}

// Pause auto slide on hover
const testimonialSlider = document.querySelector('.testimonial-slider');
if (testimonialSlider) {
    testimonialSlider.addEventListener('mouseenter', () => {
        clearInterval(testimonialInterval);
    });

    testimonialSlider.addEventListener('mouseleave', () => {
        startTestimonialInterval();
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for header height
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handling with WhatsApp integration
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value || 'General Inquiry';
        const message = document.getElementById('message').value;

        // Simple form validation
        if (!name || !email || !message) {
            alert('Please fill in all required fields.');
            return;
        }

        // Format the message for WhatsApp
        const whatsappMessage = `*New Inquiry from Swatee Wellness Website*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone || 'Not provided'}%0A*Subject:* ${subject}%0A*Message:* ${message}`;

        // WhatsApp phone number - replace with the actual number
        const whatsappNumber = '917030026300'; // Format: country code + number without '+' or spaces

        // Create WhatsApp URL
        const whatsappURL = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${whatsappMessage}`;

        // Open WhatsApp in a new tab
        window.open(whatsappURL, '_blank');

        // Show success message and reset form
        alert(`Thank you, ${name}! You will be redirected to WhatsApp to send your message directly.`);
        contactForm.reset();
    });
}

// Newsletter form submission
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = this.querySelector('input[type="email"]').value;

        if (!email) {
            alert('Please enter your email address.');
            return;
        }

        // Here you would typically send the email to a server
        // For demo purposes, we'll just show a success message
        alert(`Thank you! You've been subscribed to our newsletter.`);
        newsletterForm.reset();
    });
}

// Add animation class to elements when they come into view


// Initialize on page load
window.addEventListener('load', () => {
    initTestimonials();
    startTestimonialInterval();

    // Add fade-in animation to the about section image
    const centerImage = document.getElementById('center-image');
    if (centerImage) {
        centerImage.style.opacity = '0';
        setTimeout(() => {
            centerImage.style.transition = 'opacity 1s ease';
            centerImage.style.opacity = '1';
        }, 500);
    }
});
