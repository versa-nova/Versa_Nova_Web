/* Rotate the four approved home hero headlines in the active site language. */
document.addEventListener('DOMContentLoaded', function () {
    const headline = document.querySelector('.vn-rotating-headline');
    if (!headline) return;

    const slides = {
        en: [
            { before: 'We build ', highlight: 'digital products', after: ' & interactive experiences.' },
            { before: 'Bringing ', highlight: 'Stories, People And Technology', after: ' Together.' },
            { before: 'Interactive ', highlight: 'Worlds Designed', after: ' To Inspire And Entertain.' },
            { before: 'Turning Ambitious Ideas Into ', highlight: 'Meaningful Digital', after: ' Products.' }
        ],
        de: [
            { before: 'Wir entwickeln ', highlight: 'digitale Produkte', after: ' & interaktive Erlebnisse.' },
            { before: 'Wir bringen ', highlight: 'Geschichten, Menschen und Technologie', after: ' zusammen.' },
            { before: 'Interaktive ', highlight: 'Welten, die begeistern', after: ' und inspirieren.' },
            { before: 'Wir verwandeln große Ideen in ', highlight: 'bedeutungsvolle digitale', after: ' Produkte.' }
        ]
    };

    const before = headline.querySelector('.vn-headline-before');
    const highlight = headline.querySelector('.vn-headline-highlight');
    const after = headline.querySelector('.vn-headline-after');
    if (!before || !highlight || !after) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let language = document.documentElement.lang === 'de' ? 'de' : 'en';
    let index = 0;
    let timer;

    function render() {
        const slide = slides[language][index];
        before.textContent = slide.before;
        highlight.textContent = slide.highlight;
        after.textContent = slide.after;
    }

    function startRotation() {
        window.clearInterval(timer);
        if (reducedMotion) return;
        timer = window.setInterval(function () {
            headline.classList.add('is-changing');
            window.setTimeout(function () {
                index = (index + 1) % slides[language].length;
                render();
                headline.classList.remove('is-changing');
            }, 460);
        }, 4200);
    }

    document.addEventListener('versanova:languagechange', function (event) {
        language = event.detail && event.detail.language === 'de' ? 'de' : 'en';
        index = 0;
        headline.classList.remove('is-changing');
        render();
        startRotation();
    });

    render();
    startRotation();
});
