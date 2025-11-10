// ==========================================
// DOM ELEMENTS
// ==========================================

const closeBanner = document.getElementById('closeBanner');
const topBanner = document.getElementById('topBanner');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');
const helpButton = document.getElementById('helpButton');
const productModal = document.getElementById('productModal');
const closeProductModal = document.getElementById('closeProductModal');
const chatModal = document.getElementById('chatModal');
const closeChatModal = document.getElementById('closeChatModal');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const chatBody = document.getElementById('chatBody');
const bookPrev = document.getElementById('bookPrev');
const bookNext = document.getElementById('bookNext');

// New modal elements
const whyChooseUsModal = document.getElementById('whyChooseUsModal');
const closeWhyChooseUs = document.getElementById('closeWhyChooseUs');
const whyChooseUsLink = document.getElementById('whyChooseUsLink');
const contactLink = document.getElementById('contactLink');
const quoteBtn = document.getElementById('quoteBtn');
const heroQuoteBtn = document.getElementById('heroQuoteBtn');

// ==========================================
// BANNER FUNCTIONALITY
// ==========================================

if (closeBanner && topBanner) {
  closeBanner.addEventListener('click', () => {
    topBanner.style.display = 'none';
  });
}

// ==========================================
// NEW NAVIGATION HANDLERS
// ==========================================

// Why Choose Us Modal
if (whyChooseUsLink) {
    whyChooseUsLink.addEventListener('click', (e) => {
        e.preventDefault();
        whyChooseUsModal.classList.add('active');
    });
}

if (closeWhyChooseUs) {
    closeWhyChooseUs.addEventListener('click', () => {
        whyChooseUsModal.classList.remove('active');
    });
}

whyChooseUsModal?.addEventListener('click', (e) => {
    if (e.target === whyChooseUsModal) {
        whyChooseUsModal.classList.remove('active');
    }
});

// Contact Link - Opens Chat
if (contactLink) {
    contactLink.addEventListener('click', (e) => {
        e.preventDefault();
        chatModal.classList.add('active');
    });
}

// Quote Button - Opens Chat with pre-filled message
if (quoteBtn) {
    quoteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        chatModal.classList.add('active');
        if (chatInput) {
            chatInput.value = 'I would like to request a quote for ';
            chatInput.focus();
        }
    });
}

// Hero Quote Button - Opens Chat with pre-filled message
if (heroQuoteBtn) {
    heroQuoteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        chatModal.classList.add('active');
        if (chatInput) {
            chatInput.value = 'I would like to request a quote for ';
            chatInput.focus();
        }
    });
}

// Vibration effect for dropdown items that link to products
document.addEventListener('DOMContentLoaded', () => {
    const vibrateItems = document.querySelectorAll('.vibrate-item');

    vibrateItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            const productId = item.dataset.product;
            const planId = item.dataset.plan;

            if (productId) {
                // Find and trigger click on the corresponding product card
                const productCard = document.querySelector(`.product-card[data-id="${productId}"]`);
                if (productCard) {
                    // Scroll to the product
                    productCard.scrollIntoView({ behavior: 'smooth', block: 'center' });

                    // Add vibration and highlight effect to the card
                    setTimeout(() => {
                        productCard.classList.add('card-vibrating');
                        setTimeout(() => {
                            productCard.classList.remove('card-vibrating');
                        }, 1800);
                    }, 700);

                    // Open product modal after the animation
                    setTimeout(() => {
                        if (window.productModalManager) {
                            window.productModalManager.open(productCard);
                        }
                    }, 2200);
                }
            } else if (planId) {
                // Find and highlight the corresponding pricing card
                const pricingCards = document.querySelectorAll('.pricing-card');
                const cardIndex = planId === 'club' ? 0 : planId === 'pro' ? 1 : 2;
                const pricingCard = pricingCards[cardIndex];

                if (pricingCard) {
                    // Scroll to the specific pricing card (works for both desktop and mobile)
                    pricingCard.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });

                    // Add vibration effect after scroll
                    setTimeout(() => {
                        pricingCard.classList.add('pricing-card-vibrating');
                        setTimeout(() => {
                            pricingCard.classList.remove('pricing-card-vibrating');
                        }, 1800);
                    }, 700);
                }
            }

            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
});

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================

if (mobileToggle && navMenu) {
  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger icon
    const spans = mobileToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
      spans[0].style.transform = 'rotate(45deg) translateY(8px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
}

// ==========================================
// MOBILE DROPDOWN TOGGLE
// ==========================================

const dropdowns = document.querySelectorAll('.dropdown');
dropdowns.forEach(dropdown => {
  const link = dropdown.querySelector('.nav-link');

  if (link) {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();

        // Close other dropdowns
        dropdowns.forEach(d => {
          if (d !== dropdown) {
            d.classList.remove('active');
          }
        });

        dropdown.classList.toggle('active');
      }
    });
  }
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================

let lastScrollTop = 0;
let scrollThreshold = 10;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;

  // Add scrolled class for shadow
  if (currentScroll > 100) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }

  // Hide/show navbar based on scroll direction
  if (Math.abs(currentScroll - lastScrollTop) > scrollThreshold) {
    if (currentScroll > lastScrollTop && currentScroll > 100) {
      // Scrolling down & past threshold
      navbar?.classList.add('navbar-hidden');
    } else {
      // Scrolling up
      navbar?.classList.remove('navbar-hidden');
    }
    lastScrollTop = currentScroll;
  }
});

// ==========================================
// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
// ==========================================

document.addEventListener('click', (e) => {
  const target = e.target;
  if (navMenu && mobileToggle &&
      !navMenu.contains(target) &&
      !mobileToggle.contains(target) &&
      navMenu.classList.contains('active')) {
    navMenu.classList.remove('active');

    const spans = mobileToggle.querySelectorAll('span');
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }
});

// ==========================================
// TOUCH SLIDER FUNCTIONALITY
// ==========================================

class ProductSlider {
  constructor(gridId, dotsId, sliderName) {
    this.grid = document.getElementById(gridId);
    this.dotsContainer = document.getElementById(dotsId);
    this.sliderName = sliderName;
    this.currentIndex = 0;
    this.startX = 0;
    this.isDragging = false;
    this.startScrollLeft = 0;

    if (this.grid && this.dotsContainer) {
      this.init();
    }
  }

  init() {
    this.createDots();
    this.setupEventListeners();
    this.updateActiveDot();
  }

  createDots() {
    const cards = this.grid.querySelectorAll('.product-card, .pricing-card');
    const numDots = Math.max(1, cards.length - 2); // Adjust based on visible cards

    this.dotsContainer.innerHTML = '';

    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement('div');
      dot.className = 'slider-dot';
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }

  setupEventListeners() {
    // Touch events
    this.grid.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
    this.grid.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
    this.grid.addEventListener('touchend', () => this.handleTouchEnd());

    // Mouse events for desktop
    this.grid.addEventListener('mousedown', (e) => this.handleMouseDown(e));
    this.grid.addEventListener('mousemove', (e) => this.handleMouseMove(e));
    this.grid.addEventListener('mouseup', () => this.handleMouseUp());
    this.grid.addEventListener('mouseleave', () => this.handleMouseUp());

    // Scroll event to update dots
    this.grid.addEventListener('scroll', () => this.handleScroll());

    // Update dots on resize
    window.addEventListener('resize', () => this.updateActiveDot());
  }

  handleTouchStart(e) {
    this.startX = e.touches[0].pageX;
    this.startScrollLeft = this.grid.scrollLeft;
  }

  handleTouchMove(e) {
    if (window.innerWidth <= 768) {
      // Let native scrolling handle it
      return;
    }
  }

  handleTouchEnd() {
    // Snap to nearest card on mobile
    if (window.innerWidth <= 768) {
      this.snapToNearest();
    }
  }

  handleMouseDown(e) {
    if (window.innerWidth > 768) return; // Only for mobile
    this.isDragging = true;
    this.startX = e.pageX;
    this.startScrollLeft = this.grid.scrollLeft;
    this.grid.style.cursor = 'grabbing';
  }

  handleMouseMove(e) {
    if (!this.isDragging || window.innerWidth > 768) return;
    e.preventDefault();
    const x = e.pageX;
    const walk = (x - this.startX) * 2;
    this.grid.scrollLeft = this.startScrollLeft - walk;
  }

  handleMouseUp() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.grid.style.cursor = 'grab';
    if (window.innerWidth <= 768) {
      this.snapToNearest();
    }
  }

  handleScroll() {
    this.updateActiveDot();
  }

  snapToNearest() {
    const card = this.grid.querySelector('.product-card, .pricing-card');
    const cardWidth = card?.offsetWidth || 0;
    const gap = 20;
    const scrollLeft = this.grid.scrollLeft;
    const index = Math.round(scrollLeft / (cardWidth + gap));
    this.goToSlide(index);
  }

  updateActiveDot() {
    const cards = this.grid.querySelectorAll('.product-card, .pricing-card');
    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = 20;
    const scrollLeft = this.grid.scrollLeft;
    const index = Math.round(scrollLeft / (cardWidth + gap));

    const dots = this.dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  }

  goToSlide(index) {
    const cards = this.grid.querySelectorAll('.product-card, .pricing-card');
    if (index < 0 || index >= cards.length) return;

    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = 20;
    const scrollLeft = index * (cardWidth + gap);

    this.grid.scrollTo({
      left: scrollLeft,
      behavior: 'smooth'
    });

    this.currentIndex = index;
  }

  next() {
    const cards = this.grid.querySelectorAll('.product-card, .pricing-card');
    const maxIndex = cards.length - 1;
    this.goToSlide(Math.min(this.currentIndex + 1, maxIndex));
  }

  prev() {
    this.goToSlide(Math.max(this.currentIndex - 1, 0));
  }
}

// Initialize sliders after DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new ProductSlider('productsGrid', 'featuredDots', 'featured');
  new ProductSlider('openSourceGrid', 'opensourceDots', 'opensource');
  new ProductSlider('latestGrid', 'latestDots', 'latest');
  new ProductSlider('pricingCardsContainer', 'pricingDots', 'pricing');

  // Initialize logo bar sliders
  new LogoBarSlider('logoBar1', 'logoBar1Dots');
  new LogoBarSlider('logoBar2', 'logoBar2Dots', { oneAtATime: true });

  // Initialize featured products auto-slider
  new FeaturedAutoSlider();
});

// ==========================================
// LOGO BAR SLIDER
// ==========================================

class LogoBarSlider {
  constructor(barId, dotsId, config = {}) {
    this.bar = document.getElementById(barId);
    this.dotsContainer = document.getElementById(dotsId);
    this.currentIndex = 0;
    this.autoScrollInterval = null;
    this.oneAtATime = config.oneAtATime || false;

    if (this.bar && this.dotsContainer) {
      this.init();
    }
  }

  init() {
    this.createDots();
    this.setupEventListeners();
    this.updateActiveDot();
    this.startAutoScroll();
  }

  createDots() {
    if (window.innerWidth > 768) {
      this.dotsContainer.innerHTML = '';
      this.stopAutoScroll();
      return;
    }

    const items = this.bar.querySelectorAll('.logo-item');
    const numDots = this.oneAtATime ? items.length : Math.max(1, items.length - 2);

    this.dotsContainer.innerHTML = '';

    for (let i = 0; i < numDots; i++) {
      const dot = document.createElement('div');
      dot.className = 'slider-dot';
      dot.addEventListener('click', () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }

  setupEventListeners() {
    this.bar.addEventListener('scroll', () => this.handleScroll());

    // Pause auto-scroll on user interaction
    this.bar.addEventListener('touchstart', () => this.stopAutoScroll());
    this.bar.addEventListener('touchend', () => {
      if (window.innerWidth <= 768) {
        setTimeout(() => this.startAutoScroll(), 3000);
      }
    });

    window.addEventListener('resize', () => {
      this.createDots();
      this.updateActiveDot();
      this.stopAutoScroll();
      if (window.innerWidth <= 768) {
        this.startAutoScroll();
      }
    });
  }

  handleScroll() {
    this.updateActiveDot();
  }

  updateActiveDot() {
    if (window.innerWidth > 768) return;

    const items = this.bar.querySelectorAll('.logo-item');
    const itemWidth = items[0]?.offsetWidth || 0;
    const gap = 16;
    const scrollLeft = this.bar.scrollLeft;
    const index = Math.round(scrollLeft / (itemWidth + gap));

    const dots = this.dotsContainer.querySelectorAll('.slider-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });

    this.currentIndex = index;
  }

  goToSlide(index) {
    const items = this.bar.querySelectorAll('.logo-item');
    if (index < 0 || index >= items.length) return;

    const itemWidth = items[0]?.offsetWidth || 0;
    const gap = 16;
    const scrollLeft = index * (itemWidth + gap);

    this.bar.scrollTo({
      left: scrollLeft,
      behavior: 'smooth'
    });

    this.currentIndex = index;
  }

  startAutoScroll() {
    if (window.innerWidth > 768) return;

    this.stopAutoScroll();

    this.autoScrollInterval = setInterval(() => {
      const items = this.bar.querySelectorAll('.logo-item');
      const nextIndex = (this.currentIndex + 1) % items.length;
      this.goToSlide(nextIndex);
    }, 3000);
  }

  stopAutoScroll() {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
  }
}

// ==========================================
// FEATURED PRODUCTS AUTO-SLIDER
// ==========================================

class FeaturedAutoSlider {
  constructor() {
    this.grid = document.getElementById('productsGrid');
    this.section = document.getElementById('featuredProducts');
    this.currentIndex = 0;
    this.autoScrollInterval = null;

    if (this.grid && this.grid.classList.contains('featured-grid')) {
      this.init();
    }
  }

  init() {
    // Clone cards for infinite loop effect on desktop
    if (window.innerWidth > 768) {
      this.setupInfiniteLoop();
    } else {
      this.setupMobileAutoScroll();
    }

    // Handle responsive changes
    window.addEventListener('resize', () => {
      this.stopAutoScroll();
      if (window.innerWidth > 768) {
        this.setupInfiniteLoop();
        this.resetMobile();
      } else {
        this.resetMobile();
        this.setupMobileAutoScroll();
      }
    });
  }

  setupInfiniteLoop() {
    const cards = Array.from(this.grid.querySelectorAll('.featured-card'));

    // Only clone if not already cloned
    if (!this.grid.hasAttribute('data-cloned')) {
      // Clone all cards twice for seamless loop
      cards.forEach(card => {
        const clone1 = card.cloneNode(true);
        const clone2 = card.cloneNode(true);
        this.grid.appendChild(clone1);
        this.grid.appendChild(clone2);
      });

      this.grid.setAttribute('data-cloned', 'true');
    }
  }

  resetMobile() {
    // Remove clones on mobile
    if (this.grid.hasAttribute('data-cloned')) {
      const allCards = this.grid.querySelectorAll('.featured-card');
      const originalCount = 5; // We have 5 original cards

      // Remove cloned cards (keep only first 5)
      for (let i = allCards.length - 1; i >= originalCount; i--) {
        allCards[i].remove();
      }

      this.grid.removeAttribute('data-cloned');
    }
  }

  setupMobileAutoScroll() {
    if (window.innerWidth > 768) return;

    // Add event listeners for user interaction
    this.grid.addEventListener('touchstart', () => this.stopAutoScroll());
    this.grid.addEventListener('touchend', () => {
      if (window.innerWidth <= 768) {
        setTimeout(() => this.startAutoScroll(), 3000);
      }
    });

    this.grid.addEventListener('scroll', () => this.updateCurrentIndex());

    this.startAutoScroll();
  }

  updateCurrentIndex() {
    if (window.innerWidth > 768) return;

    const cards = this.grid.querySelectorAll('.featured-card');
    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = 20;
    const scrollLeft = this.grid.scrollLeft;
    this.currentIndex = Math.round(scrollLeft / (cardWidth + gap));
  }

  startAutoScroll() {
    if (window.innerWidth > 768) return;

    this.stopAutoScroll();

    this.autoScrollInterval = setInterval(() => {
      const cards = this.grid.querySelectorAll('.featured-card');
      const nextIndex = (this.currentIndex + 1) % cards.length;

      const cardWidth = cards[0]?.offsetWidth || 0;
      const gap = 20;
      const scrollLeft = nextIndex * (cardWidth + gap);

      this.grid.scrollTo({
        left: scrollLeft,
        behavior: 'smooth'
      });

      this.currentIndex = nextIndex;
    }, 3000);
  }

  stopAutoScroll() {
    if (this.autoScrollInterval) {
      clearInterval(this.autoScrollInterval);
      this.autoScrollInterval = null;
    }
  }
}

// ==========================================
// PRODUCT MODAL MANAGER
// ==========================================

class ProductModalManager {
  constructor() {
    this.modal = document.getElementById('productModal');
    this.closeBtn = document.getElementById('closeProductModal');
    this.initializeEventListeners();
    this.attachCardClickHandlers();
  }

  initializeEventListeners() {
    // Close button handler
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    // Close when clicking outside modal
    if (this.modal) {
      this.modal.addEventListener('click', (e) => {
        if (e.target === this.modal) {
          this.close();
        }
      });
    }
  }

  attachCardClickHandlers() {
    const allProductCards = document.querySelectorAll('.product-card:not(.featured-card)');
    allProductCards.forEach(card => {
      card.addEventListener('click', () => this.open(card));
    });
  }

  open(cardElement) {
    if (!cardElement || !this.modal) return;

    // Extract data from card
    const productData = {
      title: cardElement.dataset.title || 'Product',
      description: cardElement.dataset.description || 'No description available',
      price: cardElement.dataset.price || 'Contact Us',
      rating: cardElement.dataset.rating || '0.00/5',
      downloads: cardElement.dataset.downloads || '0',
      license: cardElement.dataset.license || 'Standard',
      features: this.parseFeatures(cardElement.dataset.features)
    };

    // Get gradient class and image from product image
    const productImage = cardElement.querySelector('.product-image');
    const gradientClass = this.getGradientClass(productImage);
    const imageSrc = this.getImageSrc(productImage);

    // Update modal content
    this.updateModalContent(productData, gradientClass, imageSrc);

    // Show modal
    this.modal.classList.add('active');
  }

  parseFeatures(featuresString) {
    try {
      return JSON.parse(featuresString || '[]');
    } catch (error) {
      console.warn('Failed to parse features:', error);
      return [];
    }
  }

  getGradientClass(productImage) {
    if (!productImage) return 'gradient-purple';

    const gradientClass = Array.from(productImage.classList)
      .find(cls => cls.startsWith('gradient-'));

    return gradientClass || 'gradient-purple';
  }

  getImageSrc(productImage) {
    if (!productImage) return null;

    const img = productImage.querySelector('img');
    return img ? img.src : null;
  }

  updateModalContent(productData, gradientClass, imageSrc) {
    // Get modal elements
    const elements = {
      image: document.getElementById('modalProductImage'),
      title: document.getElementById('modalProductTitle'),
      description: document.getElementById('modalProductDescription'),
      price: document.getElementById('modalProductPrice'),
      rating: document.getElementById('modalProductRating'),
      downloads: document.getElementById('modalProductDownloads'),
      license: document.getElementById('modalProductLicense'),
      features: document.getElementById('modalProductFeatures'),
      actionBtn: document.getElementById('modalActionBtn')
    };

    // Update modal image
    if (elements.image) {
      elements.image.className = `product-image modal-product-image ${gradientClass}`;

      // Clear existing image
      const existingImg = elements.image.querySelector('img');
      if (existingImg) {
        existingImg.remove();
      }

      // Add new image if available
      if (imageSrc) {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = productData.title;
        img.style.cssText = 'width: 100%; height: 100%; object-fit: cover; position: absolute; top: 0; left: 0;';
        elements.image.appendChild(img);
      }
    }

    // Update modal text content
    if (elements.title) elements.title.textContent = productData.title;
    if (elements.description) elements.description.textContent = productData.description;
    if (elements.rating) elements.rating.textContent = `★ ${productData.rating}`;
    if (elements.downloads) elements.downloads.textContent = productData.downloads;
    if (elements.license) elements.license.textContent = productData.license;

    // Update price
    if (elements.price) {
      elements.price.textContent = productData.price;
      elements.price.className = productData.price === 'FREE' ? 'price free' : 'price';
    }

    // Update action button
    if (elements.actionBtn) {
      elements.actionBtn.textContent = productData.price === 'FREE' ? 'Download Now' : 'Buy Now';
    }

    // Update features list
    if (elements.features && productData.features.length > 0) {
      elements.features.innerHTML = productData.features
        .map(feature => `<li>${feature}</li>`)
        .join('');
    }
  }

  close() {
    if (this.modal) {
      this.modal.classList.remove('active');
    }
  }
}

// Initialize modal manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.productModalManager = new ProductModalManager();
});

// ==========================================
// HELP BUTTON & CHAT MODAL
// ==========================================

if (helpButton) {
  helpButton.addEventListener('click', () => {
    chatModal.classList.add('active');
  });
}

if (closeChatModal) {
  closeChatModal.addEventListener('click', () => {
    chatModal.classList.remove('active');
  });
}

chatModal?.addEventListener('click', (e) => {
  if (e.target === chatModal) {
    chatModal.classList.remove('active');
  }
});

// ==========================================
// CHAT FUNCTIONALITY
// ==========================================

function sendMessage() {
  if (!chatInput || !chatBody) return;

  const message = chatInput.value.trim();
  if (!message) return;

  // Clone user message template
  const userTemplate = document.getElementById('userMessageTemplate');
  const userMessage = userTemplate.content.cloneNode(true);
  userMessage.querySelector('.message-text').textContent = message;
  chatBody.appendChild(userMessage);

  chatInput.value = '';

  // Scroll to bottom
  chatBody.scrollTop = chatBody.scrollHeight;

  // Simulate bot response
  setTimeout(() => {
    const botTemplate = document.getElementById('botMessageTemplate');
    const botMessage = botTemplate.content.cloneNode(true);
    botMessage.querySelector('.message-text').textContent = getBotResponse(message);
    chatBody.appendChild(botMessage);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 1000);
}

function getBotResponse(message) {
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('price') || lowerMessage.includes('cost')) {
    return 'Our prices range from free to $149 depending on the product. Check out our Creative Tim Club for access to all products at $349 (80% off)!';
  } else if (lowerMessage.includes('support')) {
    return 'We offer premium support with all paid products. You can also reach us at support@creative-tim.com';
  } else if (lowerMessage.includes('react') || lowerMessage.includes('vue') || lowerMessage.includes('angular')) {
    return 'We have templates available for React, Vue, Angular, and more! Use our category filters to find exactly what you need.';
  } else if (lowerMessage.includes('free')) {
    return 'We have many free templates available! Filter by "FREE TEMPLATES" to see all our open-source products.';
  } else {
    return 'Thanks for your message! How else can I help you today? Feel free to ask about pricing, support, or specific frameworks.';
  }
}

if (chatSend) {
  chatSend.addEventListener('click', sendMessage);
}

if (chatInput) {
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
}


// ==========================================
// BOOK SLIDER
// ==========================================


// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href && href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    }
  });
});

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe product cards
setTimeout(() => {
  document.querySelectorAll('.product-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s, transform 0.6s';
    observer.observe(card);
  });
}, 100);

// ==========================================
// CONSOLE LOG
// ==========================================

console.log('Creative Tim Enhanced Clone loaded successfully!');
console.log('Features:');
console.log('- Optimized Product Modal Manager');
console.log('- Dynamic modal content per product');
console.log('- Touch slider for mobile');
console.log('- Chat support');
console.log('- Responsive navigation');
console.log('- Smooth animations');
