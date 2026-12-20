document.addEventListener('DOMContentLoaded', () => {
    // Guidelines / Rubric tabs
    const tabs = Array.from(document.querySelectorAll('.nssvp-tab'));

    function selectTab(tab) {
        tabs.forEach(t => {
            const active = t === tab;
            t.classList.toggle('is-active', active);
            t.setAttribute('aria-selected', String(active));
            t.tabIndex = active ? 0 : -1;
            document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
        });
    }

    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => selectTab(tab));

        // Left / right arrow keys move between tabs
        tab.addEventListener('keydown', (e) => {
            if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
            e.preventDefault();
            const step = e.key === 'ArrowRight' ? 1 : -1;
            const next = tabs[(i + step + tabs.length) % tabs.length];
            selectTab(next);
            next.focus();
        });
    });
});
