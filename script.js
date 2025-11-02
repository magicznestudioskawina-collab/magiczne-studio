// Ta główna księga zawiera zaklęcia, które działają na WSZYSTKICH podstronach
document.addEventListener('DOMContentLoaded', () => {

    // LOGIKA EKRANU ŁADOWANIA ZOSTAŁA PRZENIESIONA DO PLIKU home.js

    // --- LOGIKA HAMBURGER MENU ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("aktywny");
            navMenu.classList.toggle("aktywne");
        });
    }

    // --- LOGIKA ANIMACJI PRZY PRZEWIJANIU ---
    const elementyDoAnimacji = document.querySelectorAll('.animowany-element');
    if (elementyDoAnimacji.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('widoczny');
                    const pasekWypelnienia = entry.target.querySelector('.pasek-postepu-wypelnienie');
                    if (pasekWypelnienia) {
                        pasekWypelnienia.style.width = pasekWypelnienia.getAttribute('data-width');
                    }
                }
            });
        }, { threshold: 0.2 });
        elementyDoAnimacji.forEach(el => {
            const pasekWypelnienia = el.querySelector('.pasek-postepu-wypelnienie');
            if (pasekWypelnienia) {
                pasekWypelnienia.setAttribute('data-width', pasekWypelnienia.style.width);
                pasekWypelnienia.style.width = '0%';
            }
            observer.observe(el);
        });
    }

    // --- LOGIKA FORMULARZA KONTAKTOWEGO ---
    const formularz = document.getElementById('formularz-kontaktowy');
    const wiadomoscPoWyslaniu = document.getElementById('wiadomosc-po-wyslaniu');

    if (formularz && wiadomoscPoWyslaniu) {
        formularz.addEventListener('submit', function(event) {
            event.preventDefault(); 
            const formData = new FormData(formularz);
            const action = formularz.getAttribute('action');
            
            fetch(action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            }).then(response => {
                if (response.ok) {
                    formularz.style.display = 'none';
                    wiadomoscPoWyslaniu.style.display = 'block';
                } else {
                    alert("Coś poszło nie tak! Twoje zaklęcie nie dotarło. Spróbuj ponownie później.");
                }
            }).catch(error => {
                alert("Wystąpił błąd sieci. Upewnij się, że masz połączenie z internetem i spróbuj ponownie.");
            });
        });
    }

    // --- LOGIKA INTERAKTYWNEGO LOGO ---
    const logoLink = document.querySelector('.logo');
    if (logoLink) {
        const video = logoLink.querySelector('.logo-animowane');
        if (video) {
            logoLink.addEventListener('mouseenter', () => { video.play(); });
            logoLink.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
        }
    }

    // --- LOGIKA INTERAKTYWNYCH WIDEO NA STRONIE USŁUG ---
    const wideoKontenery = document.querySelectorAll('.usluga-wideo-kontener');
    if (wideoKontenery.length > 0) {
        wideoKontenery.forEach(kontener => {
            const wideo = kontener.querySelector('video');
            if (wideo) {
                kontener.addEventListener('mouseenter', () => {
                    wideo.muted = false;
                    wideo.play();
                });
                kontener.addEventListener('mouseleave', () => {
                    wideo.pause();
                    wideo.muted = true;
                    wideo.currentTime = 0;
                });
            }
        });
    }
});