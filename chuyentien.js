// 4
document.addEventListener('DOMContentLoaded', function () {
    const swiper = new Swiper('.hero-slider', {
        // 1. Lặp vô tận (Hết slide 2 quay về slide 1)
        loop: true,

        // 2. Tự động chạy sau 4 giây
        autoplay: {
            delay: 4000,
            disableOnInteraction: false, // Vẫn chạy tiếp sau khi người dùng vuốt
        },

        // 3. Hiệu ứng trượt ngang
        speed: 600,
        effect: 'slide',

        // 4. Kích hoạt dấu chấm tròn
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        // 5. Kích hoạt mũi tên Next/Prev
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});
// 6
// Chờ HTML tải xong mới chạy code
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Lấy phần tử bằng ID chính xác
    const content = document.getElementById('content-wrapper');
    const btn = document.getElementById('toggle-btn');
    
    // Nếu không tìm thấy phần tử thì dừng lại (tránh lỗi)
    if (!content || !btn) {
        console.error("LỖI: Không tìm thấy ID 'content-wrapper' hoặc 'toggle-btn' trong file HTML.");
        return;
    }

    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.icon-arrow');

    // 2. Thêm sự kiện click
    btn.addEventListener('click', function() {
        
        // Kiểm tra xem đang đóng hay mở
        const isCollapsed = content.classList.contains('collapsed');

        if (isCollapsed) {
            // --- NẾU ĐANG ĐÓNG -> MỞ RA ---
            content.classList.remove('collapsed');
            content.classList.add('expanded');
            
            // Đổi chữ và xoay mũi tên
            if(btnText) btnText.textContent = "Thu gọn";
            if(btnIcon) btnIcon.style.transform = "rotate(180deg)";
            
        } else {
            // --- NẾU ĐANG MỞ -> ĐÓNG LẠI ---
            content.classList.remove('expanded');
            content.classList.add('collapsed');
            
            // Đổi chữ và xoay mũi tên về cũ
            if(btnText) btnText.textContent = "Xem thêm";
            if(btnIcon) btnIcon.style.transform = "rotate(0deg)";

            // Cuộn nhẹ lên đầu bài viết
            content.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
});
// 8
// Dữ liệu ảnh cho TAB VÍ MOMO (5 bước theo code gốc)
const walletImages = [
    "https://homepage.momocdn.net/img/momo-upload-api-231122134940-638362577802048608.png", // Bước 1
    "https://homepage.momocdn.net/img/momo-upload-api-231122134940-638362577802048608.png", // Bước 2
    "https://homepage.momocdn.net/img/momo-upload-api-231122134959-638362577992610789.png", // Bước 3
    "https://homepage.momocdn.net/img/momo-upload-api-231122135003-638362578037320251.png", // Bước 4
    "https://homepage.momocdn.net/img/momo-upload-api-231122135008-638362578082308044.png"  // Bước 5
];

// Biến theo dõi chỉ số hiện tại
let currentStepIndex = 0;

// --- 1. CHỨC NĂNG CHUYỂN TAB ---
function switchTab(tabId) {
    // Ẩn tất cả nội dung tab
    const panels = document.querySelectorAll('.tab-content');
    panels.forEach(p => p.classList.remove('active'));

    // Bỏ active ở các nút tab
    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach(b => b.classList.remove('active'));

    // Hiện tab được chọn
    document.getElementById(tabId).classList.add('active');
    
    // Tìm nút tab tương ứng để active (dựa vào text hoặc thứ tự, ở đây dùng event.target trong HTML)
    event.currentTarget.classList.add('active');
}

// --- 2. CHỨC NĂNG CHUYỂN BƯỚC (Ví MoMo) ---
function updateWalletUI(index) {
    const screenImg = document.getElementById('wallet-screen');
    const steps = document.querySelectorAll('#wallet-steps .step-item');

    // Hiệu ứng mờ ảnh
    screenImg.style.opacity = 0.5;
    setTimeout(() => {
        screenImg.src = walletImages[index];
        screenImg.style.opacity = 1;
    }, 150);

    // Cập nhật active cho danh sách bước
    steps.forEach((step, i) => {
        if (i === index) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

// Gọi khi bấm trực tiếp vào dòng chữ
function setStep(type, index) {
    if (type === 'wallet') {
        currentStepIndex = index;
        updateWalletUI(currentStepIndex);
    }
}

// Gọi khi bấm nút mũi tên (Next/Prev)
function changeStep(type, direction) {
    if (type === 'wallet') {
        currentStepIndex += direction;

        // Xử lý vòng lặp (hết ảnh cuối quay về đầu)
        if (currentStepIndex >= walletImages.length) {
            currentStepIndex = 0;
        } else if (currentStepIndex < 0) {
            currentStepIndex = walletImages.length - 1;
        }

        updateWalletUI(currentStepIndex);
    }
}
// 9
document.addEventListener('DOMContentLoaded', function() {
    
    // Lấy nút Xem thêm
    const btnLoadMore = document.getElementById('btn-load-more');
    
    if (btnLoadMore) {
        btnLoadMore.addEventListener('click', function() {
            
            // 1. Tìm tất cả các bài viết đang bị ẩn (Tổng cộng 12 bài)
            const hiddenItems = document.querySelectorAll('.hidden-item');
            
            // 2. Hiện chúng ra (bằng cách xóa class 'hidden-item')
            hiddenItems.forEach(item => {
                item.classList.remove('hidden-item');
            });

            // 3. Ẩn nút bấm đi (vì đã hiện hết toàn bộ 16 tin)
            btnLoadMore.style.display = 'none';
            
            // Cuộn nhẹ xuống để người dùng biết có tin mới xuất hiện
            if (hiddenItems.length > 0) {
                hiddenItems[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    }
});
// 11
document.addEventListener('DOMContentLoaded', function() {
    
    const questions = document.querySelectorAll('.faq-question');

    questions.forEach(question => {
        question.addEventListener('click', function() {
            
            // Tìm item cha
            const item = this.parentElement;
            const answer = item.querySelector('.faq-answer');
            
            // Kiểm tra xem item này có đang mở không
            const isOpen = item.classList.contains('active');

            // --- Logic 1: Đóng tất cả các item khác (Accordion) ---
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // --- Logic 2: Nếu item chưa mở thì mở nó ra ---
            if (!isOpen) {
                item.classList.add('active');
                // Set max-height bằng chiều cao nội dung thật để trượt xuống
                answer.style.maxHeight = answer.scrollHeight + "px";
            } 
            // Nếu đã mở rồi thì Logic 1 đã đóng nó lại rồi, không cần làm gì thêm
        });
    });
});
// 12
// 12. BLOG LOGIC
const blogData = {
    'genz': {
        title: 'Chuyển khoản thời Gen Z vui hơn thời “ông bà ta” rất nhiều',
        description: 'Tình yêu thời nay có chưa biết vui hơn thời xưa không nhưng Chuyển khoản thời nay vui hơn nhiều lắm nha.'
    },
    'lixi': {
        title: 'Các cách lì xì Tết độc đáo trong dịp đầu năm Ất Tỵ năm 2025',
        description: 'Khám phá những phong cách lì xì công nghệ mới nhất cho năm 2025.'
    },
    'chuyenkhoan': {
        title: 'Cách chuyển khoản cho người thân phổ biến nhất',
        description: 'Trong những ngày bận rộn các ngân hàng đều tấp nập vậy thì làm cách nào để gửi tiền cho người thân nhanh nhất.'
    },
    'phongtuc': {
        title: 'Thú vị phong tục lì xì đầu năm ở các nước',
        description: 'Cùng tìm hiểu văn hóa lì xì độc đáo của các quốc gia lân cận.'
    }
};

function openPost(key) {
    const data = blogData[key];
    const modal = document.getElementById('blogModal');
    
    // Lấy thông tin từ thẻ vừa click
    const imgUrl = document.querySelector(`.card-image[data-key="${key}"]`).src;
    const viewCount = document.querySelector(`.card-title[data-key="${key}"] + .card-meta`).innerText;

    // Đổ dữ liệu vào Modal
    document.getElementById('modalImage').src = imgUrl;
    document.getElementById('modalTitle').innerText = data.title;
    document.getElementById('modalDescription').innerText = data.description;
    document.getElementById('modalViewCount').innerText = viewCount;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closePost() {
    document.getElementById('blogModal').classList.remove('show');
    document.body.style.overflow = '';
}

// Đóng khi click ra ngoài
window.onclick = function(event) {
    const modal = document.getElementById('blogModal');
    if (event.target == modal) closePost();
}
// 13. SECURITY TAB LOGIC
function switchSecurityTab(index) {
    // 1. Lấy tất cả các tab và panel
    const tabs = document.querySelectorAll('.security-tabs .tab-item');
    const panels = document.querySelectorAll('.security-panel');

    // 2. Gỡ bỏ trạng thái active hiện tại
    tabs.forEach(tab => tab.classList.remove('active'));
    panels.forEach(panel => panel.classList.remove('active'));

    // 3. Kích hoạt tab và panel tương ứng với vị trí click
    tabs[index].classList.add('active');
    panels[index].classList.add('active');
}
// 14
document.addEventListener('DOMContentLoaded', () => {
    // 1. Tìm nút kích hoạt (Nút cũ của bạn)
    const allButtons = document.querySelectorAll('.btn-primary');
    let triggerBtn = null;

    // Tìm nút có chữ "CHUYỂN TIỀN NGAY"
    allButtons.forEach(btn => {
        if (btn.innerText.toUpperCase().includes('CHUYỂN TIỀN NGAY')) {
            triggerBtn = btn;
        }
    });

    // 2. Khai báo Modal
    const modal = document.getElementById('momo-qr-modal');
    const closeBtn = document.getElementById('close-momo-modal');

    // 3. Hàm xử lý
    function openModal() {
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; 
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }

    // 4. Gắn sự kiện
    if (triggerBtn) {
        triggerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
        console.log("Đã kết nối nút Chuyển Tiền thành công!");
    } else {
        console.warn("Chưa tìm thấy nút có chữ 'CHUYỂN TIỀN NGAY'");
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
});
// 15
document.addEventListener('DOMContentLoaded', function() {
    
    // Xử lý nút mở rộng Footer trên Mobile
    const toggleBtn = document.getElementById('toggleCSKH');
    const contentGroup = document.getElementById('contentCSKH');

    if (toggleBtn && contentGroup) {
        toggleBtn.addEventListener('click', function() {
            
            // Toggle class 'active' để hiện/ẩn nội dung
            contentGroup.classList.toggle('active');
            
            // Xoay mũi tên
            const icon = toggleBtn.querySelector('svg');
            if (contentGroup.classList.contains('active')) {
                icon.style.transform = 'rotate(180deg)';
                icon.style.transition = 'transform 0.3s';
            } else {
                icon.style.transform = 'rotate(0deg)';
            }
        });
    }

    // Tự động ẩn các cột phụ trên mobile khi load (đã xử lý bằng CSS display:none)
});