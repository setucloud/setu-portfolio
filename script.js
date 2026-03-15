document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Navbar Scrolled State ---
    const navbar = document.getElementById('mainNav');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    };
    
    // Initial check
    handleScroll();
    
    // Listen for scroll
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- 2. Smooth Scrolling for Navbar Links ---
    document.querySelectorAll('a.nav-link[href^="#"], a.scroll-down[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const headerOffset = 70;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navbarToggler = document.querySelector('.navbar-toggler');
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            }
        });
    });

    // --- 3. Scroll Reveal Animations ---
    const animatedElements = document.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right');
    const skillBars = document.querySelectorAll('.progress-bar');
    
    // Function to animate progress bars
    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const width = bar.getAttribute('aria-valuenow');
            bar.style.width = width + '%';
        });
    };

    // Observers for revealing elements
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Trigger inner animations if present
                const delay = entry.target.style.transitionDelay || '0s';
                
                // If it's the skills section, animate bars
                if (entry.target.id === 'skills' || entry.target.closest('#skills')) {
                    setTimeout(animateSkillBars, parseFloat(delay) * 1000 + 400); // Wait for section reveal
                }
                
                // Unobserve after animating once
                observer.unobserve(entry.target);
            }
        });
    };
    
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -15% 0px', // Trigger slightly before element comes into full view
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(revealCallback, revealOptions);
    
    // Ensure styles are set before observing
    animatedElements.forEach(el => {
        observer.observe(el);
    });
    
    // Special observer for progress bars separately to ensure they trigger even if section is missed
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                skillsObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });
    
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }
    
    // --- 4. Current Year in Footer ---
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // --- 5. Custom Tooltips (Initialize Bootstrap Tooltips if needed later) ---
    // const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
    // const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    //   return new bootstrap.Tooltip(tooltipTriggerEl)
    // })
});
