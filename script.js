 // Initialize Swiper for reviews section
        var swiper = new Swiper(".mySwiper", {
            loop: true,
            navigation: {
                nextEl: "#next",
                prevEl: "#prev",
            },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
        });

        // DOM Elements
        const cartIcon = document.querySelector('.cart-icon');
        const cartTab = document.querySelector('.cart-tab');
        const closeBtn = document.querySelector('.close-btn');
        const cardList = document.querySelector('.card-list');
        const cartList = document.querySelector('.cart-list');
        const cartTotal = document.querySelector('.cart-total');
        const cartValue = document.querySelector('.cart-value');
        const hamBurger = document.querySelector('.hamburger');
        const mobileMenu = document.querySelector('.mobile-menu');
        const bars = document.querySelector('.fa-bars');
        const newsletterBtn = document.querySelector('.newsletter-btn');
        const newsletterInput = document.querySelector('.newsletter-input');
        const successMessage = document.querySelector('.success-message');
        const newsletterSection = document.querySelector('.newsletter-section');

        // Event Listeners
        cartIcon.addEventListener('click', () => cartTab.classList.add('cart-tab-active'));
        closeBtn.addEventListener('click', () => cartTab.classList.remove('cart-tab-active'));
        hamBurger.addEventListener('click', () => {
            mobileMenu.classList.toggle('mobile-menu-active');
            bars.classList.toggle('fa-bars');
            bars.classList.toggle('fa-xmark');
        });

        // Newsletter subscription
        newsletterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (newsletterInput.value && isValidEmail(newsletterInput.value)) {
                // Create confetti effect
                createConfetti();
                
                // Show success message
                successMessage.classList.add('active');
                
                // Reset input
                newsletterInput.value = '';
                
                // Hide success message after 3 seconds
                setTimeout(() => {
                    successMessage.classList.remove('active');
                }, 3000);
            } else {
                // Shake animation for invalid input
                newsletterInput.style.animation = 'shake 0.5s';
                setTimeout(() => {
                    newsletterInput.style.animation = '';
                }, 500);
            }
        });

        // Email validation
        function isValidEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        // Confetti effect
        function createConfetti() {
            const colors = ['#f2bd12', '#ff9e1f', '#ff6b35', '#4ecdc4', '#ff6b6b'];
            
            for (let i = 0; i < 50; i++) {
                const confetti = document.createElement('div');
                confetti.classList.add('confetti');
                
                const size = Math.random() * 10 + 5;
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                confetti.style.width = `${size}px`;
                confetti.style.height = `${size}px`;
                confetti.style.backgroundColor = color;
                confetti.style.left = `${Math.random() * 100}%`;
                confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
                
                newsletterSection.appendChild(confetti);
                
                // Remove confetti after animation completes
                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }
        }

        // Close cart when clicking outside
        document.addEventListener('click', (e) => {
            if (!cartTab.contains(e.target) && !cartIcon.contains(e.target) && cartTab.classList.contains('cart-tab-active')) {
                cartTab.classList.remove('cart-tab-active');
            }
        });

        // Close mobile menu when clicking on a link
        const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');
        mobileMenuLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('mobile-menu-active');
                bars.classList.add('fa-bars');
                bars.classList.remove('fa-xmark');
            });
        });

        // Product data
        let productList = [];
        let cartProduct = [];

        // Update cart totals
        const updateTotals = () => {
            let totalPrice = 0;
            let totalQuantity = 0;

            document.querySelectorAll('.item').forEach(item => {
                const quantity = parseInt(item.querySelector('.quantity-value').textContent);
                const price = parseFloat(item.querySelector('.item-total').textContent.replace('$', ''));
                
                totalPrice += price;
                totalQuantity += quantity;
            });
            
            cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
            cartValue.textContent = totalQuantity;
        }

        // Display product cards
        const showCards = () => {
            productList.forEach(product => {
                const orderCard = document.createElement('div');
                orderCard.classList.add('order-card');
                orderCard.setAttribute('data-id', product.id);

                orderCard.innerHTML = `
                    <div class="card-image">
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <h4>${product.name}</h4>
                    <h4 class="price">${product.price}</h4>
                    <a href="#" class="btn card-btn">Add to Cart</a>
                `;
                
                cardList.appendChild(orderCard);

                const cardBtn = orderCard.querySelector('.card-btn');
                cardBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    addToCart(product);
                });
            });
        };

        // Add product to cart
        const addToCart = (product) => {
            const existingProduct = cartProduct.find(item => item.id === product.id);
            
            if (existingProduct) {
                alert('Item already in your cart!');
                return;
            }
            
            cartProduct.push(product);
            let quantity = 1;
            let price = parseFloat(product.price.replace('$', ''));

            const cartItem = document.createElement('div');
            cartItem.classList.add('item');
            cartItem.setAttribute('data-id', product.id);

            cartItem.innerHTML = `
                <div class="item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="detail">
                    <h4>${product.name}</h4>
                    <h4 class="item-total">$${(price * quantity).toFixed(2)}</h4>
                </div>
                <div class="flex">
                    <a href="#" class="quantity-btn minus">
                        <i class="fa-solid fa-minus"></i>
                    </a>
                    <h4 class="quantity-value">${quantity}</h4>
                    <a href="#" class="quantity-btn plus">
                        <i class="fa-solid fa-plus"></i>
                    </a>
                </div>
            `;

            cartList.appendChild(cartItem);
            updateTotals();

            const plusBtn = cartItem.querySelector('.plus');
            const quantityValue = cartItem.querySelector('.quantity-value');
            const itemTotal = cartItem.querySelector('.item-total');
            const minusBtn = cartItem.querySelector('.minus');

            plusBtn.addEventListener('click', (e) => {
                e.preventDefault();
                quantity++;
                quantityValue.textContent = quantity;
                itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
                updateTotals();
            });

            minusBtn.addEventListener('click', (e) => {
                e.preventDefault();
                if (quantity > 1) {
                    quantity--;
                    quantityValue.textContent = quantity;
                    itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
                    updateTotals();
                } else {
                    cartItem.classList.add('slide-out');
                    setTimeout(() => {
                        cartItem.remove();
                        cartProduct = cartProduct.filter(item => item.id !== product.id);
                        updateTotals();
                    }, 300);
                }
            });
        };

        // Initialize the application
        const initApp = () => {
            // Sample product data (in a real app, this would come from an API)
            productList = [
                 {
        "id": 1,
        "name": "Double Beef Burger",
        "price":"$9.67",
        "image":"images/burger.png"
    },
    {
        "id": 2,
        "name": "Veggie Pizza",
        "price":"$10.99",
        "image":"images/pizza.png"
    },
     {
        "id": 3,
        "name": "Fried Chicken",
        "price":"$13.99",
        "image":"images/fried-chicken.png"
    },
    {
        "id": 4,
        "name": "Chicken Roll",
        "price":"$7.99",
        "image":"images/chicken-roll.png"
    },
    {
        "id": 5,
        "name": "Sub Sandwich",
        "price":"$12.99",
        "image":"images/sandwich.png"
    },
    {
        "id": 6,
        "name": "Chicken Lasagna",
        "price":"$16.99",
        "image":"images/lasagna.png"
    },
   
    {
        "id": 7,
        "name": "Itallian Spaghetti",
        "price":"$7.99",
        "image":"images/spaghetti.png"
    },
    {
        "id": 8,
        "name": "Spring Roll",
        "price":"$9.21",
        "image":"images/spring-roll.png"
    }
            ];
            
            showCards();
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', initApp);

        // Add shake animation for invalid input
        const style = document.createElement('style');
        style.textContent = `
            @keyframes shake {
                0%, 100% { transform: translateX(0); }
                20%, 60% { transform: translateX(-5px); }
                40%, 80% { transform: translateX(5px); }
            }
        `;
        document.head.appendChild(style);
    