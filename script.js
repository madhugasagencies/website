// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Loading Screen Animation
    const loadingScreen = document.querySelector('.loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 1500);
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    mobileMenuBtn.addEventListener('click', function() {
        nav.classList.toggle('active');
        mobileMenuBtn.innerHTML = nav.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    // Main Slideshow Functionality
    let slideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    
    // Show the first slide initially
    showSlide(slideIndex);
    
    // Function to show a specific slide
    function showSlide(n) {
        // Reset all slides
        slides.forEach(slide => {
            slide.style.opacity = '0';
            slide.classList.remove('fade');
        });
        
        // Reset all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Handle slide index boundaries
        if (n >= slides.length) slideIndex = 0;
        if (n < 0) slideIndex = slides.length - 1;
        
        // Show the current slide
        slides[slideIndex].style.opacity = '1';
        slides[slideIndex].classList.add('fade');
        
        // Activate the corresponding dot
        dots[slideIndex].classList.add('active');
    }
    
    // Function to move to next/previous slide
    function plusSlides(n) {
        showSlide(slideIndex += n);
    }
    
    // Function to go to a specific slide
    function currentSlide(n) {
        showSlide(slideIndex = n);
    }
    
    // Event listeners for navigation arrows
    prevBtn.addEventListener('click', () => plusSlides(-1));
    nextBtn.addEventListener('click', () => plusSlides(1));
    
    // Event listeners for dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => currentSlide(index));
    });
    
    // Auto-advance main slideshow
    let slideInterval = setInterval(() => plusSlides(1), 5000);
    
    // Pause auto-advance on hover
    const slideshowContainer = document.querySelector('.slideshow-container');
    slideshowContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slideshowContainer.addEventListener('mouseleave', () => {
        slideInterval = setInterval(() => plusSlides(1), 5000);
    });
    
    // Company Slideshows Functionality
    const companySlideshows = document.querySelectorAll('.company-slideshow');
    
    // Initialize each company slideshow
    companySlideshows.forEach(slideshow => {
        const slides = slideshow.querySelectorAll('.company-slide');
        const dots = slideshow.querySelectorAll('.company-dot');
        
        // Set first slide as active initially
        let currentSlideIndex = 0;
        
        // Function to show a specific slide in a company slideshow
        function showCompanySlide(slideshow, index) {
            const allSlides = slideshow.querySelectorAll('.company-slide');
            const allDots = slideshow.querySelectorAll('.company-dot');
            
            // Hide all slides
            allSlides.forEach(slide => {
                slide.classList.remove('active');
                slide.style.opacity = '0';
            });
            
            // Remove active class from all dots
            allDots.forEach(dot => {
                dot.classList.remove('active');
            });
            
            // Show the selected slide
            allSlides[index].classList.add('active');
            allSlides[index].style.opacity = '1';
            
            // Activate the corresponding dot
            allDots[index].classList.add('active');
            
            // Update current slide index
            currentSlideIndex = index;
        }
        
        // Add click event listeners to dots
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showCompanySlide(slideshow, index);
            });
        });
        
        // Auto-advance company slideshow
        let companySlideshowInterval = setInterval(() => {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            showCompanySlide(slideshow, currentSlideIndex);
        }, 4000);
        
        // Pause on hover
        slideshow.addEventListener('mouseenter', () => {
            clearInterval(companySlideshowInterval);
        });
        
        // Resume on mouse leave
        slideshow.addEventListener('mouseleave', () => {
            clearInterval(companySlideshowInterval);
            companySlideshowInterval = setInterval(() => {
                currentSlideIndex = (currentSlideIndex + 1) % slides.length;
                showCompanySlide(slideshow, currentSlideIndex);
            }, 4000);
        });
    });
    
    // Form submission handler
    const messageForm = document.getElementById('messageForm');
    
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Create a ripple effect on button
            const btn = this.querySelector('.btn');
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 150);
            
            // In a real implementation, you would send the form data to a server
            // For this example, we'll just show an alert
            setTimeout(() => {
                alert('Thank you for your message! We will contact you soon.');
                // Reset the form
                messageForm.reset();
            }, 500);
        });
    }
    
    // Header scroll effects
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for styling
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.classList.add('hidden');
        } else {
            // Scrolling up
            header.classList.remove('hidden');
        }
        
        lastScrollTop = scrollTop;
        
        // Show back to top button
        const backToTop = document.querySelector('.back-to-top');
        if (scrollTop > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
    
    // Back to top button functionality
    const backToTop = document.querySelector('.back-to-top');
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add visible class to sections
                if (entry.target.classList.contains('section')) {
                    entry.target.classList.add('visible');
                }
                
                // Add visible class to section titles
                if (entry.target.classList.contains('section-title')) {
                    entry.target.classList.add('visible');
                }
                
                // Add visible class to fade-in elements
                if (entry.target.classList.contains('fade-in-text')) {
                    entry.target.classList.add('visible');
                }
                
                // Add visible class to slide-in elements
                if (entry.target.classList.contains('slide-in-left')) {
                    entry.target.classList.add('visible');
                }
                
                // Add visible class to company cards with delay
                if (entry.target.classList.contains('company-card')) {
                    setTimeout(() => {
                        entry.target.classList.add('visible');
                    }, 100);
                }
                
                // Add visible class to product items with staggered delay
                if (entry.target.classList.contains('product-item')) {
                    const items = document.querySelectorAll('.product-item');
                    items.forEach((item, index) => {
                        setTimeout(() => {
                            item.classList.add('visible');
                        }, index * 100);
                    });
                }
                
                // Add visible class to certification badges with staggered delay
                if (entry.target.classList.contains('cert-badge')) {
                    const badges = document.querySelectorAll('.cert-badge');
                    badges.forEach((badge, index) => {
                        setTimeout(() => {
                            badge.classList.add('visible');
                        }, index * 150);
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe all elements that need animation
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => observer.observe(section));
    
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => observer.observe(title));
    
    const fadeInElements = document.querySelectorAll('.fade-in-text, .slide-in-left');
    fadeInElements.forEach(element => observer.observe(element));
    
    const companyCards = document.querySelectorAll('.company-card');
    companyCards.forEach(card => observer.observe(card));
    
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => observer.observe(item));
    
    const certBadges = document.querySelectorAll('.cert-badge');
    certBadges.forEach(badge => observer.observe(badge));
    
    // Hover effect for contact persons
    const contactPersons = document.querySelectorAll('.contact-person');
    contactPersons.forEach(person => {
        person.addEventListener('mouseenter', function() {
            const ripple = this.querySelector('.contact-ripple');
            ripple.style.animation = 'none';
            setTimeout(() => {
                ripple.style.animation = 'ripple 3s infinite';
            }, 10);
        });
    });
    
    // Button wave effect
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const x = e.clientX - e.target.getBoundingClientRect().left;
            const y = e.clientY - e.target.getBoundingClientRect().top;
            
            const wave = this.querySelector('.btn-wave');
            wave.style.left = x + 'px';
            wave.style.top = y + 'px';
        });
    });
    
    // Logo glow effect on hover
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.style.filter = 'drop-shadow(0 0 10px rgba(58, 107, 197, 0.7))';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });
    }
    
    // Add hover effect to navigation links with delay
    navLinks.forEach((link, index) => {
        link.addEventListener('mouseenter', function() {
            this.style.transitionDelay = `${index * 0.05}s`;
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transitionDelay = '0s';
        });
    });
    
    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero) {
            const rate = scrolled * -0.5;
            hero.style.transform = `translate3d(0px, ${rate}px, 0px)`;
        }
    });
    
    // Initialize all animations on page load
    setTimeout(() => {
        // Trigger initial animations for elements already in view
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                section.classList.add('visible');
            }
        });
        
        sectionTitles.forEach(title => {
            const rect = title.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                title.classList.add('visible');
            }
        });
    }, 100);
});