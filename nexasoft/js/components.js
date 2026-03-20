/**
 * NexaSoft – Shared Header & Footer Component
 * Injects navbar and footer into every page automatically.
 * Active nav link is set based on current page filename.
 */

(function () {
  // ── Detect if we're inside a subfolder (e.g. /blog/) ──────────────────────
  const path      = window.location.pathname;
  const inSubfolder = path.includes('/blog/');
  const root      = inSubfolder ? '../' : '';   // prefix for all hrefs & assets

  // ── Current page filename for active link detection ───────────────────────
  const currentFile = path.split('/').pop() || 'index.html';

  // ── NAV LINKS config ──────────────────────────────────────────────────────
  const navLinks = [
    { href: 'index.html',     label: 'Home' },
    { href: 'about.html',     label: 'About' },
    { href: 'services.html',  label: 'Services' },
    { href: 'portfolio.html', label: 'Portfolio' },
    { href: 'pricing.html',   label: 'Pricing' },
    { href: 'blog.html',      label: 'Blog' },
  ];

  const navItems = navLinks.map(link => {
    const isActive = currentFile === link.href ||
                     (currentFile === '' && link.href === 'index.html');
    return `<li><a href="${root}${link.href}"${isActive ? ' class="active"' : ''}>${link.label}</a></li>`;
  }).join('');

  // ── HEADER HTML ───────────────────────────────────────────────────────────
  const headerHTML = `
<nav class="navbar" id="mainNavbar">
  <div class="container nav-inner">
    <a href="${root}index.html" class="logo">
      <img src="${root}images/header-2-logo.jpeg" alt="NexaSoft Logo" style="height:56px; width:auto;" />
    </a>
    <ul class="nav-links" id="navLinks">
      ${navItems}
      <li><a href="${root}contact.html" class="btn btn-primary nav-cta">Get Started</a></li>
    </ul>
    <div class="hamburger" id="hamburger" aria-label="Toggle menu" role="button" tabindex="0">
      <span></span><span></span><span></span>
    </div>
  </div>
</nav>`;

  // ── FOOTER HTML ───────────────────────────────────────────────────────────
  const footerHTML = `
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="${root}index.html" class="logo">
          <img src="${root}images/header-2-logo.jpeg" alt="NexaSoft Logo" style="height:50px; width:auto;" />
        </a>
        <p>Empowering businesses with next-generation technology solutions. Based in Mumbai, serving clients worldwide.</p>
        <div class="footer-socials">
          <a href="#" class="social-link" aria-label="Twitter">𝕏</a>
          <a href="#" class="social-link" aria-label="LinkedIn">in</a>
          <a href="#" class="social-link" aria-label="GitHub">⌥</a>
          <a href="#" class="social-link" aria-label="Instagram">◎</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="${root}services.html">Web Development</a></li>
          <li><a href="${root}services.html">Mobile Apps</a></li>
          <li><a href="${root}services.html">AI &amp; Automation</a></li>
          <li><a href="${root}services.html">Cloud Solutions</a></li>
          <li><a href="${root}services.html">Cybersecurity</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="${root}about.html">About Us</a></li>
          <li><a href="${root}portfolio.html">Portfolio</a></li>
          <li><a href="${root}blog.html">Blog</a></li>
          <li><a href="${root}pricing.html">Pricing</a></li>
          <li><a href="${root}contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="mailto:infonexasoft173@gmail.com">infonexasoft173@gmail.com</a></li>
          <li><a href="tel:+917398249907">+91 73982 49907</a></li>
          <li>Andheri East, Mumbai – 400069</li>
          <li>Maharashtra, India</li>
          <li>Mon–Sat, 10am–7pm IST</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 NexaSoft Solutions. All rights reserved.</span>
      <span>Privacy Policy · Terms of Service · Sitemap</span>
    </div>
  </div>
</footer>`;

  // ── INJECT ────────────────────────────────────────────────────────────────
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');

  if (headerSlot) headerSlot.outerHTML = headerHTML;
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  // ── NAVBAR SCROLL ─────────────────────────────────────────────────────────
  const navbar = document.getElementById('mainNavbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ── HAMBURGER MENU ────────────────────────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('navLinks');
  hamburger?.addEventListener('click', () => {
    navLinksEl?.classList.toggle('open');
    hamburger.classList.toggle('open');
  });
  hamburger?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') hamburger.click();
  });
  navLinksEl?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      hamburger?.classList.remove('open');
    });
  });

})();
