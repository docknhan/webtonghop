/**
 * Topbar Banner Module
 * Xử lý các tương tác với topbar banner
 */

document.addEventListener('DOMContentLoaded', function() {
    const topbarContainer = document.querySelector('.topbar-container');
    const topbarLink = document.querySelector('.topbar-link');
    const topbarImage = document.querySelector('.topbar-image');
    
    // Kiểm tra xem banner có tồn tại không
    if (!topbarContainer) {
        console.warn('Topbar banner không tồn tại trên trang');
        return;
    }
    
    // 1. Xử lý click tracking (có thể tích hợp với analytics)
    topbarLink.addEventListener('click', function(e) {
        console.log('Topbar banner được click, đang điều hướng đến:', this.href);
        
        // Có thể thêm code tracking ở đây
        // Ví dụ: sendAnalyticsEvent('banner_click', { banner_name: 'topbar_finance' });
        
        // Nếu cần xử lý đặc biệt trước khi điều hướng
        // e.preventDefault();
        // // Thực hiện các xử lý khác...
        // window.location.href = this.href;
    });
    
    // 2. Xử lý lazy loading cho hình ảnh (nếu cần)
    function lazyLoadImage() {
        if (!topbarImage) return;
        
        // Nếu hình ảnh đã có src, không cần lazy load
        if (topbarImage.src && topbarImage.src !== window.location.href) {
            return;
        }
        
        // Tạo Intersection Observer để lazy load
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const srcset = img.getAttribute('data-srcset');
                    const src = img.getAttribute('data-src');
                    
                    if (srcset) img.srcset = srcset;
                    if (src) img.src = src;
                    
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        observer.observe(topbarImage);
    }
    
    // 3. Xử lý khi hình ảnh load xong
    if (topbarImage) {
        topbarImage.addEventListener('load', function() {
            this.style.background = 'none'; // Xóa hiệu ứng loading
            console.log('Topbar banner hình ảnh đã load thành công');
        });
        
        topbarImage.addEventListener('error', function() {
            console.error('Không thể load hình ảnh topbar banner');
            // Có thể hiển thị hình ảnh fallback ở đây
            // this.src = 'path/to/fallback-image.jpg';
        });
    }
    
    // 4. Xử lý responsive (nếu cần thay đổi nội dung theo kích thước)
    function handleResponsive() {
        const screenWidth = window.innerWidth;
        
        if (screenWidth <= 639) {
            // Xử lý cho mobile
            console.log('Mobile view - đang hiển thị hình ảnh mobile');
        } else {
            // Xử lý cho desktop
            console.log('Desktop view - đang hiển thị hình ảnh desktop');
        }
    }
    
    // Gọi lần đầu khi trang load
    handleResponsive();
    
    // Theo dõi thay đổi kích thước cửa sổ
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(handleResponsive, 250);
    });
    
    // 5. Thêm lớp khi scroll (nếu muốn banner cố định)
    let lastScrollTop = 0;
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Đang scroll xuống và đã scroll được 100px
            // topbarContainer.classList.add('topbar-hidden');
        } else {
            // Đang scroll lên
            // topbarContainer.classList.remove('topbar-hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
});

// Hàm hỗ trợ cho các module khác (nếu cần)
const TopbarModule = {
    /**
     * Ẩn/hiện topbar banner
     * @param {boolean} show - true để hiện, false để ẩn
     */
    toggleVisibility: function(show) {
        const topbar = document.querySelector('.topbar-container');
        if (!topbar) return;
        
        if (show) {
            topbar.style.display = 'block';
            console.log('Topbar banner đã được hiển thị');
        } else {
            topbar.style.display = 'none';
            console.log('Topbar banner đã được ẩn');
        }
    },
    
    /**
     * Thay đổi URL link của banner
     * @param {string} newUrl - URL mới
     */
    updateLink: function(newUrl) {
        const link = document.querySelector('.topbar-link');
        if (!link) return;
        
        link.href = newUrl;
        console.log('Topbar banner link đã được cập nhật:', newUrl);
    }
};

// Export module nếu sử dụng module system
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TopbarModule;
}

//Thanh 2
document.addEventListener('DOMContentLoaded', () => {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const iconOpen = mobileBtn.querySelector('.icon-menu.open');
    const iconClose = mobileBtn.querySelector('.icon-menu.close');

    // Xử lý bật/tắt Mobile Menu
    mobileBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        iconOpen.classList.toggle('hidden', isOpen);
        iconClose.classList.toggle('hidden', !isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Đóng menu khi resize lên màn hình lớn
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            mobileDrawer.classList.remove('open');
            iconOpen.classList.remove('hidden');
            iconClose.classList.add('hidden');
            document.body.style.overflow = '';
        }
    });
});
//Thanh 3
document.addEventListener("DOMContentLoaded", function() {
    const navList = document.querySelector('.sub-nav__list');
    const activeItem = document.querySelector('.sub-nav__item--active');

    if (activeItem && navList) {
        // Tính toán để cuộn mục Active vào giữa khung nhìn của thanh cuộn
        const offsetLeft = activeItem.offsetLeft;
        const halfWidthNav = navList.clientWidth / 2;
        const halfWidthActive = activeItem.clientWidth / 2;

        navList.scrollTo({
            left: offsetLeft - halfWidthNav + halfWidthActive,
            behavior: 'smooth'
        });
    }

    // Xử lý đổi màu khi scroll (tùy chọn thêm)
    window.addEventListener('scroll', function() {
        const subNav = document.querySelector('.sub-nav');
        if (window.scrollY > 50) {
            subNav.style.borderBottom = "1px solid #f3f4f6";
        } else {
            subNav.style.borderBottom = "none";
        }
    });
});

//Thanh 4
document.addEventListener('DOMContentLoaded', function () {
    const swiper = new Swiper('.hero-slider', {
        // QUAN TRỌNG: loop phải là false để logic ẩn nút hoạt động
        loop: false, 
        
        speed: 600,
        effect: 'slide',

        // Cấu hình dấu chấm phân trang
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        
        // Cấu hình nút mũi tên
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});

//Thanh 5
document.addEventListener('DOMContentLoaded', () => {
    const playBtn = document.getElementById('playBtn');
    const videoWrapper = document.getElementById('videoWrapper');

    if (playBtn && videoWrapper) {
        playBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Lấy ID video từ data attribute
            const videoId = playBtn.getAttribute('data-video-id');
            
            // Tạo thẻ iframe YouTube
            const iframe = document.createElement('iframe');
            iframe.setAttribute('src', `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`);
            iframe.setAttribute('title', 'YouTube video player');
            iframe.setAttribute('frameborder', '0');
            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
            iframe.setAttribute('allowfullscreen', '');
            iframe.classList.add('video-iframe');

            // Xóa nội dung cũ (ảnh và nút play)
            videoWrapper.innerHTML = '';
            
            // Thêm iframe vào
            videoWrapper.appendChild(iframe);
        });
    }
});

//Thanh 6
document.addEventListener('DOMContentLoaded', () => {
    const btnExperience = document.getElementById('btnExperience');

    if (btnExperience) {
        btnExperience.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Hành động giả lập: Cuộn xuống phần QR hoặc mở app
            console.log('User clicked Experience button');
            alert('Chuyển hướng đến App MoMo để trải nghiệm...');
            
            // Trong thực tế, có thể là deeplink:
            // window.location.href = "momo://action...";
        });
    }
});

//Thanh 7
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Hàm khởi tạo Slider ---
    function initTabSlider(sliderClass, nextBtn, prevBtn, stepsId) {
        const steps = document.querySelectorAll(`#${stepsId} .step-item`);

        const swiper = new Swiper(sliderClass, {
            speed: 500,
            effect: 'fade',
            fadeEffect: { crossFade: true },
            observer: true,       
            observeParents: true, 
            
            navigation: {
                nextEl: nextBtn,
                prevEl: prevBtn,
            },
            on: {
                slideChange: function () {
                    updateActiveStep(this.activeIndex, steps);
                }
            }
        });

        // Click text -> đổi ảnh
        steps.forEach((step, index) => {
            step.addEventListener('click', () => {
                swiper.slideTo(index);
            });
        });

        return swiper;
    }

    // Hàm cập nhật màu sắc text active
    function updateActiveStep(activeIndex, stepsNodeList) {
        stepsNodeList.forEach(step => step.classList.remove('step-item--active'));
        if (stepsNodeList[activeIndex]) {
            stepsNodeList[activeIndex].classList.add('step-item--active');
        }
    }

    // --- 2. Khởi tạo Slider cho 2 Tab ---
    initTabSlider('.guide-slider-mtcn', '.mtcn-next', '.mtcn-prev', 'steps-mtcn');
    initTabSlider('.guide-slider-auto', '.auto-next', '.auto-prev', 'steps-auto');

    // --- 3. Logic Chuyển Tab ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.guide-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Xóa active cũ
            tabBtns.forEach(b => b.classList.remove('tab-btn--active'));
            contents.forEach(c => c.classList.remove('active-content'));

            // Thêm active mới
            btn.classList.add('tab-btn--active');
            
            if (btn.id === 'tab-mtcn') {
                document.getElementById('content-mtcn').classList.add('active-content');
            } else {
                document.getElementById('content-auto').classList.add('active-content');
            }
        });
    });

});

//Thanh 9
document.addEventListener('DOMContentLoaded', function() {
    // Lấy danh sách các bài viết và nút bấm
    const blogCards = document.querySelectorAll('.blog-card');
    const loadMoreBtn = document.getElementById('btnLoadMore');
    
    // Cấu hình số lượng
    let itemsToShow = 4; // Ban đầu hiện 4 bài
    const increment = 4; // Mỗi lần bấm hiện thêm 4 bài

    // --- PHẦN 1: KHỞI TẠO ---
    
    // Nếu tổng số bài <= 4, ẩn luôn nút bấm
    if (blogCards.length <= itemsToShow) {
        loadMoreBtn.style.display = 'none';
    } else {
        // Đảm bảo chỉ hiện 4 bài đầu, các bài sau thêm class hidden-item
        blogCards.forEach((card, index) => {
            if (index < itemsToShow) {
                card.classList.remove('hidden-item');
            } else {
                card.classList.add('hidden-item');
            }
        });
    }

    // --- PHẦN 2: XỬ LÝ SỰ KIỆN CLICK ---
    
    loadMoreBtn.addEventListener('click', function() {
        // Lấy thẻ chứa text bên trong nút (để giữ nguyên icon)
        // Lưu ý: Code này giả định text nằm ngay trong button sau icon
        
        // KIỂM TRA TRẠNG THÁI NÚT
        if (loadMoreBtn.classList.contains('collapse-mode')) {
            // === LOGIC THU HỒI ===
            itemsToShow = 4;
            
            // Ẩn các bài từ vị trí thứ 5 trở đi
            blogCards.forEach((card, index) => {
                if (index >= itemsToShow) {
                    card.classList.add('hidden-item');
                    card.classList.remove('fade-in'); // Reset hiệu ứng
                }
            });

            // Đổi giao diện nút về "Xem thêm"
            loadMoreBtn.classList.remove('collapse-mode');
            updateButtonText(loadMoreBtn, "Xem thêm");
            
            // Cuộn màn hình lên đầu danh sách bài viết một cách mượt mà
            document.getElementById('blogGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });

        } else {
            // === LOGIC XEM THÊM ===
            const currentVisible = itemsToShow;
            itemsToShow += increment;

            // Hiện các bài tiếp theo
            for (let i = currentVisible; i < itemsToShow && i < blogCards.length; i++) {
                const card = blogCards[i];
                card.classList.remove('hidden-item');
                card.classList.add('fade-in'); // Thêm hiệu ứng xuất hiện
            }

            // Kiểm tra nếu đã hiện hết tất cả bài
            if (itemsToShow >= blogCards.length) {
                // Chuyển sang chế độ "Thu hồi"
                loadMoreBtn.classList.add('collapse-mode');
                updateButtonText(loadMoreBtn, "Thu hồi");
                
                // Đảo ngược icon mũi tên (tùy chọn)
                const icon = loadMoreBtn.querySelector('svg');
                if(icon) icon.style.transform = "rotate(180deg)";
            }
        }
    });

    // Hàm phụ trợ để đổi chữ mà không làm mất icon SVG
    function updateButtonText(button, newText) {
        // Giữ lại thẻ SVG cũ
        const icon = button.querySelector('svg');
        button.innerHTML = ''; // Xoá nội dung cũ
        if(icon) {
            // Reset transform nếu quay về chế độ Xem thêm
            if (newText === "Xem thêm") icon.style.transform = "rotate(0deg)"; 
            button.appendChild(icon); // Thêm lại icon
        }
        button.appendChild(document.createTextNode(" " + newText)); // Thêm chữ mới
    }
});

//Thanh 10
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // 1. Đóng tất cả các câu khác đang mở (Accordion effect)
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = null;
                }
            });

            // 2. Toggle trạng thái của câu hiện tại
            if (isActive) {
                item.classList.remove('active');
                content.style.maxHeight = null;
            } else {
                item.classList.add('active');
                // Tính toán chiều cao thực tế để mở mượt mà
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});

//Thanh 11
document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('toggleBtn');
    const content = document.getElementById('articleContent');
    const btnText = toggleBtn.querySelector('.btn-text');

    toggleBtn.addEventListener('click', function() {
        // 1. Toggle class 'collapsed' trên nội dung
        content.classList.toggle('collapsed');
        
        // 2. Toggle class 'expanded' trên nút (để xoay mũi tên)
        toggleBtn.classList.toggle('expanded');

        // 3. Kiểm tra trạng thái để đổi chữ
        if (content.classList.contains('collapsed')) {
            // Nếu đang đóng -> Chữ là "Xem thêm"
            btnText.textContent = "Xem thêm";
            
            // Cuộn nhẹ lên đầu bài viết nếu đang ở quá xa (tuỳ chọn)
            // content.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            // Nếu đang mở -> Chữ là "Thu gọn"
            btnText.textContent = "Thu gọn";
        }
    });
});

//Thanh 12
document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.getElementById('js-toggle-contact');
    const contactContent = document.getElementById('js-contact-content');

    if (toggleBtn && contactContent) {
        toggleBtn.addEventListener('click', function() {
            // Kiểm tra trạng thái hiện tại
            if (contactContent.style.display === 'none') {
                contactContent.style.display = 'block';
                toggleBtn.style.transform = 'rotate(180deg)'; // Xoay mũi tên
            } else {
                contactContent.style.display = 'none';
                toggleBtn.style.transform = 'rotate(0deg)';
            }
        });
        
        // Mặc định ẩn trên mobile khi mới vào (nếu muốn)
        // if (window.innerWidth < 768) {
        //     contactContent.style.display = 'none';
        // }
    }
});