// Khởi tạo Swiper
document.addEventListener('DOMContentLoaded', function () {
    const heroSwiper = new Swiper('.hero-slider', {
        // Vòng lặp vô tận
        loop: true,
        
        // Tốc độ chuyển slide (ms)
        speed: 600,

        // Tự động chạy sau 4 giây
        autoplay: {
            delay: 4000,
            disableOnInteraction: false, // Vẫn chạy tiếp sau khi người dùng vuốt
        },

        // Dấu chấm phân trang
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        // Nút mũi tên trái/phải
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        
        // Hiệu ứng khi chuyển slide (tuỳ chọn)
        effect: 'slide',
    });
});
/* THANH 6*/
const tabState = {
    'tab-1': 0, 'tab-2': 0, 'tab-3': 0, 'tab-4': 0, 'tab-5': 0
};

function openTab(event, tabId) {
    // 1. Ẩn tab cũ
    const panes = document.getElementsByClassName('tab-pane');
    for (let pane of panes) pane.classList.remove('active');

    // 2. Tắt active nút cũ
    const btns = document.getElementsByClassName('tab-btn');
    for (let btn of btns) btn.classList.remove('active');

    // 3. Mở tab mới
    document.getElementById(tabId).classList.add('active');
    event.currentTarget.classList.add('active');
}

function moveSlide(tabId, direction) {
    const idNum = tabId.split('-')[1];
    const track = document.getElementById(`track-${idNum}`);
    const totalSlides = track.children.length; // Tự động đếm số ảnh (3 hoặc 4)
    
    let newIndex = tabState[tabId] + direction;

    if (newIndex >= 0 && newIndex < totalSlides) {
        setSlide(tabId, newIndex);
    }
}

function setSlide(tabId, index) {
    tabState[tabId] = index;
    const idNum = tabId.split('-')[1]; 

    // Slide ảnh
    const track = document.getElementById(`track-${idNum}`);
    track.style.transform = `translateX(-${index * 100}%)`;

    // Active text
    const list = document.getElementById(`list-${idNum}`);
    const steps = list.getElementsByClassName('step-item');

    for (let i = 0; i < steps.length; i++) {
        if (i === index) {
            steps[i].classList.add('active');
        } else {
            steps[i].classList.remove('active');
        }
    }
}   
/* THANH 7*/
document.addEventListener('DOMContentLoaded', () => {
    const thumbs = document.querySelectorAll('.review-thumb');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const currentIdxText = document.getElementById('current-idx');
    const swipeContainer = document.getElementById('swipeContainer');
    
    let currentIndex = 0;
    let startX = 0;
    let isDragging = false;

    function updateImage(index) {
        if (index < 0) index = thumbs.length - 1;
        if (index >= thumbs.length) index = 0;
        currentIndex = index;
        lightboxImg.src = thumbs[currentIndex].src;
        currentIdxText.innerText = currentIndex + 1;
    }

    // Mở Lightbox
    thumbs.forEach((img, i) => {
        img.addEventListener('click', () => {
            updateImage(i);
            lightbox.style.display = 'flex';
        });
    });

    // CHỈ ĐÓNG KHI BẤM NÚT "ĐÓNG CỬA SỔ"
    document.getElementById('closeBtn').addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    // Nút điều hướng
    document.getElementById('nextBtn').addEventListener('click', () => updateImage(currentIndex + 1));
    document.getElementById('prevBtn').addEventListener('click', () => updateImage(currentIndex - 1));

    // LOGIC LƯỚT CHUỘT (SWIPE)
    swipeContainer.addEventListener('mousedown', (e) => {
        startX = e.clientX;
        isDragging = true;
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        let moveX = e.clientX - startX;
        // Hiệu ứng di chuyển ảnh theo chuột
        swipeContainer.style.transform = `translateX(${moveX}px)`;
    });

    window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        let endX = e.clientX;
        let diff = startX - endX;

        swipeContainer.style.transform = `translateX(0)`; // Reset vị trí

        if (Math.abs(diff) > 100) { // Nếu kéo quá 100px thì đổi ảnh
            if (diff > 0) updateImage(currentIndex + 1); // Kéo sang trái -> Next
            else updateImage(currentIndex - 1); // Kéo sang phải -> Prev
        }
    });

    // Hỗ trợ phím mũi tên
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'ArrowRight') updateImage(currentIndex + 1);
            if (e.key === 'ArrowLeft') updateImage(currentIndex - 1);
            if (e.key === 'Escape') lightbox.style.display = 'none';
        }
    });
});
/* THANH 8*/
document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".faq-button");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            // 1. Toggle class active để đổi màu chữ và xoay mũi tên
            this.classList.toggle("active");

            // 2. Xử lý đóng mở panel
            const answer = this.nextElementSibling;
            
            if (answer.style.maxHeight) {
                // Đóng lại
                answer.style.maxHeight = null;
                this.setAttribute("aria-expanded", "false");
            } else {
                // Mở ra
                answer.style.maxHeight = answer.scrollHeight + "px";
                this.setAttribute("aria-expanded", "true");
            }

            // 3. (Tùy chọn) Tự động đóng các câu khác khi mở câu mới
            // Giúp giao diện gọn gàng giống như trên App MoMo
            buttons.forEach(otherButton => {
                if (otherButton !== this && otherButton.classList.contains("active")) {
                    otherButton.classList.remove("active");
                    otherButton.nextElementSibling.style.maxHeight = null;
                    otherButton.setAttribute("aria-expanded", "false");
                }
            });
        });
    });
});
/* THANH 9*/
document.addEventListener("DOMContentLoaded", function() {
    // Tự động cập nhật năm hiện tại cho phần bản quyền
    const copyrightElement = document.querySelector(".copyright");
    if (copyrightElement) {
        const currentYear = new Date().getFullYear();
        // Giữ nguyên định dạng gốc: ©Copyright M_Service 2026
        // Nếu năm hiện tại > 2026 thì mới update, hoặc bạn có thể set luôn
        // copyrightElement.textContent = `©Copyright M_Service ${currentYear}`;
    }

    // (Tùy chọn) Thêm hiệu ứng hover mượt mà cho icon mạng xã hội
    const socialIcons = document.querySelectorAll('.social-icons img');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.filter = "brightness(1.2)";
        });
        icon.addEventListener('mouseleave', () => {
            icon.style.filter = "brightness(1)";
        });
    });
});