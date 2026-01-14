// ===================================
// Portfolio Website JavaScript
// ===================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initNavbar();
    initMobileMenu();
    initProjectFilter();
    initContactForm();
    initScrollAnimations();
    initSmoothScroll();
    initImageModal();
});

// ===================================
// Navbar Scroll Effect
// ===================================
function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===================================
// Mobile Menu Toggle
// ===================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function () {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===================================
// Project Filter
// ===================================
function initProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.dataset.filter;

            // Filter projects with animation
            projectCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease forwards';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    const form = document.getElementById('contact-form');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);

            // Simple validation
            if (!data.name || !data.email || !data.message) {
                showNotification('모든 필드를 입력해주세요.', 'error');
                return;
            }

            if (!isValidEmail(data.email)) {
                showNotification('올바른 이메일 주소를 입력해주세요.', 'error');
                return;
            }

            // Simulate form submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<span>전송 중...</span>';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('메시지가 성공적으로 전송되었습니다!', 'success');
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 16px 24px;
        border-radius: 12px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease forwards;
    `;

    document.body.appendChild(notification);

    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
`;
document.head.appendChild(style);

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animateElements = document.querySelectorAll(
        '.info-card, .description-card, .skill-category, .timeline-item, .project-card, .contact-method'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // Add animate-in styles
    const animateStyle = document.createElement('style');
    animateStyle.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(animateStyle);
}

// ===================================
// Smooth Scroll
// ===================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Typing Effect (Optional Enhancement)
// ===================================
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ===================================
// Parallax Effect on Hero
// ===================================
window.addEventListener('scroll', function () {
    const hero = document.querySelector('.hero');
    const scrolled = window.scrollY;

    if (hero && scrolled < window.innerHeight) {
        hero.style.backgroundPositionY = `${scrolled * 0.5}px`;
    }
});

// ===================================
// Active Navigation Link
// ===================================
window.addEventListener('scroll', function () {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// ===================================
// Image Modal
// ===================================
function initImageModal() {
    const projectImages = {
        'travel': [
            'imge/plan.gif',
            'imge/plan2.gif',
            'imge/plan4.gif',
            'imge/plan5.gif',
            'imge/review.gif',
            'imge/review2.gif',
            'imge/review-plan.gif',
            'imge/feed.gif',
            'imge/photomap.gif',
            'imge/mypagebookmark.gif',
            'imge/urlshare.gif',
            'imge/login.gif',
            'imge/home.gif'
        ],
        'mec': [
            'https://github.com/user-attachments/assets/fb8c35f2-bc7d-4588-8012-9c1bdecabd08',
            'https://github.com/user-attachments/assets/39042dcd-11d3-4c3c-ab2d-ec8edc7f3da2',
            'https://github.com/user-attachments/assets/6b89af5b-e942-41af-bb24-d5bc922b78e6',
            'https://github.com/user-attachments/assets/2a71a852-3017-4310-99aa-286b3416528c',
            'https://github.com/user-attachments/assets/71de2591-9fa2-4e2e-822d-6fad5b13515f',
            'https://github.com/user-attachments/assets/c59609ec-c803-49f1-9ca0-4d89467b1813',
            'https://github.com/user-attachments/assets/6f9e117f-7bf5-4c02-9d53-322e7e10bffd',
            'https://github.com/user-attachments/assets/15e3e9a9-d7aa-4f2d-8b27-88fffb9324d3',
            'https://github.com/user-attachments/assets/2a8b10d9-8f69-4b6a-945f-27774dd7d03b',
            'https://github.com/user-attachments/assets/15c87611-4b95-4d2d-a26b-b6936af65c84',
            'https://github.com/user-attachments/assets/8c306815-487c-4cba-8e68-4afd98938915'
        ],
        'ui': [],
        'mood': [],
        'mart': [],
        'inventory': []
    };

    const imageLabels = {
        'travel': [
            '일정 계획하기',
            '일정 상세 계획',
            '일정 추가',
            '일정 수정',
            '여행 리뷰',
            '리뷰 작성',
            '리뷰와 일정',
            '피드',
            '포토맵',
            '마이페이지 북마크',
            'URL 공유',
            '로그인',
            '홈'
        ],
        'mec': [
            '전원 켜기',
            '메모장',
            '위젯 이동',
            '위젯 기능',
            '맥 패널',
            '다크/라이트 전환',
            '배경 변경',
            '두디 (Doodi)',
            '양말 관측소 (Sockast)',
            '카드',
            '화살 피하기 게임'
        ]
    };

    // Create modal HTML
    const modalHTML = `
        <div id="imageModal" class="image-modal">
            <div class="modal-overlay"></div>
            <div class="modal-content">
                <button class="modal-close">&times;</button>
                <button class="modal-prev">‹</button>
                <button class="modal-next">›</button>
                <div class="modal-image-container">
                    <img src="" alt="Project Image" class="modal-image">
                    <div class="modal-caption"></div>
                </div>
                <div class="modal-thumbnails"></div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('imageModal');
    const modalImage = modal.querySelector('.modal-image');
    const modalCaption = modal.querySelector('.modal-caption');
    const modalThumbnails = modal.querySelector('.modal-thumbnails');
    const closeBtn = modal.querySelector('.modal-close');
    const prevBtn = modal.querySelector('.modal-prev');
    const nextBtn = modal.querySelector('.modal-next');
    const overlay = modal.querySelector('.modal-overlay');

    let currentProject = '';
    let currentIndex = 0;

    // Image button click handlers
    document.querySelectorAll('.image-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const project = this.dataset.project;
            const images = projectImages[project];
            
            if (!images || images.length === 0) {
                showNotification('이미지가 준비 중입니다.', 'error');
                return;
            }

            currentProject = project;
            currentIndex = 0;
            openModal();
        });
    });

    function openModal() {
        const images = projectImages[currentProject];
        const labels = imageLabels[currentProject] || [];
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        updateImage();
        updateThumbnails();
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    function updateImage() {
        const images = projectImages[currentProject];
        const labels = imageLabels[currentProject] || [];
        
        modalImage.src = images[currentIndex];
        modalCaption.textContent = labels[currentIndex] || `이미지 ${currentIndex + 1}`;
    }

    function updateThumbnails() {
        const images = projectImages[currentProject];
        const labels = imageLabels[currentProject] || [];
        
        modalThumbnails.innerHTML = '';
        images.forEach((img, index) => {
            const thumb = document.createElement('div');
            thumb.className = 'modal-thumbnail' + (index === currentIndex ? ' active' : '');
            thumb.innerHTML = `<img src="${img}" alt="${labels[index] || ''}">`;
            thumb.addEventListener('click', () => {
                currentIndex = index;
                updateImage();
                updateThumbnails();
            });
            modalThumbnails.appendChild(thumb);
        });
    }

    function nextImage() {
        const images = projectImages[currentProject];
        currentIndex = (currentIndex + 1) % images.length;
        updateImage();
        updateThumbnails();
    }

    function prevImage() {
        const images = projectImages[currentProject];
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateImage();
        updateThumbnails();
    }

    // Event listeners
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', prevImage);
    nextBtn.addEventListener('click', nextImage);

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'ArrowRight') nextImage();
    });
}
