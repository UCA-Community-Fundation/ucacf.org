// Load the header
fetch('header.html')
    .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.text();
    })
    .then(data => {
        document.getElementById('header-placeholder').innerHTML = data;
        initMobileMenu();
        initHeaderScroll();
    })
    .catch(error => console.error('Error loading header:', error));

// Load the footer
fetch('footer.html')
    .then(response => {
        if (!response.ok) throw new Error('Network response was not ok');
        return response.text();
    })
    .then(data => {
        document.getElementById('footer-placeholder').innerHTML = data;
    })
    .catch(error => console.error('Error loading footer:', error));

function initMobileMenu() {
    const header = document.querySelector('.site-header');
    const nav = document.querySelector('.header-center');

    if (!header || !nav) return;

    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<span class="bar"></span><span class="bar"></span><span class="bar"></span>';

    header.appendChild(hamburger);

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Add dropdown toggles for mobile
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = document.createElement('span');
        toggle.className = 'dropdown-toggle';
        toggle.textContent = '▶';
        dropdown.appendChild(toggle);

        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropdown.classList.toggle('active');
        });
    });
}

function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const handleScroll = () => {
        if (window.scrollY > window.innerHeight * 0.3) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position
}

// Donate popup: every element with [data-donate] (including the header button,
// which is loaded later) opens a Zelle payment notice instead of the Square page.
const ZELLE_ACCOUNT = 'finance@UCACF.org';

// A page can set <body data-donate-memo="nssvp"> to show NSSVP-only memo instructions.
function getDonateMemoNote() {
    if (document.body.dataset.donateMemo === 'nssvp') {
        return 'Please write "for NSSVP Fund" in the memo so we know the purpose of your donation. ' +
            'Thank you for your support!';
    }
    return 'Please write "for UCACF" in the memo so we know the purpose of your donation. ' +
        'For donations to the Neighborhood Safety &amp; Street Violence Prevention Special Fund, ' +
        'please write "for NSSVP Fund". Thank you for your support!';
}

function openDonateModal() {
    let modal = document.getElementById('donate-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'donate-modal';
        modal.className = 'donate-modal';
        modal.innerHTML = `
            <div class="donate-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="donate-modal-title">
                <button type="button" class="donate-modal-close" aria-label="Close">&times;</button>
                <h2 id="donate-modal-title">Donate via Zelle</h2>
                <p>Our online card payment is temporarily unavailable.<br>Please donate through Zelle to:</p>
                <div class="donate-modal-account">
                    <span>${ZELLE_ACCOUNT}</span>
                    <button type="button" class="donate-modal-copy">Copy</button>
                </div>
                <p class="donate-modal-note">${getDonateMemoNote()}</p>
            </div>`;
        document.body.appendChild(modal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('.donate-modal-close')) closeDonateModal();
        });
        modal.querySelector('.donate-modal-copy').addEventListener('click', (e) => {
            const btn = e.currentTarget;
            navigator.clipboard.writeText(ZELLE_ACCOUNT).then(() => {
                btn.textContent = 'Copied!';
                setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
            }).catch(() => {});
        });
    }
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.donate-modal-close').focus();
}

function closeDonateModal() {
    const modal = document.getElementById('donate-modal');
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
}

document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-donate]');
    if (!trigger) return;
    e.preventDefault();
    openDonateModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDonateModal();
});
