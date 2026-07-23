// Efek cahaya mengikuti mouse pada kartu
document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Animasi muncul (fade in & slide up) saat di-scroll
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-12');
        }
    });
}, observerOptions);

// Menerapkan observer ke bagian-bagian penting
document.querySelectorAll('section > div, .glass-card, header > div').forEach(el => {
    el.classList.add('transition-all', 'duration-[800ms]', 'opacity-0', 'translate-y-12');
    observer.observe(el);
});