document.addEventListener('DOMContentLoaded', function() {
    // 1. Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Simple Reveal on Scroll Animation
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // 3. Auto-Scroll Logic for Testimonials
    const slider = document.querySelector('.testimonials-slider');
    if (slider) {
        // Clone children for infinite loop effect
        // We clone the items to ensure there is seamless scrolling content
        const items = Array.from(slider.children);
        items.forEach(item => {
            const clone = item.cloneNode(true);
            slider.appendChild(clone);
        });

        let isPaused = false;
        let speed = 0.5; // Adjust speed: higher is faster

        // Pause auto-scroll on interaction
        slider.addEventListener('mouseenter', () => isPaused = true);
        slider.addEventListener('mouseleave', () => isPaused = false);
        
        slider.addEventListener('touchstart', () => isPaused = true);
        slider.addEventListener('touchmove', () => isPaused = true);
        
        // Resume after touch ends (with a delay to let momentum finish)
        slider.addEventListener('touchend', () => {
             setTimeout(() => {
                isPaused = false; 
             }, 3000);
        });

        function autoScroll() {
            if (!isPaused && slider) {
                slider.scrollLeft += speed;
                
                // Reset if reached halfway (approximate point of repeat)
                // We appended a full copy, so half the scrollWidth is the loop point
                if (slider.scrollLeft >= (slider.scrollWidth / 2)) {
                    // Slight adjustment to avoid a visual jump if precise pixel math is off
                    // but usually 0 works well for seamless flex clones
                    slider.scrollLeft = 0; 
                }
            }
            requestAnimationFrame(autoScroll);
        }
        
        // Start the loop
        requestAnimationFrame(autoScroll);
    }
    
    console.log("Antes de Clicar scripts loaded.");
});
