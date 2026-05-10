/* =========================================
   RENO AI - Professional Logic
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Yazı Yazılma Effekti (Typewriter Effect)
    const heroTitle = document.querySelector('.gradient-text');
    const phrases = ["With Intelligence", "With Efficiency", "With Reno AI"];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 150;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            heroTitle.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            heroTitle.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typeSpeed = 2000; // Sonda gözləmə müddəti
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // 2. Navbar Skrol Effekti (Daha professional görünüş üçün)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.style.background = 'rgba(11, 15, 26, 0.9)';
            navbar.style.backdropFilter = 'blur(10px)';
            navbar.style.padding = '1rem 8%';
            navbar.style.borderBottom = '1px solid rgba(56, 189, 248, 0.1)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.padding = '1.5rem 8%';
            navbar.style.borderBottom = 'none';
        }
    });

    // 3. Düymə üçün Interaktivlik (Button Feedback)
    const getStartedBtn = document.querySelector('.btn-primary');
    getStartedBtn.addEventListener('click', function() {
        const originalText = this.innerText;
        this.innerText = "Connecting...";
        this.style.opacity = "0.7";
        
        // Süni gözləmə effekti
        setTimeout(() => {
            alert("Reno AI Engine is starting. Redirecting to Dashboard...");
            this.innerText = originalText;
            this.style.opacity = "1";
        }, 1500);
    });

    // Yazma effektini başlat
    type();
});