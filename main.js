// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission handler for landing page
    const enrollButtons = document.querySelectorAll('.course-card .btn-primary');
    enrollButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Please login or register to enroll in courses.');
        });
    });
    
    // Tutor profile buttons
    const profileButtons = document.querySelectorAll('.tutor-card .btn-primary');
    profileButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Please login to view tutor profiles.');
        });
    });
});

// Back to Top Button
window.addEventListener('scroll', function() {
    const backToTop = document.querySelector('.back-to-top');
    if (window.scrollY > 500) {
        backToTop.style.display = 'block';
    } else {
        backToTop.style.display = 'none';
    }
});