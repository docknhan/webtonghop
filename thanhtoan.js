// 9
function handleToggleOffers() {
    const hiddenCards = document.querySelectorAll('.offer-card.is-hidden');
    const btn = document.getElementById('toggleBtn');
    const label = document.getElementById('btnLabel');

    hiddenCards.forEach(card => {
        card.classList.toggle('is-visible');
    });

    if (btn.classList.contains('expanded')) {
        btn.classList.remove('expanded');
        label.innerText = "Xem thêm";
        // Cuộn lên khi thu gọn
        document.querySelector('.momo-offers').scrollIntoView({ behavior: 'smooth' });
    } else {
        btn.classList.add('expanded');
        label.innerText = "Thu gọn";
    }
}
// 10
const guideStepsData = [
    {
        // MỤC 1: THANH TOÁN HÓA ĐƠN
        steps: [
            { title: "Chọn dịch vụ Thanh toán hóa đơn", desc: "Đăng nhập MoMo. Tại màn hình chính, chọn mục Thanh toán hóa đơn.", img: "https://homepage.momocdn.net/img/momo-upload-api-210419151830-637544423106567453.jpg" },
            { title: "Chọn Điện", desc: "Chọn biểu tượng Điện để bắt đầu quy trình.", img: "https://homepage.momocdn.net/img/momo-upload-api-210413142151-637539205112944659.jpg" },
            { title: "Nhập thông tin hóa đơn", desc: "Nhập mã khách hàng (PE...) và chọn Tiếp tục.", img: "https://homepage.momocdn.net/img/momo-upload-api-210416164117-637541880779758572.jpg" },
            { title: "Kiểm tra thông tin", desc: "Xác nhận số tiền và tên chủ hộ chính xác.", img: "https://homepage.momocdn.net/img/momo-upload-api-210416164127-637541880871680239.jpg" },
            { title: "Xác nhận thanh toán", desc: "Bấm Xác nhận để hoàn tất giao dịch.", img: "https://homepage.momocdn.net/img/momo-upload-api-210416164134-637541880942403067.jpg" }
        ]
    },
    {
        // MỤC 2: TRA CỨU
        steps: [
            { title: "Vào Lịch sử giao dịch", desc: "Chọn biểu tượng Lịch sử GD tại màn hình chính.", img: "https://homepage.momocdn.net/img/momo-upload-api-210419151830-637544423106567453.jpg" },
            { title: "Tra cứu chi tiết", desc: "Chọn hóa đơn cần xem để kiểm tra biên lai.", img: "https://homepage.momocdn.net/img/momo-upload-api-210416164127-637541880871680239.jpg" }
        ]
    },
    {
        // MỤC 3: THANH TOÁN TỰ ĐỘNG - ĐÃ SỬA LỖI ẢNH BƯỚC 2
        steps: [
            { title: "Cài đặt thanh toán tự động", desc: "Chọn mục Thanh toán tự động trong phần Quản lý hóa đơn.", img: "https://homepage.momocdn.net/img/momo-upload-api-210413142151-637539205112944659.jpg" },
            { title: "Xác nhận đăng ký", desc: "Hệ thống thông báo đăng ký thành công dịch vụ trả tự động.", img: "https://homepage.momocdn.net/img/momo-upload-api-210419151830-637544423106567453.jpg" }
        ]
    }
];

function changeTab(idx) {
    const tabs = document.querySelectorAll('.tab-item');
    const list = document.getElementById('stepperList');
    tabs.forEach((t, i) => i === idx ? t.classList.add('active') : t.classList.remove('active'));
    
    const data = guideStepsData[idx];
    let html = '';
    data.steps.forEach((s, i) => {
        html += `<div class="step-box ${i === 0 ? 'active' : ''}" onclick="activeStep(this, '${s.img}')">
                    <div class="step-num">${i + 1}</div>
                    <div class="step-info">
                        <h4 class="step-text">${s.title}</h4>
                        <p class="step-sub-desc">${s.desc}</p>
                    </div>
                 </div>`;
    });
    list.innerHTML = html;
    document.getElementById('mainMockup').src = data.steps[0].img;
}

function activeStep(el, path) {
    document.querySelectorAll('.step-box').forEach(s => s.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('mainMockup').src = path;
}

window.onload = () => changeTab(0);
// 11
function toggleFaq(element) {
    // 1. Xác định item cha của nút vừa bấm
    const currentItem = element.parentElement;
    
    // 2. Tìm tất cả các item khác trong danh sách
    const allItems = document.querySelectorAll('.faq-item');

    // 3. Đóng tất cả các item khác (trừ item đang bấm)
    allItems.forEach(item => {
        if (item !== currentItem) {
            item.classList.remove('active');
        }
    });

    // 4. Bật/Tắt item đang bấm
    currentItem.classList.toggle('active');
}
// 12
function switchSecurityTab(index) {
    // 1. Xử lý nút Tab
    const tabs = document.querySelectorAll('.security-tabs .tab-btn');
    tabs.forEach(tab => tab.classList.remove('active'));
    tabs[index].classList.add('active');

    // 2. Xử lý nội dung Panel
    const panels = document.querySelectorAll('.tab-panel');
    panels.forEach(panel => panel.classList.remove('active'));
    
    // Hiện panel tương ứng
    const targetPanel = document.getElementById(`panel-${index}`);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }
}
// 13
function toggleSeoContent() {
    // 1. Lấy các phần tử cần thiết
    const content = document.getElementById('articleContent');
    const btnText = document.getElementById('btnText');
    const btn = document.getElementById('toggleSeoBtn');

    // 2. Kiểm tra trạng thái hiện tại (có đang đóng không?)
    const isCollapsed = content.classList.contains('collapsed');

    if (isCollapsed) {
        // HÀNH ĐỘNG: MỞ RỘNG
        content.classList.remove('collapsed');
        content.classList.add('expanded');
        
        // Đổi chữ và xoay mũi tên
        btnText.innerText = "Thu gọn";
        btn.classList.add('open');
    } else {
        // HÀNH ĐỘNG: THU GỌN
        content.classList.remove('expanded');
        content.classList.add('collapsed');
        
        // Đổi chữ và xoay mũi tên lại
        btnText.innerText = "Xem thêm";
        btn.classList.remove('open');

        // (Tùy chọn) Cuộn nhẹ lên đầu bài viết để người dùng không bị lạc
        document.querySelector('.seo-section').scrollIntoView({ behavior: 'smooth' });
    }
}
// 14
document.addEventListener('DOMContentLoaded', function() {
    // 1. Lấy các phần tử cần thiết bằng ID
    const modal = document.getElementById('qrModal');         // Khung Modal
    const btnOpen = document.getElementById('btnOpenQR');     // Nút "THANH TOÁN NGAY" ở footer
    const btnClose = document.getElementById('btnCloseQR');   // Nút X đóng trên PC

    // 2. Hàm mở Modal
    function showModal() {
        if (modal) {
            modal.classList.add('active');       // Thêm class active để hiện modal
            document.body.style.overflow = 'hidden'; // Khóa không cho cuộn trang web phía sau
        }
    }

    // 3. Hàm đóng Modal
    function hideModal() {
        if (modal) {
            modal.classList.remove('active');    // Bỏ class active để ẩn modal
            document.body.style.overflow = '';   // Cho phép cuộn trang lại bình thường
        }
    }

    // 4. Gán sự kiện Click (Bấm nút thì chạy hàm)
    if (btnOpen) {
        btnOpen.addEventListener('click', showModal);
    }

    if (btnClose) {
        btnClose.addEventListener('click', hideModal);
    }

    // 5. Tính năng phụ: Bấm ra ngoài vùng trắng (vào vùng đen mờ) cũng tự đóng
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                hideModal();
            }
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