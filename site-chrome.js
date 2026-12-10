/*!
 * Awesome Roofing: shared site chrome (header + footer) and page helpers
 * ---------------------------------------------------------------------------
 * ONE shared file for every inner page. Host it with site.css in the same folder;
 * each page's Custom Code then loads both (Home has its own header and skips it):
 *     <link rel="stylesheet" href="https://YOUR-CDN/site.css" data-ar-site-css>
 *     <script src="https://YOUR-CDN/site-chrome.js" defer></script>
 *
 * What it does
 *   1. Loads fonts, its own header/footer CSS and site.css (page styles) from the
 *      same folder as this file.
 *   2. Puts the header in #ar-site-header and the footer in #ar-site-footer if the
 *      page has them, otherwise first and last in <body>.
 *   3. Runs the page helpers: FAQ accordions, reveal on scroll, video play
 *      buttons, review carousel and the $0 inspection forms.
 *
 * Settings: define window.AR_CHROME_CONFIG before this script to override any
 * value in DEFAULTS (phone, links, lead form endpoint, etc.).
 * All class names start with "ar-" so nothing clashes with GHL builder styles.
 */
(function () {
  'use strict';
  if (window.__arChromeLoaded) return;
  window.__arChromeLoaded = true;

  var DEFAULTS = {
    phone: '(432) 352-5733',
    tel: '+14323525733',
    email: 'Austin@serveawesome.com',
    address: '1331 Dodgeton Dr, Frisco, TX 75033',
    hours: ['Mon to Sat: 7:00 AM to 7:00 PM', 'Sunday: Closed'],
    logo: 'https://files.leadconnectorhq.com/file/6b16633ed8764cb089c582c8/logo-awesome-roofing.webp',
    shuttersUrl: '/#christmas-shutters',
    showShutters: true,
    cssUrl: null,
    trailingSlash: false,
    formEmbedUrl: 'https://staai.scalethroughautomation.io/widget/form/4J4ay834pDJDJ5djmUq2',
    formEndpoint: '',
    thankYouUrl: '',
    socials: {
      facebook: 'https://www.facebook.com/profile.php?id=61573180277352',
      instagram: 'https://www.instagram.com/awesomeroofingtx/',
      nextdoor: 'https://nextdoor.com/pages/awesome-roofing-frisco-tx/'
    }
  };

  var C = Object.assign({}, DEFAULTS, window.AR_CHROME_CONFIG || {});

  var SERVICES = [
    ['Roofing', '/services/roofing/'],
    ['Roof Replacements', '/services/roof-replacements/'],
    ['Roof Repair', '/services/roof-repair/'],
    ['Hail Damage Roof Repair', '/services/hail-damage-roof-repair/'],
    ['Storm Damage Roofing', '/services/storm-damage-roofing/'],
    ['Emergency Roof Repair', '/services/emergency-roof-repair/'],
    ['Roof Inspection', '/services/roof-inspection/'],
    ['Metal Roofing', '/services/metal-roofing/'],
    ['Flat Roof Repair', '/services/flat-roof-repair/'],
    ['Gutters', '/services/gutters/'],
    ['In-Home Shutters', '/services/in-home-shutters/'],
    ['Generators', '/services/generators/'],
    ['Paint', '/services/paint/'],
    ['Siding', '/services/siding/'],
    ['Windows', '/services/windows/'],
    ['Window Screens', '/services/window-screens/'],
    ['Fences', '/services/fences/'],
    ['Fence Staining', '/services/fence-stain/']
  ];

  // NORTH TEXAS SERVICE AREAS ONLY
  // Removed: Andrews, Houston Metro, Lubbock, Midland, Monahans, Odessa.
  var LOCATIONS = [
    ['Allen', 'allen-tx'],
    ['Arlington', 'arlington-tx'],
    ['Benbrook', 'benbrook-tx'],
    ['Burleson', 'burleson-tx'],
    ['Carrollton', 'carrollton-tx'],
    ['Cedar Hill', 'cedar-hill-tx'],
    ['Colleyville', 'colleyville-tx'],
    ['Coppell', 'coppell-tx'],
    ['Dallas', 'dallas-tx'],
    ['DeSoto', 'desoto-tx'],
    ['Duncanville', 'duncanville-tx'],
    ["Farmer's Branch", 'farmers-branch-tx'],
    ['Flower Mound', 'flower-mound-tx'],
    ['Fort Worth', 'fort-worth-tx'],
    ['Frisco', 'frisco-tx'],
    ['Garland', 'garland-tx'],
    ['Grand Prairie', 'grand-prairie-tx'],
    ['Grapevine', 'grapevine-tx'],
    ['Haltom City', 'haltom-city-tx'],
    ['Hurst', 'hurst-tx'],
    ['Irving', 'irving-tx'],
    ['Keller', 'keller-tx'],
    ['Lancaster', 'lancaster-tx'],
    ['Lewisville', 'lewisville-tx'],
    ['Mansfield', 'mansfield-tx'],
    ['Mesquite', 'mesquite-tx'],
    ['North Richland Hills', 'north-richland-hills-tx'],
    ['Plano', 'plano-tx'],
    ['Richardson', 'richardson-tx'],
    ['Rockwall', 'rockwall-tx'],
    ['The Colony', 'the-colony-tx'],
    ['University Park', 'university-park-tx'],
    ['Watauga', 'watauga-tx']
  ];

  var L = Object.assign({
    home: '/',
    services: '/services/',
    giveBack: '/10-back-program/',
    insurance: '/expert-insurance-guidance/',
    blog: '/blogs/',
    locations: '/locations/',
    contact: '/contact-us/',
    inspection: '/contact-us/',
    privacy: '#',
    terms: '#'
  }, C.links || {});

  window.AR_SITE = {
    services: SERVICES,
    locations: LOCATIONS,
    links: L,
    config: C
  };

  /* ---------- where this file lives (for site.css) ---------- */
  var me = document.currentScript || (function () {
    var s = document.getElementsByTagName('script');
    for (var i = s.length - 1; i >= 0; i--) {
      if (/site-chrome(\.min)?\.js/.test(s[i].src)) return s[i];
    }
    return null;
  })();

  var BASE = me && me.src
    ? me.src.replace(/[^\/?#]*([?#].*)?$/, '')
    : '';

  /* ---------- fonts + page css ---------- */
  function addLink(href, rel, cross) {
    var l = document.createElement('link');
    l.rel = rel;
    l.href = href;
    if (cross) l.crossOrigin = '';
    document.head.appendChild(l);
    return l;
  }

  if (!document.querySelector('link[href*="family=Bungee"]')) {
    addLink('https://fonts.gstatic.com', 'preconnect', true);
    addLink(
      'https://fonts.googleapis.com/css2?family=Bungee&family=Poppins:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap',
      'stylesheet'
    );
  }

  var cssHref = C.cssUrl || (BASE ? BASE + 'site.css' : '');

  if (
    cssHref &&
    !document.querySelector('link[data-ar-site-css]') &&
    !document.querySelector('link[href$="site.css"]')
  ) {
    addLink(cssHref, 'stylesheet').setAttribute('data-ar-site-css', '');
  }

  /* ---------- chrome styles ---------- */
  var CSS = [
    ':root{--ar-orange:#F26B1D;--ar-orange-dark:#D9570C;--ar-orange-soft:#FFF1E8;--ar-yellow:#FFC531;--ar-red:#D7263D;--ar-red-dark:#B51D31;--ar-ink:#141A24;--ar-header-h:84px}',
    '.ar-chrome,.ar-chrome *{box-sizing:border-box}',
    '.ar-chrome a{text-decoration:none;color:inherit}',
    '.ar-chrome ul{margin:0;padding:0;list-style:none}',
    '.ar-chrome .ar-container{width:100%;max-width:1200px;margin:0 auto;padding:0 24px}',
    '.ar-icon{width:20px;height:20px;flex:none;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
    '.ar-chrome .ar-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;font-family:Poppins,sans-serif;font-weight:600;font-size:14px;padding:10px 18px;border-radius:8px;border:2px solid transparent;cursor:pointer;white-space:nowrap;transition:background .2s,transform .2s;background:var(--ar-orange);color:#fff;box-shadow:0 8px 20px rgba(242,107,29,.32)}',
    '.ar-chrome .ar-btn:hover{background:var(--ar-orange-dark);transform:translateY(-2px)}',
    '.ar-chrome .ar-btn .ar-icon{width:18px;height:18px}',

    /* header */
    '#ar-site-header{position:sticky;top:0;z-index:1000}',
    '.ar-header{background:#000;border-bottom:1px solid rgba(255,255,255,.08);transition:box-shadow .2s;font-family:Inter,system-ui,sans-serif}',
    '.ar-header.ar-scrolled{box-shadow:0 8px 24px rgba(0,0,0,.35)}',
    '.ar-header .ar-container{display:flex;align-items:center;justify-content:space-between;gap:20px;height:var(--ar-header-h)}',
    '.ar-logo{display:flex;align-items:center;flex:none}',
    '.ar-logo-box{display:block;position:relative;overflow:hidden;width:104px;height:70px}',
    '.ar-logo-box img{position:absolute;width:122px;height:122px;max-width:none;left:-8.5px;top:-23px}',
    '.ar-logo-text{display:none;font-family:Bungee,sans-serif;font-size:20px;color:#fff;line-height:1}',
    '.ar-logo-text b{color:var(--ar-orange);font-weight:400}',
    '.ar-fallback .ar-logo-box{display:none}.ar-fallback .ar-logo-text{display:block}',
    '.ar-nav{display:flex;align-items:center;gap:22px}',
    '.ar-nav>a,.ar-dd-toggle{font-family:Poppins,sans-serif;font-weight:500;font-size:15px;color:#E9ECF1;position:relative;padding:6px 0;background:none;border:0;cursor:pointer;display:flex;align-items:center;gap:6px;white-space:nowrap}',
    '.ar-nav>a::after,.ar-dd-toggle::after{content:"";position:absolute;left:0;bottom:-2px;width:0;height:2px;background:var(--ar-orange);transition:width .2s}',
    '.ar-nav>a:hover,.ar-nav>a.ar-active,.ar-dd-toggle:hover,.ar-dd-toggle.ar-active{color:var(--ar-orange)}',
    '.ar-nav>a:hover::after,.ar-nav>a.ar-active::after,.ar-dd-toggle.ar-active::after{width:100%}',
    '.ar-nav>a.ar-nav-xmas{color:#fff;background:var(--ar-red);padding:6px 12px;border-radius:6px;font-size:14px}',
    '.ar-nav>a.ar-nav-xmas::after{display:none}',
    '.ar-nav>a.ar-nav-xmas:hover{background:var(--ar-red-dark);color:#fff}',
    '.ar-dd{position:relative}',
    '.ar-dd .ar-icon{width:14px;height:14px}',
    '.ar-dd-menu{position:absolute;top:calc(100% + 18px);left:-20px;width:280px;background:#fff;border-radius:10px;box-shadow:0 18px 50px rgba(20,26,36,.16);padding:10px;opacity:0;visibility:hidden;transform:translateY(8px);transition:.2s;border-top:3px solid var(--ar-orange);max-height:calc(100vh - 120px);overflow:auto}',
    '.ar-dd-menu.ar-cols{width:560px;display:grid;grid-template-columns:1fr 1fr;column-gap:6px}',
    '.ar-dd-menu.ar-cols3{width:640px;display:grid;grid-template-columns:repeat(3,1fr);column-gap:4px;left:-260px}',
    '.ar-dd:hover .ar-dd-menu,.ar-dd:focus-within .ar-dd-menu{opacity:1;visibility:visible;transform:none}',
    '.ar-dd-menu a{display:block;padding:8px 12px;border-radius:6px;font-family:Poppins,sans-serif;font-size:14px;color:var(--ar-ink)}',
    '.ar-dd-menu a:hover{background:var(--ar-orange-soft);color:var(--ar-orange)}',
    '.ar-dd-menu a.ar-all{grid-column:1/-1;font-weight:600;color:var(--ar-orange);border-top:1px solid #EEE;margin-top:6px;padding-top:12px}',
    '.ar-burger{display:none;width:44px;height:44px;border-radius:8px;border:1px solid rgba(255,255,255,.2);background:transparent;cursor:pointer;align-items:center;justify-content:center}',
    '.ar-burger .ar-icon{width:24px;height:24px;color:#fff}',
    '.ar-mobile-nav{display:none}',

    /* footer */
    '.ar-footer{background:#000;color:#B7BDC8;padding:70px 0 0;font-size:14.5px;line-height:1.6;font-family:Inter,system-ui,sans-serif}',
    '.ar-footer-grid{display:grid;grid-template-columns:1.25fr .85fr 1.75fr 1.25fr;gap:40px}',
    '.ar-f-svc ul{columns:2;column-gap:28px}',
    '.ar-f-svc li{break-inside:avoid}',
    '.ar-f-logo{display:inline-block;margin-bottom:18px}',
    '.ar-f-logo .ar-logo-box{width:134px;height:90px}',
    '.ar-f-logo .ar-logo-box img{width:156px;height:156px;left:-11px;top:-29.5px}',
    '.ar-footer p{margin:0}',
    '.ar-footer .ar-tag{color:#fff;font-family:Bungee,sans-serif;font-size:15px;margin:14px 0 4px}',
    '.ar-footer h4{color:#fff;font-family:Poppins,sans-serif;font-size:16px;font-weight:600;margin:0 0 16px;line-height:1.15}',
    '.ar-footer li{margin-bottom:8px}',
    '.ar-footer a:hover{color:var(--ar-orange)}',
    '.ar-f-contact li{display:flex;gap:10px;align-items:flex-start}',
    '.ar-f-contact .ar-icon{width:18px;height:18px;color:var(--ar-orange);margin-top:2px}',
    '.ar-socials{display:flex;gap:10px;margin-top:20px}',
    '.ar-socials a{width:38px;height:38px;border-radius:8px;background:rgba(255,255,255,.08);display:grid;place-items:center;transition:background .2s}',
    '.ar-socials a:hover{background:var(--ar-orange);color:#fff}',
    '.ar-socials svg{width:18px;height:18px;fill:currentColor}',
    '.ar-areas{margin-top:50px;padding:22px 0;border-top:1px solid rgba(255,255,255,.1);font-size:13.5px;line-height:1.9}',
    '.ar-areas strong{color:#fff;font-family:Poppins,sans-serif;font-weight:600;margin-right:6px}',
    '.ar-areas a{color:#B7BDC8;white-space:nowrap}.ar-areas a:hover{color:var(--ar-orange)}',
    '.ar-areas .ar-sep{color:#4A5160;margin:0 2px}',
    '.ar-f-bottom{border-top:1px solid rgba(255,255,255,.1);padding:20px 0;font-size:13px}',
    '.ar-f-bottom .ar-container{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}',
    '.ar-f-bottom nav{display:flex;gap:20px}',
    '.ar-float-call{display:none;position:fixed;left:16px;bottom:16px;z-index:999;width:58px;height:58px;border-radius:50%;background:var(--ar-orange);color:#fff;place-items:center;box-shadow:0 10px 24px rgba(242,107,29,.45)}',
    '.ar-float-call .ar-icon{width:26px;height:26px}',

    /* responsive */
    '@media (max-width:1240px){.ar-nav{gap:16px}.ar-nav>a,.ar-dd-toggle{font-size:14px}.ar-header-cta .ar-num{display:none}}',
    '@media (max-width:1100px){.ar-nav,.ar-header-cta{display:none!important}.ar-burger{display:flex}',
    '.ar-mobile-nav{display:block;position:fixed;inset:var(--ar-header-h) 0 0 0;background:#000;z-index:999;padding:12px 24px 40px;overflow:auto;opacity:0;visibility:hidden;transform:translateY(-10px);transition:opacity .25s,transform .25s,visibility 0s .25s;font-family:Poppins,sans-serif}',
    '.ar-mobile-nav.ar-open{opacity:1;visibility:visible;transform:none;transition:opacity .25s,transform .25s}',
    '.ar-mobile-nav a,.ar-mobile-nav summary{display:block;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.1);font-weight:500;color:#fff;cursor:pointer;list-style:none}',
    '.ar-mobile-nav summary::-webkit-details-marker{display:none}',
    '.ar-mobile-nav summary::after{content:"+";float:right;color:var(--ar-orange)}',
    '.ar-mobile-nav details[open] summary::after{content:"\\2212"}',
    '.ar-mobile-nav .ar-sub a{padding:10px 0 10px 16px;font-size:14px;color:#A9B0BC}',
    '.ar-mobile-nav a.ar-m-xmas{color:var(--ar-yellow)}',
    '.ar-mobile-nav .ar-btn{margin-top:24px;width:100%;border-bottom:0;padding:14px 26px;font-size:15px}}',
    '@media (max-width:900px){:root{--ar-header-h:72px}.ar-header .ar-logo-box{width:90px;height:60px}.ar-header .ar-logo-box img{width:105px;height:105px;left:-7.3px;top:-19.7px}.ar-footer-grid{grid-template-columns:1fr 1fr}.ar-f-svc{grid-column:1/-1;order:3}}',
    '@media (max-width:640px){.ar-footer-grid{grid-template-columns:1fr}.ar-f-svc ul{columns:1}.ar-float-call{display:grid}}'
  ].join('\n');

  /* ---------- icons ---------- */
  var SPRITE =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
    '<symbol id="ar-i-pin" viewBox="0 0 24 24"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></symbol>' +
    '<symbol id="ar-i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>' +
    '<symbol id="ar-i-phone" viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></symbol>' +
    '<symbol id="ar-i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>' +
    '<symbol id="ar-i-chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>' +
    '<symbol id="ar-i-menu" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></symbol>' +
    '<symbol id="ar-i-x" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></symbol>' +
    '<symbol id="ar-i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></symbol>' +
    '</defs></svg>';

  function icon(n) {
    return '<svg class="ar-icon" aria-hidden="true"><use href="#ar-i-' + n + '"/></svg>';
  }

  function esc(s) {
    return String(s).replace(/&(?!amp;|#)/g, '&amp;').replace(/</g, '&lt;');
  }

  function logo(cls) {
    return '<a href="' + L.home + '" class="' + cls + '" aria-label="Awesome Roofing home">' +
      '<span class="ar-logo-box"><img src="' + C.logo + '" alt="Awesome Roofing logo" width="122" height="122" onerror="this.closest(\'a\').classList.add(\'ar-fallback\')"></span>' +
      '<span class="ar-logo-text">Awesome <b>Roofing</b></span></a>';
  }

  function a(href, text, cls) {
    return '<a href="' + href + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(text) + '</a>';
  }

  function locHref(l) {
    return L.locations + l[1] + '/';
  }

  /* ---------- header markup ---------- */
  var HEADER =
    '<header class="ar-header ar-chrome" id="ar-header"><div class="ar-container">' + logo('ar-logo') +
    '<nav class="ar-nav" aria-label="Main">' +
    '<a href="' + L.home + '" data-ar-match="/">Home</a>' +
    '<div class="ar-dd"><button class="ar-dd-toggle" type="button" aria-haspopup="true" data-ar-match="/services/">Services ' + icon('chev') + '</button>' +
    '<div class="ar-dd-menu ar-cols">' + SERVICES.map(function (s) { return a(s[1], s[0]); }).join('') + a(L.services, 'View all services', 'ar-all') + '</div></div>' +
    '<a href="' + L.giveBack + '" data-ar-match="' + L.giveBack + '">10% Back</a>' +
    '<a href="' + L.insurance + '" data-ar-match="' + L.insurance + '">Insurance Help</a>' +
    '<a href="' + L.blog + '" data-ar-match="' + L.blog + '">Blog</a>' +
    '<div class="ar-dd"><button class="ar-dd-toggle" type="button" aria-haspopup="true" data-ar-match="/locations/">Locations ' + icon('chev') + '</button>' +
    '<div class="ar-dd-menu ar-cols3">' + LOCATIONS.map(function (l) { return a(locHref(l), l[0] + ', TX'); }).join('') + a(L.locations, 'All service areas', 'ar-all') + '</div></div>' +
    '<a href="' + L.contact + '" data-ar-match="' + L.contact + '">Contact</a>' +
    (C.showShutters ? '<a href="' + C.shuttersUrl + '" class="ar-nav-xmas">Christmas Shutters</a>' : '') +
    '</nav>' +
    '<a href="tel:' + C.tel + '" class="ar-btn ar-header-cta">' + icon('phone') + '<span class="ar-num">' + C.phone + '</span></a>' +
    '<button class="ar-burger" id="ar-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ar-mobile-nav">' + icon('menu') + '</button>' +
    '</div></header>' +
    '<nav class="ar-mobile-nav ar-chrome" id="ar-mobile-nav" aria-label="Mobile">' +
    a(L.home, 'Home') +
    (C.showShutters ? a(C.shuttersUrl, 'Christmas Shutters Offer', 'ar-m-xmas') : '') +
    '<details><summary>Services</summary><div class="ar-sub">' + a(L.services, 'All services') + SERVICES.map(function (s) { return a(s[1], s[0]); }).join('') + '</div></details>' +
    a(L.giveBack, '10% Back Program') +
    a(L.insurance, 'Insurance Assistance') +
    a(L.blog, 'Our Blog') +
    '<details><summary>Locations</summary><div class="ar-sub">' + a(L.locations, 'All service areas') + LOCATIONS.map(function (l) { return a(locHref(l), l[0] + ', TX'); }).join('') + '</div></details>' +
    a(L.contact, 'Contact') +
    '<a href="tel:' + C.tel + '" class="ar-btn">' + icon('phone') + 'Call ' + C.phone + '</a>' +
    '</nav>';

  /* ---------- footer markup ---------- */
  var FB = '<svg viewBox="0 0 24 24"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10 3.6 10 6.3V8H8v3h2v11h4V11h2.7l.3-3Z"/></svg>';

  var IG = '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4ZM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4ZM21.9 7.1c-.1-1.6-.4-3-1.6-4.2S17.7 1.4 16 1.3C14.4 1.2 9.6 1.2 8 1.3 6.3 1.4 5 1.7 3.8 2.9S2.2 5.5 2.1 7.1C2 8.8 2 13.6 2.1 15.2c.1 1.6.4 3 1.6 4.2s2.6 1.5 4.2 1.6c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4 0-8.1Zm-2.1 9.9a3.2 3.2 0 0 1-1.8 1.8c-1.3.5-4.3.4-5.9.4s-4.6.1-5.9-.4A3.2 3.2 0 0 1 4.4 17c-.5-1.3-.4-4.3-.4-5.7s-.1-4.4.4-5.7A3.2 3.2 0 0 1 6.2 3.8c1.3-.5 4.3-.4 5.9-.4s4.6-.1 5.9.4a3.2 3.2 0 0 1 1.8 1.8c.5 1.3.4 2.6.4 5.7s.1 4.4-.4 5.7Z"/></svg>';

  var ND = '<svg viewBox="0 0 24 24"><path d="M12 2.5 2 10h3v11.5h5V15h4v6.5h5V10h3Z"/></svg>';

  function ext(href, label, svg) {
    return '<a href="' + href + '" target="_blank" rel="noopener" aria-label="' + label + '">' + svg + '</a>';
  }

  var FOOTER =
    '<footer class="ar-footer ar-chrome"><div class="ar-container"><div class="ar-footer-grid">' +
    '<div>' + logo('ar-f-logo') +
    '<p>Faith driven, community minded roofing and home improvement in Frisco, Texas. Proud to give 10% back to North Texas.</p>' +
    '<p class="ar-tag">Serve Awesome!</p><p>Roofs built to last. Service built on trust. Proudly serving Texas with real people, real tools, and real results.</p>' +
    '<div class="ar-socials">' + ext(C.socials.facebook, 'Facebook', FB) + ext(C.socials.instagram, 'Instagram', IG) + ext(C.socials.nextdoor, 'Nextdoor', ND) + '</div></div>' +
    '<div><h4>Pages</h4><ul>' +
    ['<li>' + a(L.home, 'Home') + '</li>', '<li>' + a(L.services, 'Services') + '</li>', '<li>' + a(L.giveBack, '10% Back Program') + '</li>',
     '<li>' + a(L.insurance, 'Expert Insurance Guidance') + '</li>', '<li>' + a(L.blog, 'Our Blog') + '</li>', '<li>' + a(L.locations, 'Service Areas') + '</li>',
     '<li>' + a(L.contact, 'Contact Us') + '</li>'].join('') +
    '</ul></div>' +
    '<div class="ar-f-svc"><h4>Services</h4><ul>' + SERVICES.map(function (s) { return '<li>' + a(s[1], s[0]) + '</li>'; }).join('') + '</ul></div>' +
    '<div><h4>Contact Us</h4><ul class="ar-f-contact">' +
    '<li>' + icon('phone') + '<a href="tel:' + C.tel + '">' + C.phone + '</a></li>' +
    '<li>' + icon('mail') + '<a href="mailto:' + C.email + '">' + C.email + '</a></li>' +
    '<li>' + icon('pin') + '<span>' + C.address + '</span></li>' +
    '<li>' + icon('clock') + '<span>' + C.hours.join('<br>') + '</span></li>' +
    '<li>' + icon('shield') + '<span>24/7 emergency support</span></li>' +
    '</ul></div>' +
    '</div>' +
    '<div class="ar-areas"><strong>Service Locations:</strong>' + LOCATIONS.map(function (l) { return a(locHref(l), l[0]); }).join('&nbsp;<span class="ar-sep">&middot;</span> ') + '</div>' +
    '</div>' +
    '<div class="ar-f-bottom"><div class="ar-container">' +
    '<span>&copy; ' + new Date().getFullYear() + ' Awesome Roofing. All Rights Reserved. General Contractor for Roof Replacement, Roof Repair, and Roof Inspections.</span>' +
    '<nav><a href="' + L.privacy + '">Privacy Policy</a><a href="' + L.terms + '">Terms of Service</a></nav>' +
    '</div></div></footer>' +
    '<a href="tel:' + C.tel + '" class="ar-float-call ar-chrome" aria-label="Call Awesome Roofing">' + icon('phone') + '</a>';

  /* ---------- page helpers ---------- */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initAccordions(root) {
    root.querySelectorAll('.ar-acc').forEach(function (acc) {
      if (acc.__ar) return;
      acc.__ar = 1;

      var btn = acc.querySelector('.ar-acc-q');
      var panel = acc.querySelector('.ar-acc-a');

      if (!btn || !panel) return;

      btn.addEventListener('click', function () {
        var open = acc.classList.toggle('ar-open');
        btn.setAttribute('aria-expanded', open);
        panel.style.maxHeight = open ? panel.scrollHeight + 'px' : null;
      });
    });
  }

  function initReveal(root) {
    var els = root.querySelectorAll('.ar-reveal');

    if (!('IntersectionObserver' in window) || reduce) {
      els.forEach(function (e) { e.classList.add('ar-in'); });
      return;
    }

    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('ar-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: .12 });

    els.forEach(function (e) { io.observe(e); });
  }

  function initVideos(root) {
    root.querySelectorAll('.ar-vid').forEach(function (box) {
      var btn = box.querySelector('.ar-vid-play');
      var v = box.querySelector('video');

      if (!btn || !v || box.__ar) return;
      box.__ar = 1;

      btn.addEventListener('click', function () {
        v.muted = false;
        v.controls = true;

        var p = v.play();
        if (p && p.catch) {
          p.catch(function () {
            v.muted = true;
            v.play();
          });
        }
      });

      v.addEventListener('play', function () {
        box.classList.add('ar-playing');
      });
    });
  }

  function initCarousels(root) {
    root.querySelectorAll('.ar-carousel').forEach(function (c) {
      if (c.__ar) return;
      c.__ar = 1;

      var track = c.querySelector('.ar-car-track');
      if (!track) return;

      c.querySelectorAll('[data-ar-dir]').forEach(function (b) {
        b.addEventListener('click', function () {
          track.scrollBy({
            left: Number(b.getAttribute('data-ar-dir')) * track.clientWidth * .9,
            behavior: reduce ? 'auto' : 'smooth'
          });
        });
      });
    });
  }

  /** Send a lead to the configured endpoint. Returns a Promise. */
  function submitLead(data) {
    data = Object.assign({
      page: location.href,
      source: 'awesomeroofing.net website'
    }, data);

    if (!C.formEndpoint) {
      if (window.console) {
        console.warn(
          '[Awesome Roofing] No formEndpoint/formEmbedUrl set in AR_CHROME_CONFIG; lead not sent.',
          data
        );
      }
      return Promise.reject(new Error('no endpoint'));
    }

    return fetch(C.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r;
    });
  }

  window.AR_SUBMIT_LEAD = submitLead;

  /** GHL inline form embed. */
  function ghlFormFrame(url, title) {
    var id = (url.match(/\/form\/([^/?#]+)/) || [])[1] || 'form';

    var f = document.createElement('iframe');
    f.src = url;
    f.title = title;
    f.id = 'inline-' + id;

    f.style.cssText = 'width:100%;height:760px;border:none;border-radius:10px;display:block';

    var attrs = {
      layout: "{'id':'INLINE'}",
      'trigger-type': 'alwaysShow',
      'trigger-value': '',
      'activation-type': 'alwaysActivated',
      'activation-value': '',
      'deactivation-type': 'neverDeactivate',
      'deactivation-value': '',
      'form-name': title,
      height: '760',
      'layout-iframe-id': 'inline-' + id,
      'form-id': id
    };

    Object.keys(attrs).forEach(function (k) {
      f.setAttribute('data-' + k, attrs[k]);
    });

    if (!document.querySelector('script[data-ar-form-embed]')) {
      var s = document.createElement('script');
      s.src = url.replace(/^(https?:\/\/[^/]+).*$/, '$1') + '/js/form_embed.js';
      s.async = true;
      s.setAttribute('data-ar-form-embed', '1');
      document.body.appendChild(s);
    }

    return f;
  }

  window.AR_GHL_FORM = ghlFormFrame;

  function initForms(root) {
    root.querySelectorAll('form.ar-lead-form').forEach(function (form) {
      if (form.__ar) return;
      form.__ar = 1;

      var card = form.closest('.ar-form-card') || form.parentNode;

      if (C.formEmbedUrl) {
        var wrap = document.createElement('div');
        wrap.className = 'ar-ghl-form';
        wrap.style.margin = '0 -16px -16px';

        Array.prototype.slice.call(form.children).forEach(function (n) {
          if (n.matches('h3,.ar-hint')) {
            n.style.padding = '0 16px';
            if (n.matches('.ar-hint')) n.style.marginBottom = '4px';
            wrap.appendChild(n);
          }
        });

        wrap.appendChild(ghlFormFrame(C.formEmbedUrl, 'Request a $0 inspection'));
        form.replaceWith(wrap);
        return;
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();

        var ok = true;

        form.querySelectorAll('[required]').forEach(function (el) {
          var bad = !String(el.value || '').trim() ||
            (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));

          var fld = el.closest('.ar-field');
          if (fld) fld.classList.toggle('ar-err', bad);
          if (bad) ok = false;
        });

        if (!ok) {
          var first = form.querySelector('.ar-err input,.ar-err select,.ar-err textarea');
          if (first) first.focus();
          return;
        }

        var data = {};
        new FormData(form).forEach(function (v, k) {
          data[k] = v;
        });

        var btn = form.querySelector('[type=submit]');
        if (btn) {
          btn.disabled = true;
          btn.setAttribute('data-label', btn.innerHTML);
          btn.textContent = 'Sending...';
        }

        function done() {
          if (C.thankYouUrl) {
            location.href = C.thankYouUrl;
            return;
          }
          card.classList.add('ar-sent');
        }

        function fail() {
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = btn.getAttribute('data-label');
          }

          var n = form.querySelector('.ar-form-error');

          if (!n) {
            n = document.createElement('p');
            n.className = 'ar-form-error';
            form.appendChild(n);
          }

          n.innerHTML = 'Sorry, that did not go through. Please call us at <a href="tel:' +
            C.tel + '">' + C.phone + '</a>.';
        }

        submitLead(data).then(done, fail);
      });
    });
  }

  function initPage(root) {
    root = root || document;
    initAccordions(root);
    initReveal(root);
    initVideos(root);
    initCarousels(root);
    initForms(root);
  }

  window.AR_INIT_PAGE = initPage;

  /* ---------- mount ---------- */
  function mount() {
    var st = document.createElement('style');
    st.id = 'ar-chrome-css';
    st.textContent = CSS;
    document.head.appendChild(st);

    var spriteWrap = document.createElement('div');
    spriteWrap.innerHTML = SPRITE;
    document.body.insertBefore(spriteWrap.firstChild, document.body.firstChild);

    var hSlot = document.getElementById('ar-site-header');

    if (!hSlot) {
      hSlot = document.createElement('div');
      hSlot.id = 'ar-site-header';
      document.body.insertBefore(hSlot, document.body.firstChild.nextSibling);
    }

    hSlot.innerHTML = HEADER;

    var fSlot = document.getElementById('ar-site-footer');

    if (!fSlot) {
      fSlot = document.createElement('div');
      fSlot.id = 'ar-site-footer';
      document.body.appendChild(fSlot);
    }

    fSlot.innerHTML = FOOTER;

    // GHL serves pages without a trailing slash.
    if (C.trailingSlash === false) {
      [hSlot, fSlot].forEach(function (slot) {
        slot.querySelectorAll('a[href^="/"]').forEach(function (x) {
          var h = x.getAttribute('href');
          var m = h.match(/^(\/[^?#]*?)\/+([?#].*)?$/);

          if (m && m[1]) {
            x.setAttribute('href', m[1] + (m[2] || ''));
          }
        });
      });
    }

    // Active nav item
    var path = (location.pathname.replace(/\/+$/, '') || '') + '/';

    document.querySelectorAll('#ar-header [data-ar-match]').forEach(function (el) {
      var m = el.getAttribute('data-ar-match');

      if (m === '/' ? path === '/' : path.indexOf(m) === 0) {
        el.classList.add('ar-active');
      }
    });

    var header = document.getElementById('ar-header');

    window.addEventListener('scroll', function () {
      header.classList.toggle('ar-scrolled', window.scrollY > 10);
    }, { passive: true });

    var burger = document.getElementById('ar-burger');
    var mnav = document.getElementById('ar-mobile-nav');

    function setMenu(open) {
      mnav.classList.toggle('ar-open', open);
      burger.setAttribute('aria-expanded', open);
      burger.querySelector('use').setAttribute('href', open ? '#ar-i-x' : '#ar-i-menu');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    burger.addEventListener('click', function () {
      setMenu(!mnav.classList.contains('ar-open'));
    });

    mnav.querySelectorAll('a').forEach(function (x) {
      x.addEventListener('click', function () {
        setMenu(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });

    initPage(document);
    document.dispatchEvent(new CustomEvent('ar:chrome-ready'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
