document.addEventListener('DOMContentLoaded', function() {

    // Xử lý bật/tắt menu trên mobile
    const hamburgerButton = document.querySelector('.hamburger-button');
    const desktopNav = document.querySelector('.desktop-navigation');
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    const closeIcon = document.querySelector('.close-icon');

    if (hamburgerButton) {
        hamburgerButton.addEventListener('click', () => {
            // Đây là một cách đơn giản để hiển thị menu.
            // Trong một ứng dụng thực tế, bạn có thể muốn thêm class vào body
            // và xử lý hiển thị menu bên ngoài header.
            const isMenuVisible = desktopNav.style.display === 'flex';
            if (isMenuVisible) {
                desktopNav.style.display = 'none';
                hamburgerIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            } else {
                // Thay đổi cách menu hiển thị trên mobile nếu cần (vd: block, cột dọc)
                desktopNav.style.display = 'flex'; 
                desktopNav.style.flexDirection = 'column'; // Ví dụ: hiển thị dạng cột
                desktopNav.style.position = 'absolute';
                desktopNav.style.top = '64px';
                desktopNav.style.left = '0';
                desktopNav.style.width = '100%';
                desktopNav.style.backgroundColor = '#fff';
                desktopNav.style.padding = '1rem';
                desktopNav.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';

                hamburgerIcon.style.display = 'none';
                closeIcon.style.display = 'block';
            }
        });
    }

    // Xử lý các nút dropdown
    // ... (Phần xử lý menu mobile giữ nguyên) ...

    // --- XỬ LÝ CÁC NÚT DROPDOWN (Đã cập nhật) ---
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {

            if(window.innerWidth >= 1024) return;

            e.stopPropagation(); // Ngăn không cho sự kiện click lan ra ngoài (để không bị đóng ngay lập tức)
            
            const currentState = toggle.getAttribute('data-state');
            // Tìm thằng em liền kề (chính là .dropdown-menu-container ta vừa thêm HTML)
            const dropdownMenu = toggle.nextElementSibling; 

            // 1. Đóng tất cả các menu khác đang mở (nếu có)
            document.querySelectorAll('.dropdown-toggle').forEach(otherToggle => {
                if (otherToggle !== toggle) {
                    otherToggle.setAttribute('data-state', 'closed');
                    otherToggle.setAttribute('aria-expanded', 'false');
                    if (otherToggle.nextElementSibling) {
                        otherToggle.nextElementSibling.style.display = 'none';
                    }
                }
            });

            // 2. Xử lý toggle cho menu hiện tại
            if (currentState === 'closed') {
                // MỞ
                toggle.setAttribute('data-state', 'open');
                toggle.setAttribute('aria-expanded', 'true');
                if (dropdownMenu) {
                    dropdownMenu.style.display = 'block'; // Hiển thị menu
                }
            } else {
                // ĐÓNG
                toggle.setAttribute('data-state', 'closed');
                toggle.setAttribute('aria-expanded', 'false');
                if (dropdownMenu) {
                    dropdownMenu.style.display = 'none'; // Ẩn menu
                }
            }
        });
    });

    // --- TÍNH NĂNG MỚI: Click ra ngoài thì đóng menu ---
    document.addEventListener('click', (e) => {
        dropdownToggles.forEach(toggle => {
            const dropdownMenu = toggle.nextElementSibling;
            // Nếu click không trúng vào toggle và không trúng vào menu con
            if (!toggle.contains(e.target) && dropdownMenu && !dropdownMenu.contains(e.target)) {
                toggle.setAttribute('data-state', 'closed');
                toggle.setAttribute('aria-expanded', 'false');
                dropdownMenu.style.display = 'none';
            }
        });
    });
});





//
// Dữ liệu các gói cước
const packagesData = {
    mobifone: {
        data: [
            { amount: "4GB", duration: "4H", price: "4.000đ", badge: null },
            { amount: "6GB", duration: "6H", price: "6.000đ", badge: "hot" },
            { amount: "4GB", duration: "1 ngày", price: "7.000đ", badge: null },
            { amount: "8GB", duration: "1 ngày", price: "10.000đ", badge: "hot" },
            { amount: "8GB", duration: "1 ngày", price: "10.000đ", badge: null },
            { amount: "10GB", duration: "10H", price: "10.000đ", badge: null },
            { amount: "15GB", duration: "3 ngày", price: "15.000đ", badge: "hot" },
            { amount: "24GB", duration: "1 ngày", price: "20.000đ", badge: null },
            { amount: "30GB", duration: "7 ngày", price: "30.000đ", badge: null, hidden: true }
        ],
        combo: [
            { 
                name: "MOMOIP7", 
                duration: "1 ngày", 
                price: "7.000đ", 
                description: "- Miễn phí data truy cập MoMo", 
                badge: "exclusive" 
            },
            { 
                name: "MOMO 4", 
                duration: "30 ngày", 
                price: "80.000đ", 
                description: "- Data: 1GB/ngày<br>- Miễn phí truy cập MoMo", 
                badge: "exclusive" 
            },
            { 
                name: "MOMO5", 
                duration: "30 ngày", 
                price: "100.000đ", 
                description: "- Data 1.5GB/ngày<br>- Miễn phí truy cập MoMo", 
                badge: "exclusive" 
            },
            { 
                name: "MOMO 1", 
                duration: "30 ngày", 
                price: "160.000đ", 
                description: "- Data 5GB/ngày<br>- Miễn phí truy cập: MoMo, TikTok, Facebook.", 
                badge: "exclusive" 
            }
        ],
        international: [
            { amount: "10GB", duration: "10 ngày", price: "200.000đ", region: "Hàn Quốc" },
            { amount: "3,5GB", duration: "15 ngày", price: "250.000đ", region: "7 quốc gia" },
            { amount: "500MB", duration: "7 ngày", price: "250.000đ", region: "Châu Á, Châu Âu" },
            { amount: "1GB", duration: "10 ngày", price: "300.000đ", region: "Châu Á, Châu Âu" },
            { amount: "2GB", duration: "15 ngày", price: "400.000đ", region: "Châu Âu" },
            { amount: "10GB", duration: "10 ngày", price: "500.000đ", region: "Châu Á, Châu Âu" },
            { amount: "1,5GB", duration: "15 ngày", price: "500.000đ", region: "Châu Á, Châu Âu" },
            { amount: "5GB", duration: "30 ngày", price: "800.000đ", region: "Châu Âu" },
            { amount: "3,5GB", duration: "30 ngày", price: "1.000.000đ", region: "Châu Á, Châu Âu", hidden: true }
        ]
    },
    viettel: {
        data: [
            { amount: "1,2GB", duration: "2H", price: "6.000đ", badge: null },
            { amount: "1,5GB", duration: "1 ngày", price: "8.000đ", badge: "hot" },
            { amount: "3GB", duration: "6H", price: "10.000đ", badge: null },
            { amount: "2,5GB", duration: "1 ngày", price: "12.000đ", badge: "hot" },
            { amount: "4GB", duration: "3 ngày", price: "20.000đ", badge: "hot" },
            { amount: "8GB", duration: "7 ngày", price: "36.000đ", badge: null },
            { amount: "36GB", duration: "30 ngày", price: "110.000đ", badge: null },
            { amount: "66GB", duration: "30 ngày", price: "145.000đ", badge: null },
            { amount: "90GB", duration: "30 ngày", price: "165.000đ", badge: null, hidden: true }
        ],
        combo: [
            { 
                name: "1N", 
                duration: "1 ngày", 
                price: "10.000đ", 
                description: "- Data 5GB/ngày<br>- Miễn phí truy cập MoMo", 
                badge: "hot" 
            },
            { 
                name: "3N", 
                duration: "3 ngày", 
                price: "30.000đ", 
                description: "- Data 5GB/ngày<br>- Miễn phí truy cập MoMo", 
                badge: "hot" 
            },
            { 
                name: "MXH150S", 
                duration: "30 ngày", 
                price: "150.000đ", 
                description: "- Data: 1GB/ngày<br>- Miễn phí truy cập TikTok, Facebook, Youtube, Messenger.", 
                badge: "hot" 
            },
            { 
                name: "MXH180S", 
                duration: "30 ngày", 
                price: "180.000đ", 
                description: "- Data 5GB/ngày<br>- Miễn phí truy cập: MoMo, TikTok, Facebook.", 
                badge: "hot" 
            }
        ],
        international: [
            { amount: "2GB", duration: "5 ngày (120h)", price: "99.000đ", region: "Trung Quốc" },
            { amount: "1GB", duration: "5 ngày", price: "99.000đ", region: "9 quốc gia" },
            { amount: "1GB", duration: "3 ngày", price: "130.000đ", region: "128 quốc gia" },
            { amount: "2GB", duration: "10 ngày", price: "175.000đ", region: "9 quốc gia" },
            { amount: "6GB", duration: "10 ngày", price: "250.000đ", region: "Trung Quốc" },
            { amount: "2GB", duration: "7 ngày", price: "250.000đ", region: "128 quốc gia" },
            { amount: "3GB", duration: "15 ngày", price: "250.000đ", region: "9 quốc gia" },
            { amount: "5GB", duration: "15 ngày", price: "550.000đ", region: "128 quốc gia" },
            { amount: "10GB", duration: "30 ngày", price: "1.100.000đ", region: "128 quốc gia", hidden: true }
        ]
    },
    vinaphone: {
        data: [
            { amount: "30MB", duration: "1 ngày", price: "1.000đ", badge: null },
            { amount: "50MB", duration: "7 ngày", price: "1.500đ", badge: null },
            { amount: "100MB", duration: "7 ngày", price: "3.000đ", badge: null },
            { amount: "200MB", duration: "7 ngày", price: "5.200đ", badge: null },
            { amount: "300MB", duration: "7 ngày", price: "7.800đ", badge: null },
            { amount: "1,2GB", duration: "1 ngày", price: "12.000đ", badge: "hot" },
            { amount: "2GB", duration: "1 ngày", price: "20.000đ", badge: "hot" },
            { amount: "3GB", duration: "3 ngày", price: "30.000đ", badge: "hot" },
            { amount: "5GB", duration: "1 ngày", price: "50.000đ", badge: null, hidden: true }
        ],
        combo: [
            { 
                name: "SPOTTV10", 
                duration: "1 ngày", 
                price: "10.000đ", 
                description: "- Data 5GB/ngày", 
                badge: null 
            },
            { 
                name: "Giải trí 24/7", 
                duration: "7 ngày", 
                price: "35.000đ", 
                description: "- Data: 1GB/ ngày.<br>- Miễn phí truy cập MoMo, TikTok, Youtube, ...", 
                badge: "hot" 
            },
            { 
                name: "Giải trí thả ga", 
                duration: "15 ngày", 
                price: "70.000đ", 
                description: "<p>- Data: 1GB/ ngày.<br>- Miễn phí truy cập MoMo, TikTok, Youtube,...</p>", 
                badge: "hot" 
            },
            { 
                name: "Giải trí thả ga", 
                duration: "15 ngày", 
                price: "70.000đ", 
                description: "- Data 1GB/ngày<br>- Miễn phí truy cập: MoMo, TikTok, Youtube, ..", 
                badge: "hot" 
            }
        ]
    }
};

// Khởi tạo ứng dụng
document.addEventListener('DOMContentLoaded', function() {
    initializeTabs();
    renderAllPackages();
    
    // Thêm sự kiện cho nút "Nạp ngay"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('package-action-btn')) {
            const packageCard = e.target.closest('.package-card');
            const packageAmount = packageCard.querySelector('.package-amount').textContent;
            const packagePrice = packageCard.querySelector('.package-price').textContent;
            alert(`Bạn đã chọn nạp gói ${packageAmount} với giá ${packagePrice}`);
        }
        
        if (e.target.classList.contains('combo-more-info')) {
            const comboCard = e.target.closest('.combo-card');
            const comboName = comboCard.querySelector('.combo-name .font-semibold').textContent;
            alert(`Chi tiết gói ${comboName}`);
        }
    });
});

// Khởi tạo tabs
function initializeTabs() {
    // Tabs nhà mạng
    const networkTabs = document.querySelectorAll('.network-tab');
    networkTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const network = this.getAttribute('data-network');
            
            // Xóa active class từ tất cả tabs
            networkTabs.forEach(t => t.classList.remove('active'));
            // Thêm active class cho tab được click
            this.classList.add('active');
            
            // Ẩn tất cả panels
            document.querySelectorAll('.network-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            // Hiển thị panel tương ứng
            document.querySelector(`.network-panel[data-network="${network}"]`).classList.add('active');
            
            // Reset tabs loại gói cước về tab đầu tiên
            const activeNetworkPanel = document.querySelector(`.network-panel[data-network="${network}"]`);
            const packageTypeTabs = activeNetworkPanel.querySelectorAll('.package-type-tab');
            const packageTypePanels = activeNetworkPanel.querySelectorAll('.package-type-panel');
            
            packageTypeTabs.forEach(tab => tab.classList.remove('active'));
            packageTypePanels.forEach(panel => panel.classList.remove('active'));
            
            if (packageTypeTabs.length > 0) {
                packageTypeTabs[0].classList.add('active');
                packageTypePanels[0].classList.add('active');
            }
        });
    });
    
    // Tabs loại gói cước
    document.querySelectorAll('.package-type-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const packageType = this.getAttribute('data-package-type');
            const networkPanel = this.closest('.network-panel');
            
            // Xóa active class từ tất cả tabs trong cùng network panel
            networkPanel.querySelectorAll('.package-type-tab').forEach(t => t.classList.remove('active'));
            // Thêm active class cho tab được click
            this.classList.add('active');
            
            // Ẩn tất cả panels trong cùng network panel
            networkPanel.querySelectorAll('.package-type-panel').forEach(panel => {
                panel.classList.remove('active');
            });
            // Hiển thị panel tương ứng
            networkPanel.querySelector(`.package-type-panel[data-package-type="${packageType}"]`).classList.add('active');
        });
    });
}

// Render tất cả packages
function renderAllPackages() {
    for (const network in packagesData) {
        renderDataPackages(packagesData[network].data, network);
        
        if (packagesData[network].combo) {
            renderComboPackages(packagesData[network].combo, network);
        }
        
        if (packagesData[network].international) {
            renderInternationalPackages(packagesData[network].international, network);
        }
    }
}

// Render gói data
function renderDataPackages(packages, network) {
    const container = document.querySelector(`.network-panel[data-network="${network}"] .package-type-panel[data-package-type="data"] .package-grid`);
    if (!container) return;
    
    container.innerHTML = '';

    
    packages.forEach(pkg => {
        const packageCard = document.createElement('div');  
        packageCard.className = `package-card ${pkg.hidden ? 'hidden-lg' : ''}`;
        packageCard.title = "NẠP NGAY";
        
        let badgeHTML = '';
        if (pkg.badge === 'hot') {
            badgeHTML = `<div class="hot-badge"><span>Hot</span></div>`;
        }
        
        packageCard.innerHTML = `
            ${badgeHTML}
            <div class="package-info">
                <div class="package-details">
                    <div class="package-amount">${pkg.amount}</div>
                    <span class="package-duration">${pkg.duration}</span>
                </div>
            </div>
            <div class="package-price-container">
                <div class="package-price">${pkg.price}</div>
            </div>
           
        `;
        
        container.appendChild(packageCard);
    });
}

// Render gói combo
function renderComboPackages(packages, network) {
    const container = document.querySelector(`.network-panel[data-network="${network}"] .package-type-panel[data-package-type="combo"] .combo-package-grid`);
    if (!container) return;
    
    container.innerHTML = '';
    
    packages.forEach(pkg => {
        const comboCard = document.createElement('div');
        comboCard.className = 'combo-card';
        
        let badgeHTML = '';
        if (pkg.badge === 'hot') {
            badgeHTML = `<div class="hot-badge"><span>Hot</span></div>`;
        } else if (pkg.badge === 'exclusive') {
            badgeHTML = `<div class="exclusive-badge"><span>Duy nhất trên MoMo</span></div>`;
        }
        
        comboCard.innerHTML = `
            ${badgeHTML}
            <div class="combo-details">
                <div class="combo-name">
                    <div class="inline-block font-semibold">${pkg.name}</div> - ${pkg.duration}
                </div>
                <div class="combo-description">${pkg.description}</div>
                <div class="combo-more-info">Xem chi tiết</div>
            </div>
            <div class="combo-price-container">
                <div class="combo-price">${pkg.price}</div>
            </div>
        `;
        
        container.appendChild(comboCard);
    });
}

// Render gói quốc tế
function renderInternationalPackages(packages, network) {
    const container = document.querySelector(`.network-panel[data-network="${network}"] .package-type-panel[data-package-type="international"] .international-package-grid`);
    if (!container) return;
    
    container.innerHTML = '';
    
    packages.forEach(pkg => {
        const packageCard = document.createElement('div');
        packageCard.className = `package-card international-package-card ${pkg.hidden ? 'hidden-lg' : ''}`;
        packageCard.title = "Xem chi tiết";
        
        packageCard.innerHTML = `
            <div class="package-info">
                <div class="package-details">
                    <div class="package-amount">${pkg.amount}</div>
                    <span class="package-duration">${pkg.duration}</span>
                </div>
            </div>
            <div class="package-price-container">
                <div class="package-price">${pkg.price}</div>
                <span class="package-duration">${pkg.region}</span>
            </div>
        `;
        
        // Thêm sự kiện click cho gói quốc tế
        packageCard.addEventListener('click', function() {
            alert(`Chi tiết gói ${pkg.amount} cho ${pkg.region}`);
        });
        
        container.appendChild(packageCard);
    });
}

// Thanh 5 - bản tin

document.addEventListener('DOMContentLoaded', function () {

    // --- LOGIC CHO PHẦN HỎI ĐÁP (FAQ) ---
    const allFaqItems = document.querySelectorAll('.faq-item');
    allFaqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            item.classList.toggle('active');
            const answer = item.querySelector('.faq-answer');
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = null;
            }
        });
    });

    // --- LOGIC CHO MODAL POP-UP ---
    const openModalButton = document.querySelector('.cta-button');
    const modalOverlay = document.querySelector('.modal-overlay');
    const closeModalButton = document.querySelector('.modal-close-button');

    function openModal() {
        if (modalOverlay) modalOverlay.classList.remove('hidden');
    }
    function closeModal() {
        if (modalOverlay) modalOverlay.classList.add('hidden');
    }

    if (openModalButton) openModalButton.addEventListener('click', openModal);
    if (closeModalButton) closeModalButton.addEventListener('click', closeModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(event) {
            if (event.target === modalOverlay) closeModal();
        });
    }

    // --- LOGIC CHO NÚT "XEM THÊM" BÀI VIẾT ---
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const collapseBtn = document.getElementById('collapseBtn');
    const articleCards = document.querySelectorAll('.article-card');
    const itemsPerPage = 4;
    let currentIndex = 4;
    
    // Kiểm tra nếu có nút "Xem thêm"
    if (loadMoreBtn && collapseBtn) {
        // Xử lý nút "Xem thêm"
        loadMoreBtn.addEventListener('click', function() {
            // Hiển thị 4 bài tiếp theo
            for (let i = currentIndex; i < currentIndex + itemsPerPage && i < articleCards.length; i++) {
                articleCards[i].classList.remove('hidden');
            }
            
            currentIndex += itemsPerPage;
            
            // Nếu đã hiển thị hết, ẩn nút "Xem thêm" và hiển thị nút "Thu gọn"
            if (currentIndex >= articleCards.length) {
                loadMoreBtn.classList.add('hidden');
                collapseBtn.classList.remove('hidden');
            }
        });
        
        // Xử lý nút "Thu gọn"
        collapseBtn.addEventListener('click', function() {
            // Ẩn tất cả bài viết từ index 4 trở đi
            for (let i = 4; i < articleCards.length; i++) {
                articleCards[i].classList.add('hidden');
            }
            
            // Reset về trạng thái ban đầu
            currentIndex = 4;
            loadMoreBtn.classList.remove('hidden');
            collapseBtn.classList.add('hidden');
            
            // Scroll lên đầu section
            document.querySelector('.article-grid-section').scrollIntoView({ behavior: 'smooth' });
        });
    }
});

// Thanh 6 - slider
document.addEventListener('DOMContentLoaded', function () {
    var swiper = new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true, 
        initialSlide: 2,
        slidesPerView: 3, 
        
        loop: true, 
        slideToClickedSlide: true, 
        
        coverflowEffect: {
            rotate: 0,      
            stretch: -45,     
            depth: 100,     
            modifier: 1,
            slideShadows: false,
        },

        // Cập nhật class nút bấm mới ở đây
        navigation: {
            nextEl: ".momo-next-btn",
            prevEl: ".momo-prev-btn",
        },
    
        breakpoints: {
            0: {
                slidesPerView: 1.6,
                coverflowEffect: {
                    depth: 50, 
                }
            },
            768: {
                slidesPerView: 3, 
            }
        }
    });
});

// Thanh 7 - slider hướng dẫn
document.addEventListener('DOMContentLoaded', function () {
    var guideSwiper = new Swiper(".guide-swiper", {
        // Giữ nguyên class mặc định cho wrapper và slide
        loop: false,
        effect: 'fade',
        fadeEffect: {
            crossFade: true
        },
        navigation: {
            nextEl: ".guide-next-btn",
            prevEl: ".guide-prev-btn",
        },
        watchOverflow: true,
    });

    const stepItems = document.querySelectorAll('.step-item');
    const prevButton = document.querySelector('.guide-prev-btn');
    const nextButton = document.querySelector('.guide-next-btn');

    // --- HÀM ẨN/HIỆN NÚT ĐIỀU HƯỚNG ---
    function updateNavigationButtons() {
        // Nếu đang ở slide đầu tiên (index 0)
        if (guideSwiper.activeIndex === 0) {
            prevButton.style.display = 'none';
        } else {
            prevButton.style.display = 'flex';
        }

        // Nếu đang ở slide cuối cùng
        if (guideSwiper.activeIndex === guideSwiper.slides.length - 1) {
            nextButton.style.display = 'none';
        } else {
            nextButton.style.display = 'flex';
        }
    }

    // 1. Chạy hàm này ngay khi khởi tạo Swiper
    updateNavigationButtons();

    // 2. Sự kiện: Khi Slide thay đổi -> Cập nhật Active cho List và nút điều hướng
    guideSwiper.on('slideChange', function () {
        let activeIndex = guideSwiper.activeIndex;

        stepItems.forEach(item => item.classList.remove('active'));
        if(stepItems[activeIndex]) {
            stepItems[activeIndex].classList.add('active');
        }

        updateNavigationButtons();
    });

    // 3. Sự kiện: Khi Click vào List bên phải -> Chuyển Slide
    stepItems.forEach((item, index) => {
        item.addEventListener('click', function () {
            guideSwiper.slideTo(index);
        });
    });
});

// Thanh 8 - cẩm nang

document.addEventListener('DOMContentLoaded', function() {
    
    const loadMoreBtn = document.getElementById('blogLoadMoreBtn');
    const collapseBtn = document.getElementById('blogCollapseBtn');
    const blogGrid = document.querySelector('.momo-blog-grid'); // Lấy grid để cuộn lên khi thu gọn
    
    // 1. XỬ LÝ NÚT XEM THÊM
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const hiddenBlogs = document.querySelectorAll('.hidden-blog');
            
            // Hiện các bài viết
            hiddenBlogs.forEach(function(blog, index) {
                // Thay vì xóa class hidden-blog, ta đổi display trực tiếp để dễ quản lý lúc thu gọn
                blog.style.display = 'flex'; 
                
                // Animation fade-in
                blog.style.opacity = '0';
                setTimeout(function() {
                    blog.style.transition = 'opacity 0.5s ease';
                    blog.style.opacity = '1';
                }, 50 * index);
            });

            // Đổi nút: Ẩn "Xem thêm", Hiện "Thu gọn"
            loadMoreBtn.classList.add('hidden-btn');
            collapseBtn.classList.remove('hidden-btn');
        });
    }

    // 2. XỬ LÝ NÚT THU GỌN
    if (collapseBtn) {
        collapseBtn.addEventListener('click', function() {
            const hiddenBlogs = document.querySelectorAll('.hidden-blog');
            
            // Ẩn lại các bài viết
            hiddenBlogs.forEach(function(blog) {
                blog.style.display = 'none';
            });

            // Đổi nút: Ẩn "Thu gọn", Hiện "Xem thêm"
            collapseBtn.classList.add('hidden-btn');
            loadMoreBtn.classList.remove('hidden-btn');

            // UX: Cuộn nhẹ lên đầu danh sách tin tức (để người dùng không bị đứng giữa trang trống)
            if(blogGrid) {
                blogGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    }
});

// Thanh 9  - FAQ 
document.addEventListener('DOMContentLoaded', () => {
    // Select all accordion item containers with the new prefix
    const faqItems = document.querySelectorAll('.momo-data-accordion-item');

    faqItems.forEach(item => {
        const button = item.querySelector('.momo-data-question-button');
        const answer = item.querySelector('.momo-data-accordion-answer');

        // Initial setup based on data-state attribute
        const isExpanded = item.getAttribute('data-state') === 'expanded';
        if (!isExpanded) {
            answer.setAttribute('hidden', '');
            button.setAttribute('aria-expanded', 'false');
        } else {
            answer.removeAttribute('hidden');
            button.setAttribute('aria-expanded', 'true');
        }

        button.addEventListener('click', () => {
            const currentExpandedState = button.getAttribute('aria-expanded') === 'true';

            if (currentExpandedState) {
                // Collapse the section
                answer.setAttribute('hidden', '');
                button.setAttribute('aria-expanded', 'false');
                item.setAttribute('data-state', 'collapsed');
            } else {
                // Expand the section

                // Optional: Collapse all other open sections
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherButton = otherItem.querySelector('.momo-data-question-button');
                        const otherAnswer = otherItem.querySelector('.momo-data-accordion-answer');
                        if (otherButton.getAttribute('aria-expanded') === 'true') {
                            otherAnswer.setAttribute('hidden', '');
                            otherButton.setAttribute('aria-expanded', 'false');
                            otherItem.setAttribute('data-state', 'collapsed');
                        }
                    }
                });
                
                // Open the clicked section
                answer.removeAttribute('hidden');
                button.setAttribute('aria-expanded', 'true');
                item.setAttribute('data-state', 'expanded');
            }
        });
    });
});

// Thanh 10 - 
document.addEventListener('DOMContentLoaded', () => {
    const content = document.getElementById('articleContent');
    const button = document.getElementById('showMoreButton');
    const btnTextSpan = button ? button.querySelector('.btn-text') : null;
    const btnIcon = button ? button.querySelector('.momo-article-show-more-icon') : null;
    
    // Kiểm tra nếu không tìm thấy element thì dừng lại để tránh lỗi
    if (!content || !button) return;

    const truncatedClass = 'momo-article-is-truncated'; // Class bị cắt
    const fullContentClass = 'momo-article-full-content'; // Class hiện full

    button.addEventListener('click', () => {
        // Kiểm tra xem hiện tại đang bị cắt hay không
        const isTruncated = content.classList.contains(truncatedClass);
        
        if (isTruncated) {
            // --- HÀNH ĐỘNG: MỞ RỘNG (XEM THÊM) ---
            
            // Đổi class cho content
            content.classList.remove(truncatedClass);
            content.classList.add(fullContentClass);
            
            // Đổi chữ và xoay icon
            if (btnTextSpan) btnTextSpan.textContent = 'Thu gọn';
            if (btnIcon) btnIcon.classList.add('rotate-icon');
            
        } else {
            // --- HÀNH ĐỘNG: THU GỌN ---
            
            // Đổi class cho content
            content.classList.remove(fullContentClass);
            content.classList.add(truncatedClass);
            
            // Đổi chữ và xoay icon lại
            if (btnTextSpan) btnTextSpan.textContent = 'Xem thêm';
            if (btnIcon) btnIcon.classList.remove('rotate-icon');
            
            // Cuộn nhẹ lên đầu bài viết cho trải nghiệm tốt hơn
            // Dùng setTimeout nhỏ để đợi animation thu gọn bắt đầu
            setTimeout(() => {
                content.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
        }
    });
});

// Thanh 11

document.addEventListener('DOMContentLoaded', () => {
    
    // Tìm tất cả các nút bật/tắt thông tin trong footer
    const infoToggleButtons = document.querySelectorAll('.footer-column__info-toggle');

    infoToggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // Kiểm tra trạng thái hiện tại
            const isExpanded = button.getAttribute('aria-expanded') === 'true';
            
            // Đảo ngược trạng thái (true -> false, false -> true)
            button.setAttribute('aria-expanded', !isExpanded);

            /**
             * Ghi chú:
             * Trong một ứng dụng thực tế, bạn sẽ dùng 'aria-controls'
             * để tìm và hiển thị/ẩn panel thông tin tương ứng.
             * * Ví dụ:
             * const infoPanelId = button.getAttribute('aria-controls');
             * const infoPanel = document.getElementById(infoPanelId);
             * if (infoPanel) {
             * infoPanel.hidden = isExpanded; // Ẩn nếu đang mở, hiện nếu đang đóng
             * }
            */
            
            console.log(`Đã nhấn nút: ${button.getAttribute('aria-controls')}, trạng thái mới: ${!isExpanded}`);
        });
    });
});