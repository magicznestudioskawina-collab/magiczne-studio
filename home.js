// Ta księga zawiera tylko zaklęcie na ceremonię powitalną
document.addEventListener('DOMContentLoaded', () => {
    const ekranLadowania = document.getElementById('ekran-ladowania');

    if (ekranLadowania) {
        const procentyTekst = document.getElementById('procenty-tekst');
        const pasekPostepu = document.getElementById('pasek-postepu');
        const gwiazdka = document.getElementById('gwiazdka');
        let licznik = 0;
        const interwal = setInterval(() => {
            licznik++;
            if (procentyTekst) procentyTekst.textContent = licznik + '%';
            if (pasekPostepu) pasekPostepu.style.width = licznik + '%';
            if (gwiazdka) gwiazdka.style.left = licznik + '%';
            if (licznik >= 100) {
                clearInterval(interwal);
                setTimeout(() => { ekranLadowania.classList.add('ukryty'); }, 500);
            }
        }, 40);
    }
});