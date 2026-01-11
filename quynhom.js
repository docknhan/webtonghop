document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // 1. SLIDER BANNER CHÍNH
    // ==========================================
    var mainSwiper = new Swiper(".mySwiper", {
        slidesPerView: "auto",
        centeredSlides: true,
        spaceBetween: 20,
        loop: true,
        navigation: {
            nextEl: ".nut-phai",
            prevEl: ".nut-trai",
        },
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        }
    });

    // ==========================================
    // 2. XỬ LÝ SLIDER TRONG TỪNG TAB (TUTORIAL)
    // ==========================================
    const panels = document.querySelectorAll('.tutorial-tab-panel');
    panels.forEach(function(panel) {
        const swiperContainer = panel.querySelector('.tutorial-swiper');
        const nextBtn = panel.querySelector('.swiper-button-next');
        const prevBtn = panel.querySelector('.swiper-button-prev');
        const steps = panel.querySelectorAll('.tutorial-step-item');

        if (swiperContainer) {
            const tabSwiper = new Swiper(swiperContainer, {
                slidesPerView: 1,
                spaceBetween: 0,
                effect: "slide",
                speed: 600,
                loop: true,
                observer: true,
                observeParents: true,
                autoplay: {
                    delay: 2500,
                    disableOnInteraction: false,
                },
                navigation: {
                    nextEl: nextBtn,
                    prevEl: prevBtn,
                },
                on: {
                    slideChange: function () {
                        highlightStepInPanel(steps, this.realIndex); 
                    }
                }
            });

            steps.forEach((step, index) => {
                step.addEventListener('click', () => {
                    tabSwiper.autoplay.stop();
                    tabSwiper.slideToLoop(index);
                });
            });
        }
    });

    function highlightStepInPanel(stepList, activeIndex) {
        stepList.forEach(s => s.classList.remove('active'));
        if (stepList.length > 0) {
            const actualIndex = activeIndex % stepList.length;
            if (stepList[actualIndex]) {
                stepList[actualIndex].classList.add('active');
            }
        }
    }

    // ==========================================
    // 3. XỬ LÝ CHUYỂN TAB
    // ==========================================
    const tabButtons = document.querySelectorAll('.tutorial-tab-button');
    const tabPanels = document.querySelectorAll('.tutorial-tab-panel');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab');
            tabPanels.forEach(panel => panel.classList.remove('active'));
            const targetPanel = document.getElementById(tabId + '-panel');
            if(targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // ==========================================
    // 4. NÚT XEM THÊM (NEWS)
    // ==========================================
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            const hiddenItems = document.querySelectorAll('.hidden-item');
            hiddenItems.forEach(function(item) {
                item.classList.remove('hidden-item');
                item.style.display = 'flex';
                item.style.opacity = '0';
                item.style.transition = 'opacity 0.5s';
                setTimeout(() => {
                    item.style.opacity = '1';
                }, 50);
            });
            loadMoreBtn.style.display = 'none';
        });
    }

    // ==========================================
    // 5. ACCORDION (HỎI ĐÁP) - 
    // ==========================================
    const buttons = document.querySelectorAll('.accordion-button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
                this.setAttribute('aria-expanded', 'false');
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
                this.setAttribute('aria-expanded', 'true');
            }
        });
    });

}); // 