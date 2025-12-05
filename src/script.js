// === 1. Animasi Counter Angka (25.K) ===
function animateCounter(targetId, finalValue, duration = 2000) {
  const obj = document.getElementById(targetId);
  if (!obj) return; // Pastikan elemen ada

  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const currentValue = Math.floor(progress * finalValue);
    obj.textContent = currentValue;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      obj.textContent = finalValue;
    }
  };
  window.requestAnimationFrame(step);
}

// === 2. Navbar Sembunyi/Muncul saat Scroll ===
let lastScrollTop = 0;
const header = document.getElementById("main-header");

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 50) {
      // Scroll ke bawah (Sembunyikan Navbar)
      header.classList.add("-translate-y-full");
    } else {
      // Scroll ke atas (Munculkan Navbar)
      header.classList.remove("-translate-y-full");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  },
  false
);

// === 3. Toggle Menu Mobile ===
const toggleButton = document.getElementById("mobile-menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

toggleButton.addEventListener("click", () => {
  // Toggle class 'hidden' pada menu mobile
  mobileMenu.classList.toggle("hidden");
});

// Jalankan semua animasi saat dokumen dimuat
document.addEventListener("DOMContentLoaded", () => {
  animateCounter("counter", 25, 2000); // Target: 25.K
});

// ... (Kode animateCounter, Scroll Event, dan Toggle Mobile yang sudah ada) ...

// === 4. Fungsionalitas Modal Portofolio ===

const portfolioCards = document.querySelectorAll(".portfolio-card");
const modal = document.getElementById("portfolio-modal");
const modalContent = document.getElementById("modal-content");
const modalCloseButton = document.getElementById("modal-close-button");

// Fungsi untuk menampilkan Modal
function openModal(data) {
  document.getElementById("modal-nama").textContent = data.nama;
  document.getElementById("modal-niche").textContent = data.niche;
  document.getElementById("modal-followers").textContent = data.followers;
  document.getElementById("modal-er").textContent = data.er;
  document.getElementById("modal-status").textContent = data.status;
  document.getElementById("modal-deskripsi").textContent = data.deskripsi;

  // Atur warna status
  const statusElement = document.getElementById("modal-status");
  if (data.status === "Sedang Dijual") {
    statusElement.classList.remove("text-green-600");
    statusElement.classList.add("text-yellow-600");
  } else {
    statusElement.classList.remove("text-yellow-600");
    statusElement.classList.add("text-green-600");
  }

  // Tampilkan modal dengan animasi
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.style.opacity = "1";
    modalContent.classList.remove("scale-95", "opacity-0");
  }, 10);
}

// Fungsi untuk menyembunyikan Modal
function closeModal() {
  modalContent.classList.add("scale-95", "opacity-0");
  modal.style.opacity = "0";
  setTimeout(() => {
    modal.classList.add("hidden");
  }, 300); // Tunggu sampai animasi selesai
}

// Listener untuk setiap kartu
portfolioCards.forEach((card) => {
  card.addEventListener("click", () => {
    const data = {
      nama: card.getAttribute("data-nama"),
      niche: card.getAttribute("data-niche"),
      followers: card.getAttribute("data-followers"),
      er: card.getAttribute("data-er"),
      status: card.getAttribute("data-status"),
      deskripsi: card.getAttribute("data-deskripsi"),
    };
    openModal(data);
  });
});

// Listener untuk tombol tutup
modalCloseButton.addEventListener("click", closeModal);

// Listener untuk menutup modal jika mengklik di luar modal
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

// Tambahkan listener key 'Escape'
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) {
    closeModal();
  }
});

// === 6. Scroll Animation untuk Kartu Produk ===
const productCards = document.querySelectorAll(".product-card");

// Konfigurasi Intersection Observer
const observerOptions = {
  root: null, // Menggunakan viewport sebagai root
  rootMargin: "0px",
  threshold: 0.2, // Trigger saat 20% kartu terlihat
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Kartu masuk ke viewport
      entry.target.classList.add("in-view");
      // observer.unobserve(entry.target); // Opsional: Berhenti mengamati setelah muncul pertama kali
    } else {
      // Kartu keluar dari viewport (Opsional: untuk animasi berulang)
      entry.target.classList.remove("in-view");
    }
  });
}, observerOptions);

// Amati setiap kartu produk
productCards.forEach((card) => {
  observer.observe(card);
});

// === 7. Autoplay Testimonial Carousel (FIX CENTERING MOBILE) ===
const track = document.getElementById("carousel-track");
const slides = document.querySelectorAll(".testimonial-slide");
const dotsContainer = document.getElementById("carousel-dots");
const dots = document.querySelectorAll(".dot");

// Konfigurasi Dasar
const intervalTime = 5000; // Geser setiap 5 detik
let currentSlide = 0; // Index slide yang aktif

function getSlidesPerView() {
  return window.innerWidth >= 1024 ? 3 : 1;
}

const totalSlides = slides.length;

// Atur lebar setiap slide dan track
function setCarouselDimensions() {
  // Lebar penuh dari container luar
  const carouselContainerWidth = track.parentElement.clientWidth;
  const slidesPerView = getSlidesPerView();

  // Lebar slide: 100% untuk mobile, 1/3 untuk desktop
  const slideWidth = carouselContainerWidth / slidesPerView;

  // Set lebar semua slide
  slides.forEach((slide) => {
    slide.style.width = `${slideWidth}px`;
  });

  // Set lebar track
  track.style.width = `${slideWidth * totalSlides}px`;
}

// Fungsi untuk menggeser ke slide tertentu
function goToSlide(index) {
  const carouselContainerWidth = track.parentElement.clientWidth;
  const slidesPerView = getSlidesPerView();
  const slideWidth = carouselContainerWidth / slidesPerView;

  // --- Logika Centering untuk Mobile ---
  let shift;
  if (slidesPerView === 1) {
    // Mobile (1 slide terlihat): Geser agar slide 'index' berada di tengah.
    // Geser track sejauh 'index' * slideWidth.
    shift = slideWidth * index;
  } else {
    // Desktop (3 slide terlihat): Geser 1/3 lebar container.
    shift = slideWidth * index;
  }

  track.style.transform = `translateX(-${shift}px)`;

  // Index yang digunakan untuk DOTS
  const dotIndex = index % totalSlides;
  updateDots(dotIndex);
  currentSlide = index;
}

// Fungsi untuk memperbarui tampilan dot/indikator
function updateDots(index) {
  dots.forEach((dot, i) => {
    dot.classList.remove("bg-purple-500");
    dot.classList.add("bg-gray-300", "hover:bg-gray-400");
    if (i === index) {
      dot.classList.add("bg-purple-500");
      dot.classList.remove("bg-gray-300", "hover:bg-gray-400");
    }
  });
}

// Fungsi untuk Autoplay dan Looping
function startAutoplay() {
  return setInterval(() => {
    const slidesPerView = getSlidesPerView();
    // Cek apakah sudah mencapai slide terakhir yang terlihat
    if (currentSlide >= totalSlides - slidesPerView) {
      // Langsung kembali ke slide 0
      track.style.transitionDuration = "0ms";
      goToSlide(0);

      // Set ulang durasi transisi setelah kembali ke slide 0
      setTimeout(() => {
        track.style.transitionDuration = "1000ms";
        // Geser ke slide 1 (slide pertama setelah reset)
        goToSlide(currentSlide + 1);
      }, 50);
    } else {
      // Geser ke slide berikutnya
      goToSlide(currentSlide + 1);
    }
  }, intervalTime);
}

// Listener untuk Dots
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    clearInterval(autoplayInterval);
    goToSlide(index);
    // Mulai autoplay lagi setelah interaksi
    autoplayInterval = startAutoplay();
  });
});

// Inisialisasi
setCarouselDimensions();
let autoplayInterval = startAutoplay();

// Pastikan lebar slide disesuaikan saat ukuran jendela berubah
window.addEventListener("resize", () => {
  setCarouselDimensions();
  // Reset posisi ke 0 saat resize agar tidak pecah, lalu mulai lagi
  goToSlide(0);
  currentSlide = 0;
});

// === 8. Artikel Accordion Toggle ===
document.addEventListener("DOMContentLoaded", () => {
  const triggers = document.querySelectorAll(".article-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      // Ambil ID konten yang terkait (misalnya: article-trigger-1 -> article-content-1)
      const contentId = trigger.id.replace("trigger", "content");
      const content = document.getElementById(contentId);
      const icon = trigger.querySelector(".article-icon");

      if (content.style.height === "0px" || content.style.height === "") {
        // Buka konten

        // 1. Tutup konten lain (Opsional, tapi membuat tampilan lebih rapi)
        document.querySelectorAll(".article-content").forEach((c) => {
          if (c !== content) {
            c.style.height = "0px";
            c.parentElement
              .querySelector(".article-icon")
              .classList.remove("rotate-180");
          }
        });

        // 2. Buka konten yang diklik
        content.style.height = content.scrollHeight + "px";
        icon.classList.add("rotate-180");
        trigger.classList.add("active-article"); // Tambahkan kelas aktif jika perlu styling tambahan
      } else {
        // Tutup konten
        content.style.height = "0px";
        icon.classList.remove("rotate-180");
        trigger.classList.remove("active-article");
      }
    });
  });
});

// Tambahkan style untuk transisi ikon
const style = document.createElement("style");
style.textContent = `
          .article-icon {
              transition: transform 0.5s ease;
          }
          .rotate-180 {
              transform: rotate(180deg);
          }
      `;
document.head.appendChild(style);

// === 9. FAQ Accordion Toggle ===
document.addEventListener("DOMContentLoaded", () => {
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      // Ambil ID konten yang terkait (misalnya: faq-trigger-1 -> faq-content-1)
      const contentId = trigger.id.replace("trigger", "content");
      const content = document.getElementById(contentId);
      const icon = trigger.querySelector(".faq-icon");

      if (content.style.height === "0px" || content.style.height === "") {
        // 1. Tutup konten lain
        document.querySelectorAll(".faq-content").forEach((c) => {
          if (c !== content) {
            c.style.height = "0px";
            c.parentElement
              .querySelector(".faq-icon")
              .classList.remove("rotate-180");
          }
        });

        // 2. Buka konten yang diklik
        content.style.height = content.scrollHeight + "px";
        icon.classList.add("rotate-180");
      } else {
        // Tutup konten
        content.style.height = "0px";
        icon.classList.remove("rotate-180");
      }
    });
  });
});

// Tambahkan style untuk transisi ikon FAQ
// (Diasumsikan style untuk .rotate-180 sudah ada dari section Artikel,
// tapi kita tambahkan transisi khusus untuk FAQ)
const faqStyle = document.createElement("style");
faqStyle.textContent += `
          .faq-icon {
              transition: transform 0.5s ease;
          }
      `;
document.head.appendChild(faqStyle);

// === 10. Logic Bottom Sheet Modal yang Dioptimalkan ===

// === Logic Modal Box Klasik ===

document.addEventListener("DOMContentLoaded", () => {
  // ID telah diganti: 'bottom-sheet-modal' menjadi 'contact-modal'
  const openBtn = document.getElementById("open-contact-modal");
  const closeBtn = document.getElementById("close-contact-modal");
  const modal = document.getElementById("contact-modal"); // ID BARU
  const modalContent = document.getElementById("modal-content");
  const yearSpan = document.getElementById("current-year-footer");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  if (!openBtn || !modal || !modalContent) {
    console.error(
      "Kesalahan: Elemen tombol pemicu atau modal tidak ditemukan. Periksa ID HTML."
    );
    return;
  }

  // Fungsi untuk menutup modal
  const closeContactModal = () => {
    // Transisi: Fade out dan Scale down
    modal.classList.remove("opacity-100");
    modalContent.classList.remove("scale-100");
    modalContent.classList.add("scale-95");

    // Sembunyikan setelah transisi selesai
    setTimeout(() => {
      modal.classList.add("hidden");
    }, 300); // Sesuai dengan duration-300
  };

  // --- Listener: Membuka Modal ---
  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");

    // Timeout(0) untuk menjamin transisi dimulai
    setTimeout(() => {
      // Transisi: Fade in dan Scale up
      modal.classList.add("opacity-100");
      modalContent.classList.remove("scale-95");
      modalContent.classList.add("scale-100");
    }, 0);
  });

  // --- Listener Penutup ---

  // 1. Tombol 'X'
  if (closeBtn) {
    closeBtn.addEventListener("click", closeContactModal);
  }

  // 2. Klik di luar konten modal
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeContactModal();
    }
  });

  // 3. Tombol ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeContactModal();
    }
  });
});

// Set tahun saat ini untuk copyright
document.getElementById("current-year").textContent = new Date().getFullYear();
