
// =================================
// 1. ANIMASI SAAT SCROLL
// =================================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});


// =================================
// 2. TAHUN OTOMATIS
// =================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// =================================
// 3. TOMBOL KEMBALI KE ATAS
// =================================

const topButton = document.getElementById("topButton");

if (topButton) {
    topButton.addEventListener("click", function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
