// Shared helpers used by every page: mobile navigation and clipboard copy.

// Copy text to the clipboard. navigator.clipboard only works on https or
// localhost, so fall back to a hidden textarea when the page is opened from
// disk (file://) or the async API is refused.
function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
        return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
    }
    return legacyCopy(text);
}

function legacyCopy(text) {
    return new Promise((resolve, reject) => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
    });
}

// Escape text before putting it into innerHTML.
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Mobile menu: builds a dropdown from the desktop nav links so the two
// never drift apart.
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('mobileMenuBtn');
    const nav = btn && btn.closest('nav');
    const desktopLinks = nav && nav.querySelector('.md\\:flex');
    if (!btn || !desktopLinks) return;

    const menu = document.createElement('div');
    menu.id = 'mobileMenu';
    menu.className = 'md:hidden hidden border-t border-gray-800 px-6 pb-4';
    desktopLinks.querySelectorAll('a').forEach(a => {
        const link = a.cloneNode(true);
        link.className = a.className + ' block py-3 border-b border-gray-800';
        menu.appendChild(link);
    });
    nav.appendChild(menu);

    btn.setAttribute('aria-label', 'Open menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'mobileMenu');
    btn.addEventListener('click', () => {
        const open = menu.classList.toggle('hidden') === false;
        btn.setAttribute('aria-expanded', String(open));
    });
});
