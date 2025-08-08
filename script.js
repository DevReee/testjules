document.addEventListener('DOMContentLoaded', function() {

    // --- Lepka nawigacja ---
    const nav = document.querySelector('nav');
    const header = document.querySelector('.hero');
    const navHeight = nav.getBoundingClientRect().height;

    function makeNavSticky(entries) {
        const [entry] = entries;
        if (!entry.isIntersecting) {
            nav.classList.add('sticky');
        } else {
            nav.classList.remove('sticky');
        }
    }

    const headerObserver = new IntersectionObserver(makeNavSticky, {
        root: null,
        threshold: 0,
        rootMargin: `-${navHeight}px`,
    });

    if(header) {
        headerObserver.observe(header);
    }

    // --- Płynne przewijanie (już obsłużone przez CSS 'scroll-behavior: smooth;') ---
    // Poniższy kod jest opcjonalny, jeśli chcemy zapewnić kompatybilność ze starszymi przeglądarkami
    // lub dodać bardziej zaawansowane efekty przewijania.

    // document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    //     anchor.addEventListener('click', function (e) {
    //         e.preventDefault();
    //         document.querySelector(this.getAttribute('href')).scrollIntoView({
    //             behavior: 'smooth'
    //         });
    //     });
    // });

    console.log("Skrypt interaktywności załadowany. Lepka nawigacja aktywna.");

});
