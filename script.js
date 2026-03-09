document.addEventListener('DOMContentLoaded', () => {
    // Navbar Sticky and Active link
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Sticky Navbar
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Active Link on Scroll
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });

        // Reveal Animations on Scroll
        reveal();
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close mobile menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // Smooth Scrolling for all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Reveal Animation Logic
    function reveal() {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const revealTop = el.getBoundingClientRect().top;
            const revealPoint = 150;

            if (revealTop < windowHeight - revealPoint) {
                el.classList.add('active');
            }
        });
    }

    // Run reveal once on load
    reveal();

    // Form Submission Mockup
    const contactForm = document.getElementById('gym-contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerText;

            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                alert('Thank you for your message! Our team will contact you soon.');
                contactForm.reset();
                btn.innerText = originalText;
                btn.disabled = false;
            }, 1500);
        });
    }

    // Modal Logic
    const modal = document.getElementById('gymModal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-modal');

    const programData = {
        weight: {
            title: "Weight Training",
            desc: "Expertly designed programs to build strength, muscle mass, and explosive power.",
            features: ["Free Weights & Machines", "Powerlifting Racks", "Custom Routine Plan", "Growth Monitoring"]
        },
        cardio: {
            title: "Cardio Training",
            desc: "High-energy cardio sessions to improve cardiovascular health and burn body fat effectively.",
            features: ["Interactive Treadmills", "Cycling Studio", "Endurance Challenges", "Heart Rate Tracking"]
        },
        yoga: {
            title: "Yoga & Flex",
            desc: "Balance your mind and body with professional-led yoga and stretching sessions.",
            features: ["Hatha & Vinyasa Yoga", "Mobility Drills", "Stress Management", "Meditation Space"]
        },
        hiit: {
            title: "Strength & HIIT",
            desc: "Short bursts of intense exercise followed by quick rest periods to maximize performance.",
            features: ["Group HIIT Sessions", "Functional Training", "Agility Drills", "Calorie Blasting"]
        }
    };

    // Open Modal for Programs
    document.querySelectorAll('[data-modal]').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-modal');
            const data = programData[key];
            if (data) {
                modalBody.innerHTML = `
                    <div class="modal-body-content">
                        <h2>${data.title}</h2>
                        <p>${data.desc}</p>
                        <ul class="accent-list">
                            ${data.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('')}
                        </ul>
                        <button class="btn btn-primary close-this-modal">Got it</button>
                    </div>
                `;
                modal.style.display = 'block';
                document.body.style.overflow = 'hidden';
            }
        });
    });

    // Open Modal for Plans
    document.querySelectorAll('[data-plan]').forEach(btn => {
        btn.addEventListener('click', () => {
            const planName = btn.getAttribute('data-plan');
            modalBody.innerHTML = `
                <div class="modal-body-content">
                    <h2>Select ${planName} Plan</h2>
                    <p>Great choice! You're one step closer to your fitness goals with our <strong>${planName}</strong> membership.</p>
                    <ul class="accent-list">
                        <li><i class="fas fa-check"></i> Full Sanctuary Access</li>
                        <li><i class="fas fa-check"></i> Personalized Orientation</li>
                        <li><i class="fas fa-check"></i> Modern Equipment Access</li>
                    </ul>
                    <button class="btn btn-glow w-100 close-this-modal">Confirm & Proceed</button>
                </div>
            `;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Delegate close button inside dynamic content
    modalBody.addEventListener('click', (e) => {
        if (e.target.classList.contains('close-this-modal')) {
            closeModal();
        }
    });

    // Image Health Check & Fallbacks
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Backup placeholder logic for any image that fails
        img.addEventListener('error', () => {
            if (img.id === 'trainer-1-img') img.src = 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop';
            else if (img.id === 'trainer-2-img') img.src = 'https://images.unsplash.com/photo-1571019623531-f3c559286821?q=80&w=800&auto=format&fit=crop';
            else img.src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop';
        });
    });

    // Hero Background Parallax & Fallback Check
    const hero = document.querySelector('.hero');
    if (hero) {
        // Test if the local background image loads
        const heroBgImg = new Image();
        heroBgImg.src = 'hero_bg.png';
        heroBgImg.onerror = () => {
            // If local background fails, switch to a premium Unsplash gym background
            hero.style.backgroundImage = "linear-gradient(90deg, rgba(10, 10, 10, 0.9) 30%, rgba(10, 10, 10, 0.2) 100%), url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop')";
        };

        window.addEventListener('scroll', () => {
            const scrollValue = window.scrollY;
            hero.style.backgroundPositionY = `${scrollValue * 0.5}px`;
        });
    }
});
