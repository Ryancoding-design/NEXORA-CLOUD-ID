document.addEventListener("DOMContentLoaded", function () {
    

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        
        const icon = menuToggle.querySelector("i");
        if (navLinks.classList.contains("active")) {
            icon.className = "fa-solid fa-xmark";
        } else {
            icon.className = "fa-solid fa-bars";
        }
    });

    document.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.querySelector("i").className = "fa-solid fa-bars";
        });
    });


    function revealElements() {
        const reveals = document.querySelectorAll(".reveal");
        const windowHeight = window.innerHeight;
        const elementVisible = 100;
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealElements);
    revealElements();
    const orderForm = document.getElementById("orderForm");
    
    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const country = document.getElementById("country").value;
        const app = document.getElementById("app").value;
        
        const adminWA = "6281234567890"; 
        const textTemplate = `Halo Admin Nexora Cloud ID,%0A%0ASaya ingin melakukan pemesanan produk:%0A%0A📦 *Detail Order:*%0A- Negara: *${country}*%0A- Aplikasi OTP: *${app}*%0A%0AMohon infokan detail pembayaran dan langkah selanjutnya ya, terima kasih!`;

        const finalUrl = `https://wa.me/${adminWA}?text=${textTemplate}`;
        window.open(finalUrl, "_blank");
    });

});
