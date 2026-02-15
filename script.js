document.addEventListener('DOMContentLoaded', () => {

    // ==================== PARTICLE SYSTEM ====================
    const particleContainer = document.getElementById('hero-particles');
    const PARTICLE_COUNT = 40;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDuration = `${6 + Math.random() * 6}s`;
        particle.style.animationDelay = `${Math.random() * 8}s`;
        particle.style.width = particle.style.height = `${2 + Math.random() * 4}px`;
        particle.style.opacity = 0;
        particleContainer.appendChild(particle);
    }

    // ==================== CURSOR GLOW ====================
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.left = `${mouseX}px`;
        cursorGlow.style.top = `${mouseY}px`;
        cursorGlow.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
    });

    // Card mouse tracking for radial gradient hover
    document.querySelectorAll('.menu-item').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x}%`);
            card.style.setProperty('--mouse-y', `${y}%`);
        });
    });

    // ==================== MENU ====================
    const menuItems = [
        { name: 'Espresso', description: 'Rich, bold, and full of character. A true classic for purists.', price: '$3.50', category: 'Hot', icon: '☕', image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop&q=80', rating: 4.7, reviews: 234, sold: 1850, bestseller: false },
        { name: 'Cappuccino', description: 'Velvety foam over a double shot. The perfect morning ritual.', price: '$4.50', category: 'Hot', icon: '☕', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop&q=80', rating: 4.9, reviews: 512, sold: 3200, bestseller: true },
        { name: 'Latte', description: 'Smooth espresso with silky steamed milk. Comforting and creamy.', price: '$4.75', category: 'Hot', icon: '☕', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop&q=80', rating: 4.6, reviews: 189, sold: 1420, bestseller: false },
        { name: 'Cold Brew', description: 'Steeped for 12 hours. Incredibly smooth and naturally sweet.', price: '$4.25', category: 'Cold', icon: '🧊', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=400&h=300&fit=crop&q=80', rating: 4.8, reviews: 378, sold: 2750, bestseller: true },
        { name: 'Iced Americano', description: 'Bold espresso chilled over ice. Crisp and refreshing.', price: '$3.75', category: 'Cold', icon: '🧊', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop&q=80', rating: 4.5, reviews: 156, sold: 980, bestseller: false },
        { name: 'Mocha', description: 'Espresso meets rich chocolate and steamed milk. Pure indulgence.', price: '$5.00', category: 'Hot', icon: '☕', image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop&q=80', rating: 4.7, reviews: 298, sold: 2100, bestseller: false }
    ];

    function renderStars(rating) {
        const full = Math.floor(rating);
        const half = rating % 1 >= 0.5 ? 1 : 0;
        const empty = 5 - full - half;
        return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
    }

    const menuContainer = document.getElementById('menu-container');

    function renderMenu(filter = 'all') {
        menuContainer.innerHTML = '';
        const filteredItems = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);

        filteredItems.forEach((item, index) => {
            const el = document.createElement('div');
            el.classList.add('menu-item', 'fade-in-up');
            el.style.setProperty('--delay', `${index * 0.1}s`);

            const bestsellerBadge = item.bestseller
                ? '<span class="menu-bestseller">🔥 BESTSELLER</span>'
                : '';

            el.innerHTML = `
                <div class="menu-item-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" />
                    <span class="category-tag category-${item.category.toLowerCase()}">${item.category}</span>
                    ${bestsellerBadge}
                </div>
                <div class="menu-item-body">
                    <div class="menu-item-header">
                        <h3>${item.icon} ${item.name}</h3>
                        <span class="price">${item.price}</span>
                    </div>
                    <div class="menu-item-rating">
                        <span class="rating-stars">${renderStars(item.rating)}</span>
                        <span class="rating-score">${item.rating}</span>
                        <span class="rating-count">(${item.reviews})</span>
                        <span class="rating-sold">${item.sold.toLocaleString()}+ sold</span>
                    </div>
                    <p>${item.description}</p>
                    <button class="menu-buy-btn" data-name="${item.name}" data-price="${item.price}" data-image="${item.image}">Buy Now</button>
                </div>
            `;
            menuContainer.appendChild(el);

            // Observe for animation
            observer.observe(el);

            // Card mouse tracking
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                el.style.setProperty('--mouse-x', `${x}%`);
                el.style.setProperty('--mouse-y', `${y}%`);
            });
        });
    }

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenu(btn.dataset.filter);
        });
    });

    // ==================== INTERSECTION OBSERVER ====================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .anim-reveal').forEach(el => {
        observer.observe(el);
    });

    // Initial menu render
    renderMenu();

    // ==================== HEADER ====================
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Toggle scrolled class
        if (scrolled > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Parallax Hero Content
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = Math.max(0, 1 - scrolled / 600);
        }
    });

    // ==================== COUNTER ANIMATION ====================
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let current = 0;
                const increment = target / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    el.textContent = Math.floor(current);
                }, 25);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(el => {
        counterObserver.observe(el);
    });

    // ==================== ACTIVE NAV LINK ON SCROLL ====================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ==================== HAMBURGER MENU ====================
    const hamburger = document.getElementById('hamburger');
    const navLinksEl = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksEl.classList.toggle('open');
    });

    // Close mobile menu on link click
    navLinksEl.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksEl.classList.remove('open');
        });
    });

    // ==================== SMOOTH REVEAL ON LOAD ====================
    window.addEventListener('load', () => {
        document.body.style.opacity = '1';
    });

    // ==================== SHOPPING CART ====================
    let cart = JSON.parse(localStorage.getItem('aromaCart') || '[]');

    function saveCart() {
        localStorage.setItem('aromaCart', JSON.stringify(cart));
    }

    function updateCartBadge() {
        const badge = document.getElementById('cart-badge');
        const total = cart.reduce((sum, item) => sum + item.qty, 0);
        badge.textContent = total;
        if (total > 0) {
            badge.classList.add('visible');
            badge.classList.remove('bump');
            void badge.offsetWidth;
            badge.classList.add('bump');
        } else {
            badge.classList.remove('visible');
        }
    }

    function renderCartItems() {
        const container = document.getElementById('cart-items');
        const emptyEl = document.getElementById('cart-empty');
        const footer = document.getElementById('cart-footer');

        if (cart.length === 0) {
            container.innerHTML = '';
            container.appendChild(emptyEl.cloneNode ? createEmptyState() : emptyEl);
            footer.style.display = 'none';
            return;
        }

        footer.style.display = '';
        container.innerHTML = '';

        cart.forEach((item, i) => {
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img class="cart-item-img" src="${item.image}" alt="${item.name}" />
                <div class="cart-item-info">
                    <span class="cart-item-name">${item.name}</span>
                    <span class="cart-item-price">${item.price}</span>
                    <div class="cart-item-controls">
                        <button class="cart-qty-btn" data-action="dec" data-index="${i}">−</button>
                        <span class="cart-item-qty">${item.qty}</span>
                        <button class="cart-qty-btn" data-action="inc" data-index="${i}">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" data-index="${i}">✕</button>
            `;
            container.appendChild(div);
        });

        // Update totals
        const subtotal = cart.reduce((sum, item) => {
            return sum + (parseFloat(item.price.replace('$', '')) * item.qty);
        }, 0);
        const tax = subtotal * 0.08;
        const total = subtotal + tax;

        document.getElementById('cart-subtotal').textContent = '$' + subtotal.toFixed(2);
        document.getElementById('cart-tax').textContent = '$' + tax.toFixed(2);
        document.getElementById('cart-total').textContent = '$' + total.toFixed(2);
    }

    function createEmptyState() {
        const div = document.createElement('div');
        div.className = 'cart-empty';
        div.innerHTML = `
            <span class="cart-empty-icon">☕</span>
            <p>Your cart is empty</p>
            <span class="cart-empty-hint">Add some delicious coffee!</span>
        `;
        return div;
    }

    function addToCart(name, price, image) {
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name, price, image, qty: 1 });
        }
        saveCart();
        updateCartBadge();
        renderCartItems();
    }

    // Toggle cart panel
    const cartPanel = document.getElementById('cart-panel');
    const cartOverlay = document.getElementById('cart-overlay');

    function openCart() {
        cartPanel.classList.add('open');
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartPanel.classList.remove('open');
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    document.getElementById('cart-icon-btn').addEventListener('click', openCart);
    document.getElementById('cart-close-btn').addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Cart item controls (event delegation)
    document.getElementById('cart-items').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        const removeBtn = e.target.closest('.cart-item-remove');

        if (btn) {
            const idx = parseInt(btn.dataset.index);
            if (btn.dataset.action === 'inc') {
                cart[idx].qty++;
            } else if (btn.dataset.action === 'dec') {
                cart[idx].qty--;
                if (cart[idx].qty <= 0) cart.splice(idx, 1);
            }
            saveCart();
            updateCartBadge();
            renderCartItems();
        }

        if (removeBtn) {
            const idx = parseInt(removeBtn.dataset.index);
            cart.splice(idx, 1);
            saveCart();
            updateCartBadge();
            renderCartItems();
        }
    });

    // Buy Now buttons (event delegation on menu container)
    document.getElementById('menu-container').addEventListener('click', (e) => {
        const buyBtn = e.target.closest('.menu-buy-btn');
        if (!buyBtn) return;

        const { name, price, image } = buyBtn.dataset;
        addToCart(name, price, image);

        // Visual feedback
        buyBtn.textContent = 'Added ✓';
        buyBtn.classList.add('added');
        setTimeout(() => {
            buyBtn.textContent = 'Buy Now';
            buyBtn.classList.remove('added');
        }, 1200);
    });

    // Init cart on load
    updateCartBadge();
    renderCartItems();

    // ==================== COFFEE QUIZ ====================
    const quizAnswers = [];
    let currentQuestion = 1;
    const totalQuestions = 4;

    const coffeeResults = {
        espresso: {
            name: 'Espresso',
            icon: '☕',
            desc: 'You\'re a no-nonsense coffee lover who appreciates intensity and bold character. A shot of pure espresso is your soulmate — strong, direct, and unforgettable.',
            traits: [
                { label: 'Bold', color: 'copper' },
                { label: 'Intense', color: 'rose' },
                { label: 'Classic', color: 'gold' }
            ]
        },
        cappuccino: {
            name: 'Cappuccino',
            icon: '☕',
            desc: 'You love balance — the perfect harmony of bold espresso and creamy foam. A cappuccino is like a warm hug in a cup, just like you!',
            traits: [
                { label: 'Balanced', color: 'gold' },
                { label: 'Creamy', color: 'copper' },
                { label: 'Warm', color: 'rose' }
            ]
        },
        latte: {
            name: 'Latte',
            icon: '🥛',
            desc: 'Smooth, gentle, and easy-going — that\'s you and your latte. You appreciate the finer things and love a silky, comforting experience.',
            traits: [
                { label: 'Smooth', color: 'gold' },
                { label: 'Comforting', color: 'emerald' },
                { label: 'Elegant', color: 'sapphire' }
            ]
        },
        mocha: {
            name: 'Mocha',
            icon: '🍫',
            desc: 'Life is sweet and so is your coffee! You bring joy to every room. A mocha — the perfect blend of coffee and chocolate — is your match made in heaven.',
            traits: [
                { label: 'Sweet', color: 'rose' },
                { label: 'Indulgent', color: 'copper' },
                { label: 'Fun', color: 'gold' }
            ]
        },
        coldBrew: {
            name: 'Cold Brew',
            icon: '🧊',
            desc: 'Cool, calm, and collected. You march to your own beat and prefer things smooth and refreshing. Cold brew\'s patient 12-hour steep mirrors your laid-back style.',
            traits: [
                { label: 'Chill', color: 'sapphire' },
                { label: 'Smooth', color: 'emerald' },
                { label: 'Refreshing', color: 'gold' }
            ]
        },
        icedAmericano: {
            name: 'Iced Americano',
            icon: '🧊',
            desc: 'Bold meets refreshing — you want the best of both worlds. An Iced Americano gives you that crisp, energizing kick without weighing you down.',
            traits: [
                { label: 'Energetic', color: 'copper' },
                { label: 'Crisp', color: 'sapphire' },
                { label: 'Adventurous', color: 'emerald' }
            ]
        }
    };

    function getRecommendation(answers) {
        const scores = {
            espresso: 0,
            cappuccino: 0,
            latte: 0,
            mocha: 0,
            coldBrew: 0,
            icedAmericano: 0
        };

        // Q1: Morning vibe
        const q1 = answers[0];
        if (q1 === 'bold') { scores.espresso += 3; scores.icedAmericano += 1; }
        if (q1 === 'smooth') { scores.latte += 3; scores.cappuccino += 2; }
        if (q1 === 'sweet') { scores.mocha += 3; scores.cappuccino += 1; }
        if (q1 === 'chill') { scores.coldBrew += 3; scores.icedAmericano += 2; }

        // Q2: Flavor
        const q2 = answers[1];
        if (q2 === 'pure') { scores.espresso += 3; scores.icedAmericano += 2; }
        if (q2 === 'creamy') { scores.latte += 3; scores.cappuccino += 2; }
        if (q2 === 'chocolate') { scores.mocha += 3; }
        if (q2 === 'fruity') { scores.coldBrew += 3; scores.icedAmericano += 1; }

        // Q3: Strength
        const q3 = answers[2];
        if (q3 === 'strong') { scores.espresso += 3; scores.icedAmericano += 1; }
        if (q3 === 'medium') { scores.cappuccino += 2; scores.latte += 1; scores.coldBrew += 1; }
        if (q3 === 'light') { scores.latte += 2; scores.mocha += 2; }
        if (q3 === 'none') { scores.coldBrew += 2; scores.mocha += 1; scores.cappuccino += 1; }

        // Q4: Moment
        const q4 = answers[3];
        if (q4 === 'work') { scores.espresso += 2; scores.icedAmericano += 1; }
        if (q4 === 'relax') { scores.latte += 2; scores.cappuccino += 2; }
        if (q4 === 'social') { scores.mocha += 2; scores.cappuccino += 1; }
        if (q4 === 'adventure') { scores.coldBrew += 2; scores.icedAmericano += 2; }

        // Find the highest
        let best = 'espresso';
        let bestScore = 0;
        for (const [key, score] of Object.entries(scores)) {
            if (score > bestScore) {
                bestScore = score;
                best = key;
            }
        }
        return coffeeResults[best];
    }

    function updateProgress(step) {
        const bar = document.getElementById('quiz-progress-bar');
        const percentage = ((step - 1) / totalQuestions) * 100;
        bar.style.width = percentage + '%';

        document.querySelectorAll('.quiz-step').forEach(s => {
            const sStep = parseInt(s.dataset.step);
            s.classList.remove('active', 'completed');
            if (sStep < step) s.classList.add('completed');
            if (sStep === step) s.classList.add('active');
        });
    }

    function showQuestion(num) {
        document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
        const next = document.querySelector(`.quiz-question[data-question="${num}"]`);
        if (next) {
            next.classList.remove('active');
            // Force reflow for animation
            void next.offsetWidth;
            next.classList.add('active');
        }
        updateProgress(num);
    }

    function spawnConfetti() {
        const container = document.getElementById('quiz-result-particles');
        container.innerHTML = '';
        const colors = ['#C9A96E', '#B87333', '#D4956A', '#C97878', '#6B8CAE', '#6B9E7A', '#D4A24E', '#E8D5A8'];
        for (let i = 0; i < 30; i++) {
            const dot = document.createElement('div');
            dot.classList.add('quiz-confetti');
            dot.style.left = Math.random() * 100 + '%';
            dot.style.top = Math.random() * 40 + '%';
            dot.style.background = colors[Math.floor(Math.random() * colors.length)];
            dot.style.animationDelay = (Math.random() * 0.5) + 's';
            dot.style.animationDuration = (1.5 + Math.random()) + 's';
            container.appendChild(dot);
        }
    }

    function showResult() {
        const result = getRecommendation(quizAnswers);

        document.getElementById('quiz-questions').style.display = 'none';
        document.querySelector('.quiz-progress').style.display = 'none';

        const resultEl = document.getElementById('quiz-result');
        document.getElementById('quiz-result-badge').textContent = result.icon;
        document.getElementById('quiz-result-coffee').textContent = result.name;
        document.getElementById('quiz-result-desc').textContent = result.desc;

        const traitsEl = document.getElementById('quiz-result-traits');
        traitsEl.innerHTML = '';
        result.traits.forEach(t => {
            const span = document.createElement('span');
            span.className = `quiz-trait quiz-trait-${t.color}`;
            span.textContent = t.label;
            traitsEl.appendChild(span);
        });

        // Complete progress
        document.querySelectorAll('.quiz-step').forEach(s => s.classList.add('completed'));
        document.getElementById('quiz-progress-bar').style.width = '100%';

        resultEl.classList.add('active');
        spawnConfetti();
    }

    // Option click handler
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', () => {
            const question = option.closest('.quiz-question');
            const qNum = parseInt(question.dataset.question);

            // Mark selected
            question.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');

            // Store answer
            quizAnswers[qNum - 1] = option.dataset.value;

            // Advance after brief delay for visual feedback
            setTimeout(() => {
                if (qNum < totalQuestions) {
                    currentQuestion = qNum + 1;
                    showQuestion(currentQuestion);
                } else {
                    showResult();
                }
            }, 350);
        });
    });

    // Restart
    document.getElementById('quiz-restart').addEventListener('click', () => {
        quizAnswers.length = 0;
        currentQuestion = 1;

        document.getElementById('quiz-result').classList.remove('active');
        document.getElementById('quiz-questions').style.display = '';
        document.querySelector('.quiz-progress').style.display = '';

        document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));

        showQuestion(1);
    });

    // ==================== NEWSLETTER SIGNUP ====================
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            const successMsg = document.getElementById('newsletter-success');
            const inputWrap = newsletterForm.querySelector('.newsletter-input-wrap');
            const hint = newsletterForm.querySelector('.newsletter-hint');

            if (!emailInput.value) return;

            // Hide input, show success
            inputWrap.style.display = 'none';
            if (hint) hint.style.display = 'none';
            successMsg.classList.add('visible');

            // Reset after a few seconds
            setTimeout(() => {
                inputWrap.style.display = '';
                if (hint) hint.style.display = '';
                successMsg.classList.remove('visible');
                emailInput.value = '';
            }, 4000);
        });
    }

});
