document.addEventListener('DOMContentLoaded', () => {
    
    /* --- Mobile Menu Toggle --- */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const closeMenuBtn = document.getElementById('closeMenuBtn');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');

    if (mobileMenuBtn && closeMenuBtn && mobileMenuOverlay) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });

        closeMenuBtn.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    /* --- Tabs Switching Logic --- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and panes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked button and corresponding pane
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Adjust scroll position slightly to align tab content
            window.scrollTo({
                top: document.querySelector('.tabs-nav').offsetTop - 20,
                behavior: 'smooth'
            });
        });
    });

    /* --- Read More Expand/Collapse --- */
    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    
    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const descText = e.target.previousElementSibling;
            if (descText.classList.contains('text-truncate')) {
                descText.classList.remove('text-truncate');
                e.target.textContent = 'read less';
            } else {
                descText.classList.add('text-truncate');
                e.target.textContent = 'read more';
            }
        });
    });

    /* --- Smooth Scrolling for Category Click --- */
    const categoryLinks = document.querySelectorAll('.category-list a');
    
    categoryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Account for sticky header/tabs offset
                const yOffset = -150; 
                const y = targetSection.getBoundingClientRect().top + window.pageYOffset + yOffset;
                
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    });

    /* --- Active Category Highlight on Scroll --- */
    const categorySections = document.querySelectorAll('.category-section');
    const sidebarListItems = document.querySelectorAll('.category-list li');

    window.addEventListener('scroll', () => {
        // Only run check if order tab is active
        if (!document.getElementById('order-tab').classList.contains('active')) return;

        let current = '';
        const scrollPosition = window.scrollY;

        categorySections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Magic offset value for sticky headers
            if (scrollPosition >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        if (current) {
            sidebarListItems.forEach(li => {
                li.classList.remove('active');
                if (li.querySelector('a').getAttribute('href').substring(1) === current) {
                    li.classList.add('active');
                    
                    // Scroll sidebar to keep active item in view (for mobile view primarily)
                    const activeLink = li;
                    const sidebar = document.querySelector('.category-sidebar');
                    if(window.innerWidth <= 768) {
                        const scrollLeftPos = activeLink.offsetLeft - (sidebar.offsetWidth / 2) + (activeLink.offsetWidth / 2);
                        sidebar.scrollTo({
                            left: scrollLeftPos,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        }
    });

    /* --- Basic Cart Logic (Bonus) --- */
    const addBtns = document.querySelectorAll('.btn-add');
    const cartBanner = document.getElementById('cartBanner');
    const cartCountEl = document.getElementById('cartCount');
    const cartTotalEl = document.getElementById('cartTotal');
    
    let cartItems = 0;
    let cartTotal = 0;

    addBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Find price element relative to the clicked button
            const foodCard = e.target.closest('.food-card');
            const priceText = foodCard.querySelector('.food-price').textContent;
            
            // Extract number from string like '₹899'
            const price = parseInt(priceText.replace(/\D/g, ''));
            
            // Change button state
            btn.textContent = 'ADDED';
            btn.style.backgroundColor = 'var(--bg-light)';
            btn.style.color = 'var(--text-muted)';
            
            // Update cart logic
            cartItems++;
            cartTotal += price;
            
            // Update UI
            cartCountEl.textContent = `${cartItems} item${cartItems > 1 ? 's' : ''}`;
            cartTotalEl.textContent = `₹${cartTotal}`;
            
            // Show banner
            cartBanner.classList.remove('hidden');
            
            // Reset button text after 2 seconds (optional UX)
            setTimeout(() => {
                btn.textContent = 'ADD';
                btn.style.backgroundColor = '';
                btn.style.color = '';
            }, 2000);
        });
    });
});
