/* ===== SCRIPT.JS — Quán Hồ Ngọc ===== */

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
const scrollTopBtn = document.getElementById('scrollTop');

function updateScrollUI() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }

  updateActiveNav();
}

window.addEventListener('scroll', updateScrollUI);
window.addEventListener('hashchange', updateScrollUI);
document.addEventListener('DOMContentLoaded', updateScrollUI);

// ===== SCROLL TO TOP =====
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close mobile menu on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveNav() {
  const sections = ['hero', 'about', 'menu', 'gallery', 'contact'];
  const scrollY = window.scrollY + 100;

  sections.forEach(id => {
    const section = document.getElementById(id);
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!section || !link) return;

    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollY >= top && scrollY < bottom) {
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

// ===== MENU TABS =====
const menuTabs = document.querySelectorAll('.menu-tab');
const menuPanels = document.querySelectorAll('.menu-panel');

function activateMenuTab(target) {
  menuTabs.forEach(t => {
    const isTarget = t.dataset.tab === target;
    t.classList.toggle('active', isTarget);
    t.setAttribute('aria-selected', isTarget ? 'true' : 'false');
  });
  menuPanels.forEach(p => p.classList.remove('active'));

  const panel = document.getElementById(`panel-${target}`);
  if (panel) panel.classList.add('active');
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    activateMenuTab(tab.dataset.tab);
  });
});

document.querySelectorAll('[data-menu-tab]').forEach(link => {
  link.addEventListener('click', () => {
    const targetTab = link.getAttribute('data-menu-tab');
    if (targetTab) activateMenuTab(targetTab);
  });
});

// ===== SCROLL REVEAL ANIMATIONS =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.05,
  rootMargin: '0px 0px -20px 0px'
});

function revealVisibleInViewport() {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('visible');
      revealObserver.unobserve(el);
    }
  });
}

window.addEventListener('hashchange', () => setTimeout(revealVisibleInViewport, 50));
window.addEventListener('load', revealVisibleInViewport);

// Add reveal class to elements
const revealTargets = [
  '.about-image-wrap',
  '.about-content',
  '.feature-item',
  '.menu-card',
  '.why-item',
  '.gallery-item',
  '.contact-card',
  '.contact-cta',
  '.map-wrap',
  '.why-image',
  '.footer-brand',
  '.footer-links',
  '.footer-contact',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 0.08}s`;
    revealObserver.observe(el);
  });
});

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== HERO PARALLAX =====
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-img');
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `scale(1.08) translateY(${window.scrollY * 0.3}px)`;
  }
});

// ===== NAVBAR LOGO CLICK =====
document.querySelector('.nav-logo').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SPECIALTY TAGS ANIMATION =====
const tags = document.querySelectorAll('.specialty-tag');
tags.forEach((tag, i) => {
  tag.style.animationDelay = `${0.3 + i * 0.08}s`;
  tag.style.animation = 'fadeInUp 0.6s ease both';
});

// ===== GALLERY LIGHTBOX (SIMPLE) =====
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:fixed; inset:0; z-index:9999;
      background:rgba(0,0,0,0.92);
      display:flex; align-items:center; justify-content:center;
      flex-direction:column; gap:16px; cursor:zoom-out;
      animation: fadeIn 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity:0; } to { opacity:1; } }`;
    document.head.appendChild(style);

    const lightboxImg = document.createElement('img');
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxImg.style.cssText = `
      max-width:90vw; max-height:80vh; 
      object-fit:contain; border-radius:12px;
      box-shadow:0 20px 60px rgba(0,0,0,0.5);
    `;

    const captionEl = document.createElement('p');
    captionEl.textContent = caption ? caption.textContent : img.alt;
    captionEl.style.cssText = 'color:white; font-size:1.1rem; font-weight:600;';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕ Đóng';
    closeBtn.style.cssText = `
      position:fixed; top:24px; right:24px;
      background:rgba(255,255,255,0.15); color:white;
      border:none; padding:8px 20px; border-radius:50px;
      font-size:1rem; cursor:pointer; font-family:inherit;
      backdrop-filter:blur(10px);
    `;

    overlay.appendChild(lightboxImg);
    overlay.appendChild(captionEl);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
      document.body.removeChild(overlay);
      document.body.style.overflow = '';
      document.head.removeChild(style);
    };

    overlay.addEventListener('click', close);
    closeBtn.addEventListener('click', (e) => { e.stopPropagation(); close(); });

    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); }
    });
  });
});

console.log('🦐 Quán Hồ Ngọc website loaded successfully!');

// ===== DYNAMIC MENU FETCHING =====
const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/1MC7uYUsEaXHpt6mocrgtc3Ca-wGkfy1LQYiwfG_coME/export?format=csv&gid=683321584';

// Map Google Sheet categories to our UI tabs
const categoryMap = {
  'LẨU': 'lau',
  'MỰC TƯƠI': 'haisan', 'MỰC TRỨNG': 'haisan', 'BẠCH TUỘC': 'haisan', 'RĂNG MỰC': 'haisan', 'TÔM': 'haisan', 'CÀNG GHẸ': 'haisan', 'VÂY CÁ HỒI': 'haisan', 'ĐẦU CÁ HỒI': 'haisan', 'ẾCH': 'haisan', 'DA ẾCH': 'haisan', 'NGHÊU': 'haisan', 'HÀU': 'haisan', 'HÀU SỐNG': 'haisan', 'BÀO NGƯ': 'haisan', 'CÁ ĐUỐI': 'haisan', 'CÁ KÈO': 'haisan', 'CÁ TRỨNG': 'haisan',
  'ỐC HƯƠNG': 'oc', 'ỐC MỠ': 'oc', 'ỐC MỠ ': 'oc', 'ỐC BƯƠU': 'oc', 'ỐC CÀ NA': 'oc', 'ỐC BULOT': 'oc', 'ỐC TỎI': 'oc', 'ỐC LEN': 'oc', 'ỐC MÓNG TAY': 'oc', 'SÒ HUYẾT': 'oc', 'SÒ LÔNG': 'oc', 'SÒ MAI': 'oc', 'SÒ ĐIỆP': 'oc', 'SÒ DẸO': 'oc',
  'CÁNH GÀ': 'ga', 'CHÂN GÀ': 'ga', 'MỀ GÀ': 'ga', 'BÒ': 'ga', 'ĐUÔI BÒ': 'ga', 'LÁ SÁCH': 'ga', 'PHÈO NON': 'ga', 'CẬT HEO': 'ga', 'BAO TỬ': 'ga', 'DỒI TRƯỜNG': 'ga', 'MÓN ĐẶC BIỆT': 'ga', 'DẾ CƠM': 'ga',
  'RAU CỦ': 'raucu', 'BÔNG CẢI': 'raucu', 'ĐẬU BẮP': 'raucu', 'KHỔ QUA': 'raucu', 'BẮP XÀO': 'raucu', 'RAU CÀNG CUA': 'raucu', 'RONG NHO': 'raucu', 'XÀ LÁCH': 'raucu', 'GỎI': 'raucu', 'GỎI KHOAI MÔN': 'raucu', 'ĐẬU HỦ': 'raucu', 'TÉP RONG': 'raucu',
  'CƠM CHIÊN': 'comchao', 'CHÁO': 'comchao', 'HỦ TIẾU': 'comchao', 'Mì Gói Xào': 'comchao', 'Miến Tươi': 'comchao', 'Bún Gạo': 'comchao', 'BÁNH MÌ': 'comchao', 'BÚN': 'comchao',
  'CÁC LOẠI KHÔ': 'monvat', 'TRỨNG GÀ': 'monvat', 'TRỨNG LỘN': 'monvat', 'MÓN CHẢ': 'monvat', 'CÁC MÓN NHẸ': 'monvat',
  'BIA': 'doluong', 'NƯỚC NGỌT': 'doluong'
};

async function fetchAndRenderMenu() {
  const loader = document.getElementById('menu-loader');
  const container = document.getElementById('menu-panels-container');
  
  if (!loader || !container) return;

  try {
    let csvText = sessionStorage.getItem('menuData');
    if (!csvText) {
      const response = await fetch(SHEET_CSV_URL);
      if (!response.ok) throw new Error('Network error');
      csvText = await response.text();
      sessionStorage.setItem('menuData', csvText);
    }

    // Parse CSV
    const lines = csvText.split('\n');
    const menuData = {}; // { tabId: { catName: [ {name, price, best} ] } }

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;
      
      const parts = line.split(',');
      if (parts.length < 3) continue;
      
      let catOrig = parts[0].trim();
      let name = parts[1].trim();
      const priceStr = parts[2].trim();
      const best = parts[3] ? parts[3].trim().toLowerCase() : '';
      
      if (!catOrig || !name || !priceStr) continue;

      // Normalize minor typos and misplaced items from Sheet
      name = name.replace(/Hấp Xả/gi, 'Hấp Sả');
      if (catOrig === 'NGHÊU' && /khoai môn/i.test(name)) {
        catOrig = 'CÁC MÓN NHẸ';
      } else if (catOrig === 'NGHÊU' && /khô đuối/i.test(name)) {
        catOrig = 'CÁC LOẠI KHÔ';
      }
      
      // Format price
      let price = priceStr.replace(/[^0-9]/g, '');
      if (price.length <= 3 && priceStr.includes('.')) price = priceStr; // e.g. 85.000
      else price = new Intl.NumberFormat('vi-VN').format(price) + 'đ';

      const tabId = categoryMap[catOrig] || 'haisan'; // fallback to haisan
      
      if (!menuData[tabId]) menuData[tabId] = {};
      if (!menuData[tabId][catOrig]) menuData[tabId][catOrig] = [];
      
      menuData[tabId][catOrig].push({
        name,
        price,
        isBest: best.includes('best')
      });
    }

    // Render Data
    for (const tabId in menuData) {
      const grid = document.getElementById(`grid-${tabId}`);
      if (!grid) continue;
      
      const catNames = Object.keys(menuData[tabId]);
      grid.classList.toggle('single-col', catNames.length === 1);

      let html = '';
      for (const catName of catNames) {
        const items = menuData[tabId][catName];
        html += `<div class="menu-cat-block">
          <div class="cat-title">${catName}</div>
          <div class="cat-items-price">`;
          
        items.forEach(item => {
          const bestTag = item.isBest ? ' <span class="tag-best">Best Seller</span>' : '';
          html += `<div><span>${item.name}${bestTag}</span><span>${item.price}</span></div>`;
        });
        
        html += `</div></div>`;
      }
      grid.innerHTML = html;
    }

    loader.style.display = 'none';
    container.style.display = 'block';

  } catch (error) {
    console.error('Error fetching menu:', error);
    loader.innerHTML = '<p>Không thể tải thực đơn. Vui lòng tải lại trang hoặc liên hệ quán.</p>';
  }
}

document.addEventListener('DOMContentLoaded', fetchAndRenderMenu);
