// send the form to WhatsApp
document.getElementById('form').addEventListener('submit', function (e) {
    e.preventDefault();
    const get = id => document.getElementById(id).value.trim();
    const text = `Hi Zain, I'm ${get('name')}.\nBusiness: ${get('business')}\n${get('message')}`;
    window.location.href = 'https://wa.me/966565061740?text=' + encodeURIComponent(text);
});

// fade things in while scrolling
const watcher = new IntersectionObserver(entries => {
    entries.filter(e => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        el.style.transitionDelay = i * 90 + 'ms';
        el.classList.add('show');
        el.classList.remove('hide');
        watcher.unobserve(el);
    });
});
document.querySelectorAll('h2, section p, .work a, details, form, .foot > div').forEach(el => {
    if (el.closest('.hero') || el.closest('details p, .work a p')) return;
    el.classList.add('hide');
    watcher.observe(el);
});