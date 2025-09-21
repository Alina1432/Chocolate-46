const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");

burger.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});




document.querySelector('.treat_scroll').addEventListener('click', function(e) {
  e.preventDefault();
  window.scrollTo({
    top: document.body.scrollHeight,
    behavior: 'smooth'
  });
});





document.querySelectorAll('.chocolate-item').forEach(item => {
  const img = item.querySelector('img');
  const text = item.querySelector('.hover-text');
  
  img.addEventListener('mouseover', () => text.style.display = 'block');
  img.addEventListener('mouseout', () => text.style.display = 'none');
});




function initializeSlider(containerSelector, dotsSelector, slidesSelector) {
    const sliderContainer = document.querySelector(containerSelector);
    const dots = document.querySelectorAll(dotsSelector);
    const slides = document.querySelectorAll(slidesSelector);

    let isMouseDown = false;
    let startX;
    let scrollLeft;
    const speedMultiplier = 0.7;
    let scrollTimeout;

    function updateDots() {
        const isMobile = window.innerWidth <= 767;

        if (isMobile) {
            const currentScroll = sliderContainer.scrollLeft;
            const slideWidth = slides[0].offsetWidth;
            const newIndex = Math.round(currentScroll / slideWidth);

            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[newIndex]) {
                dots[newIndex].classList.add('active');
            }
        } else {
            const maxScrollLeft = sliderContainer.scrollWidth - sliderContainer.clientWidth;
            const scrollProgress = maxScrollLeft > 0 ? sliderContainer.scrollLeft / maxScrollLeft : 0;
            const newIndex = Math.round(scrollProgress * (dots.length - 1));

            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[newIndex]) {
                dots[newIndex].classList.add('active');
            }
        }
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            const isMobile = window.innerWidth <= 767;
            const slideWidth = slides[0].offsetWidth;
            const gap = isMobile ? 0 : 17;
            const scrollPosition = index * (slideWidth + gap);

            sliderContainer.scrollTo({
                left: scrollPosition,
                behavior: 'smooth'
            });
            updateDots();
        });
    });

    sliderContainer.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isMouseDown = true;
        startX = e.pageX - sliderContainer.offsetLeft;
        scrollLeft = sliderContainer.scrollLeft;
        sliderContainer.style.cursor = 'grabbing';
    });

    sliderContainer.addEventListener('mouseup', () => {
        isMouseDown = false;
        sliderContainer.style.cursor = 'grab';
    });

    sliderContainer.addEventListener('mouseleave', () => {
        isMouseDown = false;
        sliderContainer.style.cursor = 'grab';
    });

    sliderContainer.addEventListener('mousemove', (e) => {
        if (!isMouseDown) return;
        e.preventDefault();
        const x = e.pageX - sliderContainer.offsetLeft;
        const walk = (x - startX) * speedMultiplier;
        sliderContainer.scrollLeft = scrollLeft - walk;
    });

    sliderContainer.addEventListener('touchstart', (e) => {
        isMouseDown = true;
        startX = e.touches[0].pageX - sliderContainer.offsetLeft;
        scrollLeft = sliderContainer.scrollLeft;
    }, { passive: true });

    sliderContainer.addEventListener('touchend', () => {
        isMouseDown = false;
    });

    sliderContainer.addEventListener('touchmove', (e) => {
        if (!isMouseDown) return;
        const x = e.touches[0].pageX - sliderContainer.offsetLeft;
        const walk = (x - startX) * speedMultiplier;
        sliderContainer.scrollLeft = scrollLeft - walk;
    }, { passive: true });

    sliderContainer.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            updateDots();
        }, 100);
    });

    window.addEventListener('load', updateDots);
    window.addEventListener('resize', updateDots);
    updateDots();
}

document.addEventListener('DOMContentLoaded', () => {
    initializeSlider('.products_slider', '.products_dots--dot', '.products_slider--slides--slide');
    initializeSlider('.loved_slider', '.loved_dots--dot', '.loved_slider--slides--slide');
});







// Отримуємо елементи
const openReviewModalBtn = document.getElementById('openReviewModalBtn');
const reviewModal = document.getElementById('reviewmodal');
const closeReviewModalBtn = document.getElementById('closeReviewModalBtn');
const reviewform = document.getElementById('reviewform');
const openReviewPopupBtn = document.getElementById('openreviewpopup');
const reviewPopup = document.getElementById('reviewpopup');
const closeReviewPopupBtn = document.getElementById('closereviewpopupbtn');

// 1. Відкриття модалки форми
openReviewModalBtn.onclick = () => {
    reviewModal.classList.add('active');
    reviewform.style.display = 'block'; // Форма повинна бути видимою
    reviewPopup.style.display = 'none'; // Попап прихований
};

// 2. Закриття модалки форми
closeReviewModalBtn.onclick = () => {
    reviewModal.classList.remove('active');
};

// 3. Відправка форми (показує попап)
openReviewPopupBtn.onclick = (event) => {
    event.preventDefault(); // Запобігає перезавантаженню сторінки
    reviewform.style.display = 'none'; // Приховуємо форму
    reviewPopup.style.display = 'flex'; // Показуємо попап
};

// 4. Закриття попапа
closeReviewPopupBtn.onclick = () => {
    reviewPopup.style.display = 'none'; // Приховуємо попап
    reviewform.style.display = 'block'; // Показуємо форму знову
    reviewModal.classList.remove('active'); // Закриваємо все модальне вікно
};

// 5. Закриття модалки при кліку на фон
window.onclick = (event) => {
    if (event.target === reviewModal) {
        reviewModal.classList.remove('active');
        reviewPopup.style.display = 'none';
        reviewform.style.display = 'block';
    }
};







/**
 * @fileoverview Main JavaScript for modal functionality.
 * Handles opening, closing, and keyboard events for the modal window.
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- DOM Elements ---
  const openModalBtn = document.getElementById('openModalBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalOverlay = document.getElementById('modalOverlay');

  // --- Functions ---
  /**
   * Opens the modal window by adding the 'is-open' class.
   * Also disables body scrolling to prevent content from moving.
   */
  const openModal = () => {
    modalOverlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  /**
   * Closes the modal window by removing the 'is-open' class.
   * Re-enables body scrolling.
   */
  const closeModal = () => {
    modalOverlay.classList.remove('is-open');
    document.body.style.overflow = 'auto';
  };

  /**
   * Handles closing the modal when clicking outside the modal content.
   * @param {Event} event - The click event.
   */
  const handleOverlayClick = (event) => {
    if (event.target === modalOverlay) {
      closeModal();
    }
  };

  /**
   * Handles closing the modal when the 'Escape' key is pressed.
   * @param {KeyboardEvent} event - The keydown event.
   */
  const handleKeydown = (event) => {
    if (event.key === 'Escape' || event.key === 'Esc') {
      closeModal();
    }
  };

  // --- Event Listeners ---
  openModalBtn.addEventListener('click', openModal);
  closeModalBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', handleOverlayClick);
  document.addEventListener('keydown', handleKeydown);
});

















document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector(".new_container--btn");
  const modal = document.querySelector(".new_modal");
  const closeBtn = document.querySelector(".new_modal__close");

  btn.addEventListener("click", () => {
    modal.classList.add("show");
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    document.body.style.overflow = "";
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.classList.remove("show");
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("show")) {
      modal.classList.remove("show");
      document.body.style.overflow = "";
    }
  });
});










