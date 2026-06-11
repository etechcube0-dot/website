/* ============================================================
   home.js — Shipment Cycle & Dashboard Showcase
   ============================================================ */

const CYCLE_STAGES = [
  { key: 'booking',  label: 'Booking',          emoji: '📦', num: '01', linkTo: 'operations', desc: 'Consignment booked — customer, route and rate confirmed.' },
  { key: 'bilty',    label: 'Bilty / Docket',   emoji: '📄', num: '02', linkTo: 'operations', desc: 'Bilty generated with E-Way bill, QR code and shared instantly.' },
  { key: 'challan',  label: 'Challan',           emoji: '🗂️', num: '03', linkTo: 'operations', desc: 'Bilties combined into a Challan/Runsheet with driver assignment.' },
  { key: 'dispatch', label: 'Dispatch',          emoji: '🚚', num: '04', linkTo: 'operations', desc: 'Truck dispatched — TDS, charges and advance computed automatically.' },
  { key: 'tracking', label: 'Live Tracking',     emoji: '📍', num: '05', linkTo: 'operations', desc: 'SIM / GPS based live tracking with delay alerts on a map.' },
  { key: 'arrival',  label: 'Arrival & POD',     emoji: '🤝', num: '06', linkTo: 'operations', desc: 'Two-step arrival: temporary receipt → permanent verification & POD.' },
  { key: 'billing',  label: 'Billing',           emoji: '🧾', num: '07', linkTo: 'finance',    desc: 'Smart billing with GST, partial payments and instant share.' },
  { key: 'receipt',  label: 'Money Receipt',     emoji: '💰', num: '08', linkTo: 'finance',    desc: 'Payment received, ledgers auto-updated, PDF receipt shared.' },
];

const DASH_TABS = [
  {
    key: 'master',
    persona: 'Owner / Admin',
    name: 'Master Dashboard',
    emoji: '📊',
    bullets: ['Daily ops at a glance (Bilty, Challan, MR, Lorry Hire)', 'Top 10 customers, consignees & consignors', 'Expense, fleet & freight status visualised'],
    img: 'https://customer-assets.emergentagent.com/job_shipment-tracker-207/artifacts/78462eyr_image.png',
  },
  {
    key: 'finance',
    persona: 'Accounts & Finance',
    name: 'Expenses Dashboard',
    emoji: '💳',
    bullets: ['Total expense overview', 'Branch-wise comparison', 'Monthwise distribution'],
    img: 'https://customer-assets.emergentagent.com/job_shipment-tracker-207/artifacts/wlnlyi2o_Screenshot%202026-04-28%20100048.png',
  },
  {
    key: 'billing',
    persona: 'Billing Team',
    name: 'Billing Dashboard',
    emoji: '🧾',
    bullets: ['Invoices, MR, TDS at a glance', 'Top 10 clients & branches', 'Pending bills & receipts'],
    img: 'https://customer-assets.emergentagent.com/job_shipment-tracker-207/artifacts/nq0gq8jf_Screenshot%202026-04-28%20100323.png',
  },
  {
    key: 'tms',
    persona: 'Operations Team',
    name: 'TMS / Live Tracking',
    emoji: '🗺️',
    bullets: ['Live shipment status', 'Card & list views', 'Driver, vehicle & route info'],
    img: 'https://customer-assets.emergentagent.com/job_shipment-tracker-207/artifacts/d6c5xede_Is%20your%20Month-End%20a%20Report%20Crisis%20%283%29.png',
  },
];

/* ── Shipment Cycle ───────────────────────────────────────────── */
function initShipmentCycle() {
  const wrap = document.getElementById('cycle-diagram-wrap');
  const detailTitle = document.getElementById('cycle-detail-title');
  const detailStageNum = document.getElementById('cycle-detail-stage-num');
  const detailDesc = document.getElementById('cycle-detail-desc');
  const detailGoBtn = document.getElementById('cycle-detail-go');
  const pillsContainer = document.getElementById('cycle-pills');
  const mobileList = document.getElementById('cycle-mobile-list');

  if (!wrap && !mobileList) return;

  let activeIndex = 0;

  function renderDesktop() {
    if (!wrap) return;
    const radius = 42; // % of container
    wrap.innerHTML = '';

    // SVG ring
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.classList.add('cycle-svg', 'animate-spin-slow');
    svg.setAttribute('aria-hidden', 'true');
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', '50'); circle.setAttribute('cy', '50'); circle.setAttribute('r', radius);
    circle.setAttribute('fill', 'none'); circle.setAttribute('stroke', '#CBD5E1');
    circle.setAttribute('stroke-width', '0.4'); circle.setAttribute('stroke-dasharray', '1.5 1.5');
    svg.appendChild(circle);
    wrap.appendChild(svg);

    // Center
    const center = document.createElement('div');
    center.className = 'cycle-center';
    center.innerHTML = `
      <div class="cycle-center-logo" aria-hidden="true"></div>
      <div class="cycle-center-name">LogisticCube</div>
      <div class="cycle-center-sub">Core ERP</div>
    `;
    wrap.appendChild(center);

    // Nodes
    CYCLE_STAGES.forEach((stage, i) => {
      const angle = (i / CYCLE_STAGES.length) * 2 * Math.PI - Math.PI / 2;
      const left = 50 + radius * Math.cos(angle);
      const top  = 50 + radius * Math.sin(angle);

      const node = document.createElement('button');
      node.className = 'cycle-node' + (i === activeIndex ? ' active' : '');
      node.style.left = `${left}%`;
      node.style.top  = `${top}%`;
      node.setAttribute('aria-label', `Stage ${i + 1}: ${stage.label}`);
      node.innerHTML = `
        <span class="cycle-node-num">${stage.num}</span>
        <span class="cycle-node-icon">${stage.emoji}</span>
        <span class="cycle-node-label">${stage.label}</span>
      `;
      node.addEventListener('mouseenter', () => setActive(i));
      node.addEventListener('focus', () => setActive(i));
      node.addEventListener('click', () => {
        window.location.href = `modules.html#${stage.linkTo}`;
      });
      wrap.appendChild(node);
    });
  }

  function renderMobile() {
    if (!mobileList) return;
    mobileList.innerHTML = '';
    CYCLE_STAGES.forEach((stage, i) => {
      const li = document.createElement('li');
      li.className = 'cycle-mobile-item';
      li.innerHTML = `
        <span class="cycle-mobile-num">${i + 1}</span>
        <button class="cycle-mobile-btn">
          <div class="cycle-mobile-btn-header">
            <span class="cycle-mobile-btn-icon">${stage.emoji}</span>
            <div class="cycle-mobile-btn-title">${stage.label}</div>
          </div>
          <p class="cycle-mobile-btn-desc">${stage.desc}</p>
        </button>
      `;
      li.querySelector('button').addEventListener('click', () => {
        window.location.href = `modules.html#${stage.linkTo}`;
      });
      mobileList.appendChild(li);
    });
  }

  function renderPills() {
    if (!pillsContainer) return;
    pillsContainer.innerHTML = '';
    CYCLE_STAGES.forEach((stage, i) => {
      const btn = document.createElement('button');
      btn.className = 'cycle-pill' + (i === activeIndex ? ' active' : '');
      btn.textContent = stage.label;
      btn.addEventListener('click', () => setActive(i));
      pillsContainer.appendChild(btn);
    });
  }

  function updateDetail() {
    const stage = CYCLE_STAGES[activeIndex];
    if (detailTitle) detailTitle.textContent = stage.label;
    if (detailStageNum) detailStageNum.textContent = String(activeIndex + 1).padStart(2, '0');
    if (detailDesc) detailDesc.textContent = stage.desc;
    if (detailGoBtn) {
      detailGoBtn.onclick = () => { window.location.href = `modules.html#${stage.linkTo}`; };
    }
  }

  function setActive(index) {
    activeIndex = index;
    // Update nodes
    document.querySelectorAll('.cycle-node').forEach((n, i) => {
      n.classList.toggle('active', i === index);
    });
    // Update pills
    document.querySelectorAll('.cycle-pill').forEach((p, i) => {
      p.classList.toggle('active', i === index);
    });
    updateDetail();
  }

  renderDesktop();
  renderMobile();
  renderPills();
  updateDetail();
}

/* ── Dashboard Showcase ───────────────────────────────────────── */
function initDashboard() {
  const tabsEl      = document.getElementById('dash-tabs');
  const browserImg  = document.getElementById('dash-browser-img');
  const browserUrl  = document.getElementById('dash-browser-url');
  const sideIcon    = document.getElementById('dash-side-icon');
  const sidePersona = document.getElementById('dash-side-persona');
  const sideName    = document.getElementById('dash-side-name');
  const sideBullets = document.getElementById('dash-side-bullets');
  const sidePills   = document.getElementById('dash-side-pills');
  const container   = document.getElementById('dash-showcase');
  if (!tabsEl) return;

  let activeKey = DASH_TABS[0].key;
  let paused = false;
  let timer = null;
  const ROTATE_MS = 5000;

  function renderTabs() {
    tabsEl.innerHTML = '';
    DASH_TABS.forEach(tab => {
      const btn = document.createElement('button');
      btn.className = 'dash-tab' + (tab.key === activeKey ? ' active' : '');
      btn.dataset.key = tab.key;
      btn.innerHTML = `
        <span class="dash-tab-icon">${tab.emoji}</span>
        <div>
          <div class="dash-tab-persona">For ${tab.persona}</div>
          <div class="dash-tab-name">${tab.name}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        setActiveTab(tab.key);
        paused = true;
        clearInterval(timer);
        setTimeout(() => { paused = false; startTimer(); }, 12000);
      });
      tabsEl.appendChild(btn);
    });
  }

  function updatePanel() {
    const tab = DASH_TABS.find(t => t.key === activeKey);
    if (!tab) return;
    if (browserImg) { browserImg.src = tab.img; browserImg.alt = tab.name + ' preview'; }
    if (browserUrl) browserUrl.textContent = `logisticcube.app/${tab.key}`;
    if (sideIcon) sideIcon.textContent = tab.emoji;
    if (sidePersona) sidePersona.textContent = `For ${tab.persona}`;
    if (sideName) sideName.textContent = tab.name;
    if (sideBullets) {
      sideBullets.innerHTML = tab.bullets.map(b => `<li class="dash-side-bullet">${b}</li>`).join('');
    }
    if (sidePills) {
      sidePills.innerHTML = DASH_TABS.map(t => `
        <button class="dash-pill${t.key === activeKey ? ' active' : ''}" data-key="${t.key}">${t.name}</button>
      `).join('');
      sidePills.querySelectorAll('.dash-pill').forEach(p => {
        p.addEventListener('click', () => setActiveTab(p.dataset.key));
      });
    }
  }

  function setActiveTab(key) {
    activeKey = key;
    document.querySelectorAll('.dash-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.key === key);
    });
    updatePanel();
  }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
      if (paused) return;
      const idx = DASH_TABS.findIndex(t => t.key === activeKey);
      setActiveTab(DASH_TABS[(idx + 1) % DASH_TABS.length].key);
    }, ROTATE_MS);
  }

  if (container) {
    container.addEventListener('mouseenter', () => { paused = true; });
    container.addEventListener('mouseleave', () => { paused = false; });
  }

  renderTabs();
  updatePanel();
  startTimer();
}

document.addEventListener('DOMContentLoaded', () => {
  initShipmentCycle();
  initDashboard();
});
