document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll Effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open');
            // Toggle hamburger icon animation
            const spans = menuToggle.querySelectorAll('span');
            if (navLinks.classList.contains('active')) {
                spans[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Close menu on link click
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }

    // 3. Active Nav Link on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });
    });

    // 4. Light/Dark Theme Switcher with Persistence
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        if (document.body.classList.contains('light-theme')) {
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });

    // 5. Live Search and Category Filtering
    const searchInput = document.getElementById('toolSearch');
    const filterTabs = document.querySelectorAll('.filter-tab');
    const toolItems = document.querySelectorAll('.script-card-item');

    function filterTools() {
        const query = searchInput.value.toLowerCase().trim();
        const activeTab = document.querySelector('.filter-tab.active');
        const activeFilter = activeTab ? activeTab.getAttribute('data-filter') : 'all';

        toolItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            const itemName = item.getAttribute('data-name');
            
            const matchesCategory = (activeFilter === 'all' || itemCategory === activeFilter);
            const matchesSearch = (!query || itemName.includes(query));

            if (matchesCategory && matchesSearch) {
                item.style.display = '';
                // Add fade-in animation trigger
                item.style.opacity = '0';
                setTimeout(() => {
                    item.style.transition = 'opacity 0.4s ease';
                    item.style.opacity = '1';
                }, 50);
            } else {
                item.style.display = 'none';
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', filterTools);
    }

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterTools();
        });
    });
    // 6. FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    // 9. Order Helper Message Generator & Copy
    const helperService = document.getElementById('helperService');
    const helperChecks = document.querySelectorAll('.helper-check');
    const helperNotes = document.getElementById('helperNotes');
    const messagePreview = document.getElementById('messagePreview');
    const copyMessageBtn = document.getElementById('copyMessageBtn');
    const copyToast = document.getElementById('copyToast');

    function updatePreview() {
        if (!helperService || !messagePreview) return;
        
        const service = helperService.value;
        const notes = helperNotes ? helperNotes.value.trim() : '';
        
        let checkedFeatures = [];
        helperChecks.forEach(check => {
            if (check.checked) {
                checkedFeatures.push(check.value);
            }
        });
        
        let messageText = `Ù…Ø±Ø­Ø¨Ø§Ù‹ Ù…ØªØ¬Ø± ZeroOne StoreØŒ\n`;
        messageText += `Ø£ÙˆØ¯ Ø·Ù„Ø¨ ÙˆØ¨Ø±Ù…Ø¬Ø© Ø§Ù„Ø®Ø¯Ù…Ø© Ø§Ù„ØªØ§Ù„ÙŠØ©:\n`;
        messageText += `*Ù†ÙˆØ¹ Ø§Ù„Ù†Ø¸Ø§Ù…/Ø§Ù„Ø¨ÙˆØª:* ${service}\n\n`;
        
        if (checkedFeatures.length > 0) {
            messageText += `*Ø§Ù„Ù…ÙŠØ²Ø§Øª Ø§Ù„Ù…Ø·Ù„ÙˆØ¨Ø©:*\n`;
            checkedFeatures.forEach(feat => {
                messageText += `- ${feat}\n`;
            });
            messageText += `\n`;
        }
        
        if (notes) {
            messageText += `*ØªÙØ§ØµÙŠÙ„ ÙˆÙ…Ù„Ø§Ø­Ø¸Ø§Øª Ø¥Ø¶Ø§ÙÙŠØ©:*\n${notes}\n\n`;
        }
        
        messageText += `Ø´ÙƒØ±Ø§Ù‹ Ù„ÙƒÙ…ØŒ Ø¨Ø§Ù†ØªØ¸Ø§Ø± Ø§Ù„ØªÙØ§ØµÙŠÙ„ Ù„Ù„Ø¨Ø¯Ø¡.`;
        
        messagePreview.innerText = messageText;
    }

    if (helperService) {
        helperService.addEventListener('change', updatePreview);
    }
    helperChecks.forEach(check => {
        check.addEventListener('change', updatePreview);
    });
    if (helperNotes) {
        helperNotes.addEventListener('input', updatePreview);
    }

    // Initialize preview
    updatePreview();

    // Copy to clipboard â€” now opens Thank You Popup
    const thankYouOverlay = document.getElementById('thankYouOverlay');
    const thankYouClose   = document.getElementById('thankYouClose');
    const thankYouGoBtn   = document.getElementById('thankYouGoBtn');

    if (copyMessageBtn) {
        copyMessageBtn.addEventListener('click', () => {
            const textToCopy = messagePreview.innerText;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                // Show thank-you popup instead of old toast
                if (thankYouOverlay) {
                    thankYouOverlay.classList.add('active');
                }
            }).catch(err => {
                console.error('Failed to copy message: ', err);
                window.open('https://www.instagram.com/0_1store_/', '_blank');
            });
        });
    }

    // Thank You popup close & go-to-instagram
    if (thankYouClose) {
        thankYouClose.addEventListener('click', () => {
            thankYouOverlay.classList.remove('active');
        });
    }

    if (thankYouGoBtn) {
        thankYouGoBtn.addEventListener('click', () => {
            thankYouOverlay.classList.remove('active');
            window.open('https://www.instagram.com/0_1store_/', '_blank');
        });
    }

    // Close popup when clicking outside modal
    if (thankYouOverlay) {
        thankYouOverlay.addEventListener('click', (e) => {
            if (e.target === thankYouOverlay) {
                thankYouOverlay.classList.remove('active');
            }
        });
    }

    // 10. Canvas Particles Background
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };
        
        function resizeCanvas() {
            if (!canvas) return;
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        }
        
        window.addEventListener('resize', resizeCanvas);
        
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
        });
        
        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });
        
        class Particle {
            constructor(x, y) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 2 + 1;
                this.baseX = this.x;
                this.baseY = this.y;
                this.speedX = (Math.random() - 0.5) * 0.8;
                this.speedY = (Math.random() - 0.5) * 0.8;
            }
            
            update() {
                if (mouse.x !== null && mouse.y !== null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < mouse.radius) {
                        let force = (mouse.radius - distance) / mouse.radius;
                        let directionX = dx / distance;
                        let directionY = dy / distance;
                        
                        this.x -= directionX * force * 5;
                        this.y -= directionY * force * 5;
                    }
                }
                
                this.x += this.speedX;
                this.y += this.speedY;
                
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            
            draw() {
                ctx.fillStyle = document.body.classList.contains('light-theme') ? 'rgba(138, 43, 226, 0.4)' : 'rgba(0, 242, 254, 0.4)';
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        
        function initParticles() {
            particles = [];
            const numberOfParticles = Math.min(Math.floor((canvas.width * canvas.height) / 15000), 100);
            
            for (let i = 0; i < numberOfParticles; i++) {
                let x = Math.random() * canvas.width;
                let y = Math.random() * canvas.height;
                particles.push(new Particle(x, y));
            }
        }
        
        function connectParticles() {
            let opacityValue = 1;
            const isLightTheme = document.body.classList.contains('light-theme');
            
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    let dx = particles[a].x - particles[b].x;
                    let dy = particles[a].y - particles[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 120) {
                        opacityValue = 1 - (distance / 120);
                        ctx.strokeStyle = isLightTheme ? `rgba(138, 43, 226, ${opacityValue * 0.15})` : `rgba(0, 242, 254, ${opacityValue * 0.15})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }
        
        let isTabActive = true;
        document.addEventListener('visibilitychange', () => {
            isTabActive = !document.hidden;
        });
        
        function animate() {
            if (isTabActive) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                for (let i = 0; i < particles.length; i++) {
                    particles[i].update();
                    particles[i].draw();
                }
                connectParticles();
            }
            requestAnimationFrame(animate);
        }
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        initParticles();
        animate();
    }

    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    // 11. LOADING SCREEN â€” hide after 2s
    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            // Remove from DOM after transition
            setTimeout(() => loadingScreen.remove(), 700);
        }, 2000);
    }

    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    // 12. BACK TO TOP BUTTON
    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    // 13. LAZY LOADING for images
    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        const imgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    imgObserver.unobserve(img);
                }
            });
        });
        lazyImages.forEach(img => imgObserver.observe(img));
    }

    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    // 14. PWA Service Worker Registration
    // â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js').catch(() => {
                // SW registration is optional, fail silently
            });
        });
    }

    // ─────────────────────────────────────────────
    // 15. SCROLL REVEAL — IntersectionObserver
    // ─────────────────────────────────────────────

    // Add reveal classes to feature cards, step cards, tech cards, section headers
    document.querySelectorAll('.feature-card').forEach((el, i) => {
        el.classList.add('reveal-card');
    });
    document.querySelectorAll('.step-card').forEach((el, i) => {
        el.classList.add('reveal-up');
    });
    document.querySelectorAll('.tech-card:not(.tech-featured)').forEach((el, i) => {
        el.classList.add('reveal-card');
    });
    document.querySelectorAll('.tech-card.tech-featured').forEach(el => {
        el.classList.add('reveal-up');
    });
    document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.add('reveal-up');
    });

    // Observer
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target); // fire once
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    // Observe all reveal elements
    document.querySelectorAll('.reveal-card, .reveal-up, .reveal-left, .reveal-right').forEach(el => {
        revealObserver.observe(el);
    });

});

