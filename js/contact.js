// JavaScript for Contact Page

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }
});

// Handle contact form submission
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    
    const contactData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        subject: formData.get('subject'),
        message: formData.get('message')
    };
    
    // Validate required fields
    if (!contactData.name || !contactData.email || !contactData.subject || !contactData.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contactData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    
    // In a real application, this would send data to a backend
    console.log('Contact form submitted:', contactData);
    
    // Show success message
    document.querySelector('.contact-form').style.display = 'none';
    document.getElementById('contactSuccessMessage').style.display = 'block';
    
    // Scroll to success message
    window.scrollTo({ top: document.querySelector('.contact-form-container').offsetTop - 100, behavior: 'smooth' });
    
    // Reset form after 3 seconds and hide success message
    setTimeout(() => {
        e.target.reset();
        document.querySelector('.contact-form').style.display = 'flex';
        document.getElementById('contactSuccessMessage').style.display = 'none';
    }, 5000);
}