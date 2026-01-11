// thanh 2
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
// thanh3
// --- THANH 3: KÉO ĐỂ CUỘN SUB-NAV ---
document.addEventListener('DOMContentLoaded', () => {
    const slider = document.getElementById('subnavScroll');
    if (!slider) return;

    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active'); // Có thể dùng class này để đổi cursor css
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault(); // Ngăn chặn bôi đen text khi kéo
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; // Tốc độ cuộn (nhân 2 để nhanh hơn)
        slider.scrollLeft = scrollLeft - walk;
    });
});
// thanh4
document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("heroTrack");
    const dynamicBtn = document.getElementById("heroDynamicBtn");
    const dots = document.querySelectorAll(".unique-dot");
    
    let currentIndex = 0;
    const totalSlides = 2; 
    const autoPlayInterval = 5000; 
    let autoPlayTimer;

    // Hàm cập nhật trạng thái slider + Vị trí nút
    function updateSlider() {
        // 1. Di chuyển track ảnh
        const translateX = -(currentIndex * 100);
        track.style.transform = `translateX(${translateX}%)`;

        // 2. Cập nhật dot active
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });

        // 3. Cập nhật vị trí nút (Quan trọng)
        if (currentIndex === 0) {
            // Đang ở Ảnh 1: Nút chạy sang PHẢI (để bấm Next)
            dynamicBtn.classList.add("pos-right");
            dynamicBtn.classList.remove("pos-left");
        } else {
            // Đang ở Ảnh 2: Nút chạy sang TRÁI (để bấm Back)
            dynamicBtn.classList.add("pos-left");
            dynamicBtn.classList.remove("pos-right");
        }
    }

    // Chuyển slide (Logic vòng lặp đơn giản cho 2 ảnh)
    function toggleSlide() {
        if (currentIndex === 0) {
            currentIndex = 1; // Đang 1 thì sang 2
        } else {
            currentIndex = 0; // Đang 2 thì về 1
        }
        updateSlider();
    }

    // --- Xử lý sự kiện ---

    // Click vào nút duy nhất
    dynamicBtn.addEventListener("click", function () {
        toggleSlide();
        resetAutoPlay();
    });

    // Click vào dot
    dots.forEach(dot => {
        dot.addEventListener("click", function() {
            const index = parseInt(this.getAttribute("data-index"));
            currentIndex = index;
            updateSlider();
            resetAutoPlay();
        });
    });

    // Auto Play (Tự động chuyển tiếp)
    function startAutoPlay() {
        autoPlayTimer = setInterval(toggleSlide, autoPlayInterval);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayTimer);
        startAutoPlay();
    }

    // Khởi chạy: Gọi updateSlider ngay lập tức để set vị trí nút ban đầu
    updateSlider(); 
    startAutoPlay();
});
// thanh7
document.addEventListener('DOMContentLoaded', function() {
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    const swiper = new Swiper('.momo-qr-main-swiper', {
        slidesPerView: 1,
        spaceBetween: 10,
        // Cấu hình Desktop hiện 3 ảnh cùng lúc
        breakpoints: {
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            }
        },
        navigation: {
            nextEl: '#btn-next',
            prevEl: '#btn-prev',
        },
        on: {
            init: function (s) {
                updateNavigationVisibility(s);
            },
            slideChange: function (s) {
                updateNavigationVisibility(s);
            }
        }
    });

    function updateNavigationVisibility(s) {
        // Kiểm tra nếu ở vị trí bắt đầu (ảnh 1, 2, 3)
        if (s.isBeginning) {
            btnPrev.classList.add('momo-qr-arrow--hidden');
        } else {
            btnPrev.classList.remove('momo-qr-arrow--hidden');
        }

        // Kiểm tra nếu đã chạm mốc cuối (ảnh 2, 3, 4)
        if (s.isEnd) {
            btnNext.classList.add('momo-qr-arrow--hidden');
        } else {
            btnNext.classList.remove('momo-qr-arrow--hidden');
        }
    }
});
// thanh8
document.addEventListener('DOMContentLoaded', () => {
    // Khởi tạo hiển thị cho Tab đầu tiên
    updateUI(0);
});

// Trạng thái hiện tại của mỗi tab [Tab 0, Tab 1, Tab 2]
let currentSteps = [0, 0, 0];
const totalSteps = 3;

/**
 * Chuyển đổi giữa các Tab
 * @param {number} tabIndex - Index của tab cần chuyển
 */
function switchTab(tabIndex) {
    // 1. Cập nhật trạng thái nút Tab
    document.querySelectorAll('.qr-tut-tab-btn').forEach((btn, index) => {
        btn.classList.toggle('active', index === tabIndex);
    });

    // 2. Cập nhật hiển thị Panel
    document.querySelectorAll('.qr-tut-panel').forEach((panel, index) => {
        panel.classList.toggle('active', index === tabIndex);
    });

    // 3. Reset hoặc giữ nguyên trạng thái bước, cập nhật UI
    updateUI(tabIndex);
}

/**
 * Xử lý khi bấm nút Mũi tên (Prev/Next)
 * @param {number} tabIndex 
 * @param {number} direction - (-1: lùi, 1: tiến)
 */
function changeStep(tabIndex, direction) {
    const nextStep = currentSteps[tabIndex] + direction;
    if (nextStep >= 0 && nextStep < totalSteps) {
        currentSteps[tabIndex] = nextStep;
        updateUI(tabIndex);
    }
}

/**
 * Xử lý khi bấm trực tiếp vào Bước chữ
 */
function goToStep(tabIndex, stepIndex) {
    currentSteps[tabIndex] = stepIndex;
    updateUI(tabIndex);
}

/**
 * Hàm cập nhật giao diện chính (Slider, Mũi tên, Text Active)
 */
function updateUI(tabIndex) {
    const stepIndex = currentSteps[tabIndex];

    // A. Trượt Slider Ảnh
    const slider = document.getElementById(`slider-${tabIndex}`);
    if (slider) {
        slider.style.transform = `translateX(-${stepIndex * 100}%)`;
    }

    // B. Kiểm soát hiển thị Mũi tên (Logic: B1 phải, B2 cả hai, B3 trái)
    const prevBtn = document.getElementById(`prev-${tabIndex}`);
    const nextBtn = document.getElementById(`next-${tabIndex}`);

    if (prevBtn && nextBtn) {
        // Mặc định hiện
        prevBtn.style.display = 'flex';
        nextBtn.style.display = 'flex';

        if (stepIndex === 0) {
            prevBtn.style.display = 'none'; // Bước 1: Ẩn lùi
        } else if (stepIndex === totalSteps - 1) {
            nextBtn.style.display = 'none'; // Bước 3: Ẩn tiến
        }
    }

    // C. Highlight Text hướng dẫn
    const stepsContainer = document.getElementById(`steps-${tabIndex}`);
    if (stepsContainer) {
        Array.from(stepsContainer.children).forEach((step, index) => {
            step.classList.toggle('active', index === stepIndex);
        });
    }
}
//thanh 10

// --- CẤU HÌNH ---
let currentIndex = 0; 
const visibleCols = 3; 
const totalCols = 5;   
const maxIndex = totalCols - visibleCols; // = 2

// Khởi chạy kiểm tra nút ngay lúc đầu
document.addEventListener('DOMContentLoaded', updateButtonState);

function nextSlide() {
    if (currentIndex < maxIndex) {
        currentIndex++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlide();
    }
}

function updateSlide() {
    const track = document.getElementById('partnerTrack');
    
    // Tính toán vị trí trượt
    const translateValue = currentIndex * (100 / visibleCols); 
    track.style.transform = `translateX(-${translateValue}%)`;

    // Cập nhật trạng thái hiển thị của 2 nút
    updateButtonState();
}

function updateButtonState() {
    const btnNext = document.getElementById('btnNext');
    const btnPrev = document.getElementById('btnPrev');

    // 1. Xử lý nút PREV (Ẩn nếu đang ở đầu - index 0)
    if (currentIndex === 0) {
        btnPrev.classList.add('hidden');
    } else {
        btnPrev.classList.remove('hidden');
    }

    // 2. Xử lý nút NEXT (Ẩn nếu đang ở cuối - maxIndex)
    if (currentIndex >= maxIndex) {
        btnNext.classList.add('hidden');
    } else {
        btnNext.classList.remove('hidden');
    }
}
// thanh 10
document.addEventListener('DOMContentLoaded', function() {
    const triggers = document.querySelectorAll('.mm-qa-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const isOpen = this.classList.contains('is-open');
            
            // 1. Đóng tất cả câu khác
            document.querySelectorAll('.mm-qa-trigger').forEach(btn => {
                btn.classList.remove('is-open');
                btn.nextElementSibling.style.maxHeight = null;
            });

            // 2. Nếu đang đóng thì mở câu hiện tại
            if (!isOpen) {
                this.classList.add('is-open');
                const content = this.nextElementSibling;
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});
// thanh 11
document.addEventListener("DOMContentLoaded", function () {
    // CẤU HÌNH
    const showCount = 4; // Số lượng hiện ban đầu & số lượng hiện thêm mỗi lần bấm

    const cards = document.querySelectorAll(".mm-promo-card");
    const loadBtn = document.getElementById("loadMoreBtn");
    
    // Biến theo dõi số lượng đang hiển thị
    let visibleItems = showCount;

    // 1. KHỞI TẠO: Ẩn tất cả các card từ vị trí thứ 5 (index 4) trở đi
    cards.forEach((card, index) => {
        if (index >= showCount) {
            card.classList.add("mm-hidden");
        }
    });

    // 2. XỬ LÝ SỰ KIỆN BẤM NÚT "XEM THÊM"
    if (loadBtn) {
        loadBtn.addEventListener("click", function () {
            // Tính toán vị trí bắt đầu và kết thúc cho lần hiện tiếp theo
            const nextLimit = visibleItems + showCount;

            // Lặp qua các card để gỡ class ẩn
            for (let i = visibleItems; i < nextLimit; i++) {
                if (cards[i]) {
                    cards[i].classList.remove("mm-hidden");
                }
            }

            // Cập nhật số lượng đang hiện
            visibleItems = nextLimit;

            // 3. KIỂM TRA: Nếu đã hiện hết tất cả card thì ẩn nút luôn
            if (visibleItems >= cards.length) {
                loadBtn.style.display = "none";
            }
        });
    }
});
// thanh12
document.addEventListener("DOMContentLoaded", function() {
  const ctaBar = document.getElementById("my-unique-cta-bar");
  
  // Ngưỡng cuộn (pixel) để hiện thanh bar
  const scrollThreshold = 300; 

  window.addEventListener("scroll", function() {
    // Lấy vị trí cuộn hiện tại
    const currentScroll = window.scrollY || document.documentElement.scrollTop;

    if (currentScroll > scrollThreshold) {
      // Nếu cuộn quá 300px -> Thêm class để hiện
      ctaBar.classList.add("is-visible");
    } else {
      // Nếu ở trên đầu trang -> Xóa class để ẩn
      ctaBar.classList.remove("is-visible");
    }
  });
});
// thanh13
//Thanh 12
document.addEventListener('DOMContentLoaded', function() {
    // 1. Tự động ẩn chi tiết liên hệ khi ở giao diện điện thoại
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
        const details = document.querySelector('.footer__contact-details');
        if(details) details.style.display = 'none';
    }

    // 2. Xử lý sự kiện click nút toggle
    const toggleBtns = document.querySelectorAll('.footer__toggle-btn');

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Tìm phần nội dung kế tiếp
            const content = this.parentElement.nextElementSibling;
            
            if (content.style.display === 'none' || !content.style.display) {
                content.style.display = 'block';
                this.innerHTML = '▲'; // Đổi mũi tên lên
            } else {
                content.style.display = 'none';
                this.innerHTML = '▼'; // Đổi mũi tên xuống
            }
        });
    });
});
