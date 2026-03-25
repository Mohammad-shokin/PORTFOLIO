// Mouse Follower Glow Effect
const cursorGlow = document.getElementById('cursor-glow');

document.addEventListener('mousemove', (e) => {
    // Offset translation handle in CSS
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
    cursorGlow.style.opacity = '1';
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Navbar height offset
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if(navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        }
    });
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Button Ripple Effect
const buttons = document.querySelectorAll('.btn-ripple');
buttons.forEach(btn => {
    btn.addEventListener('click', function (e) {
        let x = e.clientX - e.target.getBoundingClientRect().left;
        let y = e.clientY - e.target.getBoundingClientRect().top;

        let ripples = document.createElement('span');
        ripples.classList.add('ripple-element');
        ripples.style.left = x + 'px';
        ripples.style.top = y + 'px';
        
        this.appendChild(ripples);

        setTimeout(() => {
            ripples.remove();
        }, 600);
    });
});

// Intersection Observer for Section Fade-Ins
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.section-reveal, .reveal-left, .reveal-right, .split-reveal').forEach(section => {
    observer.observe(section);
});

// ==========================================
// 3D HOLOGRAPHIC TILT EFFECT FOR CARDS
// ==========================================
const tiltCards = document.querySelectorAll('.bento-card, .mega-project-card, .timeline-content, .cyber-cert-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element.
        const y = e.clientY - rect.top;  // y position within the element.
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculate rotation degrees (Max 8 degrees for purely premium feel)
        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;
        
        card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        card.style.transition = 'none';
        card.style.zIndex = '20';
        
        // Dynamic glare effect mapping to mouse cursor
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.6s ease';
        card.style.zIndex = '1';
    });
});

// ==========================================
// AJAX SECURE FORM SUBMISSION (No Redirects)
// ==========================================
const masterForm = document.getElementById('contact-master-form');
if (masterForm) {
    masterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = masterForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        
        btn.textContent = 'Processing Payload...';
        btn.style.opacity = '0.7';
        btn.style.pointerEvents = 'none';
        
        const formData = new FormData(masterForm);
        const data = Object.fromEntries(formData.entries());
        
        fetch('https://formsubmit.co/ajax/mohammadshokinkham@gmail.com', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(data => {
            if (data.success || data.success === "true") {
                // Mine Blast Pixel Glass Effect
                const tyScreen = document.getElementById('thank-you-screen');
                const finalCard = document.getElementById('final-ty-card');
                
                const btnRect = btn.getBoundingClientRect();
                const clickX = btnRect.left + btnRect.width / 2;
                const clickY = btnRect.top + btnRect.height / 2;
                
                // Clear form safely
                masterForm.reset();
                btn.textContent = originalText;
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
                
                // 1. Instantiate the Global Screen Shock
                document.body.classList.add('screen-shake');
                
                // 2. Generate the Glass Block Grid
                const mineGround = document.createElement('div');
                mineGround.id = 'pixel-mine-ground';
                document.body.appendChild(mineGround);
                
                const blockSize = 60; 
                const cols = Math.ceil(window.innerWidth / blockSize);
                const rows = Math.ceil(window.innerHeight / blockSize);
                
                mineGround.style.gridTemplateColumns = `repeat(${cols}, ${blockSize}px)`;
                mineGround.style.gridTemplateRows = `repeat(${rows}, ${blockSize}px)`;
                mineGround.classList.add('active'); // Grid becomes visible
                
                let maxDist = 0;
                let blocks = [];
                
                for(let r = 0; r < rows; r++) {
                    for(let c = 0; c < cols; c++) {
                        let bk = document.createElement('div');
                        bk.className = 'mine-block';
                        mineGround.appendChild(bk);
                        
                        let bX = (c * blockSize) + (blockSize/2);
                        let bY = (r * blockSize) + (blockSize/2);
                        let dist = Math.sqrt(Math.pow(bX - clickX, 2) + Math.pow(bY - clickY, 2));
                        if(dist > maxDist) maxDist = dist;
                        blocks.push({ el: bk, dist: dist });
                    }
                }
                
                // Reveal the precise Expanding Hole using CSS custom properties!
                tyScreen.style.setProperty('--click-x', clickX + 'px');
                tyScreen.style.setProperty('--click-y', clickY + 'px');
                tyScreen.classList.add('active');
                
                // 3. Erupt the blocks outward exactly like a ground blast
                setTimeout(() => {
                    document.body.classList.remove('screen-shake');
                    blocks.forEach((b) => {
                        let delay = (b.dist / maxDist) * 1000; // Hole expands over 1.0s
                        setTimeout(() => {
                            // Glass chunks violently drop and spin out of the screen!
                            b.el.style.transform = `translateY(120vh) rotate(${(Math.random()-0.5)*90}deg) scale(0.6)`;
                            b.el.style.opacity = '0';
                        }, delay);
                    });
                    setTimeout(() => {
                        finalCard.classList.add('morphed');
                        initCyberSnakeSentinel();
                    }, 1200);
                    
                    setTimeout(() => mineGround.remove(), 3500);
                    
                }, 100);
                
            } else {
                window.location.href = 'thanks.html'; 
            }
        })
        .catch(error => {
            btn.textContent = 'Systems Offline! Try Again.';
            btn.style.borderColor = '#FF0055';
            btn.style.color = '#FF0055';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
                btn.style.borderColor = 'var(--border-glass)';
                btn.style.color = 'var(--text-white)';
            }, 3000);
        });
    });

    // --- LARGER THAN LIFE: INVERSE KINEMATICS CYBER SENTINEL --- //
    // This entirely replaces the static image with a mathematically living entity!
    function initCyberSnakeSentinel() {
        const canvas = document.getElementById('cyber-snake-canvas');
        if (!canvas) return;
        canvas.classList.add('active');
        const ctx = canvas.getContext('2d');
        
        // Match window physically
        function resize() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        let target = { x: canvas.width / 2, y: canvas.height / 2 - 200 };
        let mouseActive = false;

        window.addEventListener('mousemove', (e) => {
            target.x = e.clientX;
            target.y = e.clientY;
            mouseActive = true;
        });

        const segments = 45; // Huge continuous body
        const segLength = 16;
        let snake = [];
        for(let i=0; i<segments; i++) snake.push({x: canvas.width/2, y: canvas.height + 200}); // Starts way underground!

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const time = Date.now() * 0.003;

            // Autonomous idle hover physics (Figure 8 biological tracking)
            if (!mouseActive) {
                target.x = canvas.width / 2 + Math.cos(time * 0.5) * 300;
                target.y = canvas.height / 2 - 100 + Math.sin(time) * 150;
            }

            // Head slithers specifically towards the target coordinates smoothly
            let dx = target.x - snake[0].x;
            let dy = target.y - snake[0].y;
            snake[0].x += dx * 0.04; 
            snake[0].y += dy * 0.04;

            // Add organic wiggle to head
            snake[0].x += Math.cos(time * 2) * 8;
            snake[0].y += Math.sin(time * 2) * 8;

            // Inverse Kinematics Segment Lock
            for(let i=1; i<segments; i++) {
                let dx = snake[i-1].x - snake[i].x;
                let dy = snake[i-1].y - snake[i].y;
                let angle = Math.atan2(dy, dx);
                snake[i].x = snake[i-1].x - Math.cos(angle) * segLength;
                snake[i].y = snake[i-1].y - Math.sin(angle) * segLength;
            }

            // Draw organic segmented body
            for(let i=1; i<segments; i++) {
                ctx.beginPath();
                ctx.moveTo(snake[i-1].x, snake[i-1].y);
                ctx.lineTo(snake[i].x, snake[i].y);
                
                // Pure biological tapering: Head is thickest, tail is thinnest
                const size = Math.max(1, 22 - (i * 0.45)); 
                ctx.strokeStyle = `hsla(${150 + i*1.5}, 100%, 50%, ${1 - (i/segments * 0.5)})`; 
                ctx.lineWidth = size;
                ctx.lineCap = 'round';
                ctx.shadowBlur = 20 - (i*0.3);
                ctx.shadowColor = '#00FF66';
                ctx.stroke();
            }

            // Draw Cyber Head (Viper Frame)
            let headAngle = Math.atan2(snake[0].y - snake[1].y, snake[0].x - snake[1].x);
            ctx.save();
            ctx.translate(snake[0].x, snake[0].y);
            ctx.rotate(headAngle);
            
            ctx.fillStyle = '#00F0FF';
            ctx.shadowBlur = 35;
            ctx.shadowColor = '#00F0FF';
            ctx.beginPath();
            ctx.moveTo(25, 0);   
            ctx.lineTo(-5, -18); 
            ctx.lineTo(-15, 0);  
            ctx.lineTo(-5, 18);  
            ctx.closePath();
            ctx.fill();

            // Viper Eyes
            ctx.fillStyle = '#050505';
            ctx.shadowBlur = 0;
            ctx.beginPath(); ctx.ellipse(8, -7, 6, 2, 0, 0, Math.PI*2); ctx.fill(); 
            ctx.beginPath(); ctx.ellipse(8, 7, 6, 2, 0, 0, Math.PI*2); ctx.fill();

            // Flickering Split Tongue
            if (Math.sin(time * 10) > 0.4) {
                ctx.strokeStyle = '#FF0055';
                ctx.lineWidth = 2.5;
                ctx.beginPath();
                ctx.moveTo(25, 0);   
                ctx.lineTo(45, 0);   
                ctx.lineTo(55, -8);  
                ctx.moveTo(45, 0);   
                ctx.lineTo(55, 8);   
                ctx.stroke();
            }
            ctx.restore();

            requestAnimationFrame(animate);
        }
        animate();
    }

// Close Thank You Overlay Functionality
const closeThanksBtn = document.getElementById('close-thank-you');
if (closeThanksBtn) {
    closeThanksBtn.addEventListener('click', () => {
        document.getElementById('thank-you-screen').classList.remove('active');
        const canvas = document.getElementById('cyber-snake-canvas');
        if(canvas) canvas.classList.remove('active');
    });
}
}
