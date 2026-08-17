/*
  AL FATAH TRADERS
  Master Application Logic — Production Ready
  All features: Catalog, Search, RFQ Cart, Forms, Calculator, Modals, Animations
*/

"use strict";

// ─── CATALOG DATA ──────────────────────────────────────────────────────────────
const catalogData = [
  {
    id: "cat-1", num: "01", title: "HVAC & Air Conditioning",
    group: "hvac", icon: "wind", badge: "Climate Systems",
    desc: "Complete commercial & industrial cooling, VRF systems, AHUs, chillers, and ventilation solutions.",
    items: ["Split ACs","Cassette ACs","Floor Standing ACs","Ducted ACs","Package Units",
            "VRF / VRV Systems","Window ACs","AHUs & FCUs","Chillers","Cooling Towers",
            "Exhaust & Ventilation Fans"]
  },
  {
    id: "cat-2", num: "02", title: "HVAC Spare Parts",
    group: "hvac", icon: "cpu", badge: "Components",
    desc: "OEM replacement parts, compressors, VFDs, PCB controllers, valves, and sensors.",
    items: ["Compressors","Condenser & Evaporator Coils","Fan & Blower Motors","Capacitors",
            "Contactors & Relays","Thermostats","Pressure Switches","Temperature Sensors",
            "Solenoid Valves","Expansion Valves","Filters & Driers","PCB / Control Boards",
            "VFDs (Variable Frequency Drives)","Refrigeration Controllers"]
  },
  {
    id: "cat-3", num: "03", title: "Refrigeration Items",
    group: "hvac", icon: "thermometer-snowflake", badge: "Cold Chain",
    desc: "Refrigerant gases, condensing units, copper tubing, industrial valves, and controls.",
    items: ["Refrigeration Compressors","Condensing Units","Refrigerant Gas (R22, R134a, R410a, R404a)",
            "Copper Tubes","Refrigeration Valves","Filters & Driers","Refrigeration Controls",
            "Refrigeration Spare Parts"]
  },
  {
    id: "cat-4", num: "04", title: "Electrical Items",
    group: "electrical", icon: "zap", badge: "Power & Automation",
    desc: "Heavy-duty electrical cables, MCBs, distribution boards, VFDs, industrial lighting & control panels.",
    items: ["Electrical Cables & Wires","MCBs / MCCBs","Contactors","Relays",
            "Distribution Boards","Switches & Sockets","Isolators","Timers","VFDs",
            "Electrical Panels","Cable Lugs & Glands","Cable Ties","LED Lights",
            "Emergency Lights","Batteries"]
  },
  {
    id: "cat-5", num: "05", title: "Plumbing & Sanitary Items",
    group: "plumbing", icon: "droplet", badge: "Fluid Handling",
    desc: "Commercial PPR/PVC piping, GI fittings, industrial valves, pressure gauges, and sanitaryware.",
    items: ["PVC / PPR Pipes","GI Pipes & Fittings","Valves","Water Taps","Flexible Hoses",
            "Drainage Pipes","Water Pumps","Pressure Gauges","Strainers","Wash Basins",
            "Sinks","Sanitary Accessories"]
  },
  {
    id: "cat-6", num: "06", title: "Pumps & Water Systems",
    group: "plumbing", icon: "activity", badge: "Hydro Systems",
    desc: "Centrifugal, submersible & booster pumps, mechanical seals, impellers, and industrial bearings.",
    items: ["Centrifugal Pumps","Submersible Pumps","Drainage Pumps","Booster Pumps",
            "Circulation Pumps","Vacuum Pumps","Pump Spare Parts","Mechanical Seals",
            "Bearings","Impellers"]
  },
  {
    id: "cat-7", num: "07", title: "General Order Supplies",
    group: "general", icon: "box", badge: "Office & Operations",
    desc: "Enterprise stationery, computer peripherals, toners, janitorial & sanitization supplies.",
    items: ["Office Stationery","Printer Paper & Files","Registers & Notebooks",
            "Pens, Pencils & Markers","Printer Toners & Cartridges","Computer Accessories",
            "USB Drives","Keyboards & Mice","Extension Boards","Electrical Accessories",
            "Cleaning Materials","Dustbins","Tissue Papers","Garbage Bags",
            "Hand Wash & Sanitizers","Detergents & Disinfectants"]
  },
  {
    id: "cat-8", num: "08", title: "Tools & Hardware",
    group: "tools", icon: "wrench", badge: "Industrial Hardware",
    desc: "Power tools, hand tool kits, drills, grinders, fasteners, adhesives, sealants & welding consumables.",
    items: ["Hand Tools","Power Tools","Drills","Grinders","Screwdrivers","Spanners",
            "Pliers","Hammers","Measuring Tools","Nuts, Bolts & Washers","Screws",
            "Anchors","Adhesives & Sealants","Tapes","Welding Accessories"]
  },
  {
    id: "cat-9", num: "09", title: "Safety & PPE",
    group: "safety", icon: "shield-check", badge: "Workplace Protection",
    desc: "ANSI-certified safety helmets, steel-toe boots, protective suits, face shields & harnesses.",
    items: ["Safety Helmets","Safety Shoes","Safety Gloves","Rubber / Electrical Gloves",
            "Safety Goggles","Face Shields","Safety Vests","Dust Masks","Ear Protection",
            "Coveralls","Safety Harnesses"]
  },
  {
    id: "cat-10", num: "10", title: "Fire & Safety Equipment",
    group: "safety", icon: "flame", badge: "Emergency Systems",
    desc: "Fire extinguishers, smoke detectors, alarm control panels, call points, and fire hose assemblies.",
    items: ["Fire Extinguishers","Fire Alarm Equipment","Smoke Detectors","Heat Detectors",
            "Manual Call Points","Fire Alarm Control Panels","Fire Alarm Cables",
            "Emergency Lights","Exit Signs","Fire Hose & Accessories"]
  },
  {
    id: "cat-11", num: "11", title: "Building & Maintenance Materials",
    group: "tools", icon: "layers", badge: "Construction & FM",
    desc: "GI & Aluminum sheets, insulation, ductwork supplies, paints, silicones, ropes & hardware.",
    items: ["GI Sheets","Aluminum Sheets","PVC Sheets","Insulation Materials",
            "Ducting Materials","Silicone & Sealants","Paint & Accessories","Hardware Items",
            "Locks & Door Accessories","Ropes & Cables","General Maintenance Materials"]
  },
  {
    id: "cat-12", num: "12", title: "Medical & Hospital Supplies",
    group: "medical", icon: "heart-pulse", badge: "Healthcare Grade",
    desc: "Hospital consumables, disposables, surgical gloves, masks, syringes & medical disinfection items.",
    items: ["Hospital Consumables","Disposable Items","Gloves","Masks","Syringes",
            "Medical Accessories","Cleaning & Disinfection Products","Hospital Maintenance Items"]
  }
];

// ─── APP STATE ─────────────────────────────────────────────────────────────────
let rfqCart = [];
let currentCategoryModalId = null;
let currentFilterGroup = "all";

// ─── INIT ──────────────────────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  restoreTheme();
  renderCatalogGrid("all");
  setupNavigation();
  setupSearch();
  setupTagButtons();
  setupFilterButtons();
  setupCalculator();
  setupForms();
  setupThemeToggle();
  setupMobileMenu();
  setupBackToTop();
  setupScrollReveal();
  initCounters();
  setCurrentYear();
  closeModalsOnOverlayClick();
  lucide.createIcons();
});

function setCurrentYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = new Date().getFullYear();
}

// ─── ICONS ─────────────────────────────────────────────────────────────────────
function refreshIcons() {
  if (window.lucide) lucide.createIcons();
}

// ─── REVEAL CARDS (staggered animation for dynamically rendered cards) ──────────
function revealCards() {
  const cards = document.querySelectorAll(".category-card:not(.revealed)");
  cards.forEach((card, i) => {
    setTimeout(() => card.classList.add("revealed"), i * 55);
  });
}

// ─── THEME ─────────────────────────────────────────────────────────────────────
function restoreTheme() {
  const saved = localStorage.getItem("aft-theme");
  if (saved === "light") {
    document.body.classList.add("light-theme");
    updateThemeIcon(true);
  }
}

function setupThemeToggle() {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    localStorage.setItem("aft-theme", isLight ? "light" : "dark");
    updateThemeIcon(isLight);
    refreshIcons();
    showToast(isLight ? "Switched to Light Theme" : "Switched to Dark Theme", "info");
  });
}

function updateThemeIcon(isLight) {
  const btn = document.getElementById("themeToggle");
  if (!btn) return;
  btn.innerHTML = isLight
    ? `<i data-lucide="moon" aria-hidden="true"></i>`
    : `<i data-lucide="sun" aria-hidden="true"></i>`;
  refreshIcons();
}

// ─── NAVIGATION ────────────────────────────────────────────────────────────────
function setupNavigation() {
  // Scroll shadow on navbar
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    updateActiveNavLink();
  }, { passive: true });

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // Close mobile menu if open
        const menu = document.getElementById("navMenu");
        if (menu) {
          menu.classList.remove("active");
          const toggle = document.getElementById("mobileToggle");
          if (toggle) {
            toggle.setAttribute("aria-expanded", "false");
            toggle.innerHTML = `<i data-lucide="menu" aria-hidden="true"></i>`;
            refreshIcons();
          }
        }
      }
    });
  });
}

function updateActiveNavLink() {
  const sections = ["hero", "catalog", "advantages", "calculator", "contact"];
  const scrollY = window.scrollY + 100;
  let active = "hero";
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) active = id;
  });
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.getAttribute("data-section") === active);
  });
}

// ─── MOBILE MENU ───────────────────────────────────────────────────────────────
function setupMobileMenu() {
  const toggle = document.getElementById("mobileToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("active");
    toggle.setAttribute("aria-expanded", isOpen.toString());
    toggle.innerHTML = isOpen
      ? `<i data-lucide="x" aria-hidden="true"></i>`
      : `<i data-lucide="menu" aria-hidden="true"></i>`;
    refreshIcons();
  });

  // Close on outside click
  document.addEventListener("click", e => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.innerHTML = `<i data-lucide="menu" aria-hidden="true"></i>`;
      refreshIcons();
    }
  });
}

// ─── BACK TO TOP ───────────────────────────────────────────────────────────────
function setupBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ─── CATALOG RENDERING ─────────────────────────────────────────────────────────
function renderCatalogGrid(filterGroup = "all") {
  currentFilterGroup = filterGroup;
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const data = filterGroup === "all"
    ? catalogData
    : catalogData.filter(c => c.group === filterGroup);

  if (data.length === 0) {
    grid.innerHTML = renderNoResults("No categories found for this filter.");
    refreshIcons();
    return;
  }

  grid.innerHTML = data.map(cat => {
    const chips = cat.items.slice(0, 4).map(i => `<span class="item-chip">${escapeHtml(i)}</span>`).join("");
    const remaining = cat.items.length - 4;
    const moreChip = remaining > 0
      ? `<span class="item-chip item-chip--more">+${remaining} More</span>`
      : "";
    return `
      <div class="category-card" role="listitem" tabindex="0"
           onclick="openCategoryModal('${cat.id}')"
           onkeydown="if(event.key==='Enter'||event.key===' ')openCategoryModal('${cat.id}')"
           aria-label="Category ${cat.num}: ${escapeHtml(cat.title)} — ${cat.items.length} items">
        <div>
          <div class="card-header-top">
            <span class="card-cat-number">Category ${cat.num}</span>
            <div class="card-icon-wrapper" aria-hidden="true">
              <i data-lucide="${cat.icon}"></i>
            </div>
          </div>
          <h3 class="card-title">${escapeHtml(cat.title)}</h3>
          <p class="card-desc">${escapeHtml(cat.desc)}</p>
          <div class="card-item-tags">${chips}${moreChip}</div>
        </div>
        <div class="card-footer">
          <span class="card-count-text"><strong>${cat.items.length}</strong> Supplies Listed</span>
          <span class="explore-link">
            View &amp; Select Items <i data-lucide="arrow-right" style="width:16px;height:16px;"></i>
          </span>
        </div>
      </div>
    `;
  }).join("");

  refreshIcons();
  revealCards();
}

function renderNoResults(msg) {
  return `
    <div class="no-results-card" role="status">
      <i data-lucide="search-x" class="no-results-icon" aria-hidden="true"></i>
      <h3>No results found</h3>
      <p>${msg}</p>
      <button class="btn btn-primary" onclick="clearSearch()" style="margin-top:1rem;">
        <i data-lucide="rotate-ccw" aria-hidden="true"></i> Show All Categories
      </button>
    </div>
  `;
}

// ─── FILTER BUTTONS ────────────────────────────────────────────────────────────
function setupFilterButtons() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected","false"); });
      btn.classList.add("active");
      btn.setAttribute("aria-selected","true");
      const group = btn.getAttribute("data-group");
      // Clear search when filtering
      const searchEl = document.getElementById("catalogSearchInput");
      if (searchEl) searchEl.value = "";
      hideClearBtn();
      renderCatalogGrid(group);
    });
  });
}

// Footer category filter helper
function filterFromFooter(group) {
  setTimeout(() => {
    const btns = document.querySelectorAll(".filter-btn");
    btns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected","false"); });
    const target = document.querySelector(`.filter-btn[data-group="${group}"]`);
    if (target) { target.classList.add("active"); target.setAttribute("aria-selected","true"); }
    renderCatalogGrid(group);
  }, 400);
}

// ─── SEARCH ────────────────────────────────────────────────────────────────────
function setupSearch() {
  const input = document.getElementById("catalogSearchInput");
  const clearBtn = document.getElementById("searchClearBtn");
  if (!input) return;

  let debounceTimer;
  input.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const q = input.value.trim();
      if (clearBtn) clearBtn.style.display = q ? "flex" : "none";
      if (q) {
        filterCatalogByQuery(q.toLowerCase());
        // Reset filter pills
        document.querySelectorAll(".filter-btn").forEach(b => {
          b.classList.remove("active"); b.setAttribute("aria-selected","false");
        });
        const allBtn = document.querySelector(".filter-btn[data-group='all']");
        if (allBtn) { allBtn.classList.add("active"); allBtn.setAttribute("aria-selected","true"); }
      } else {
        renderCatalogGrid(currentFilterGroup);
      }
    }, 250);
  });

  input.addEventListener("keydown", e => {
    if (e.key === "Escape") clearSearch();
  });
}

function setupTagButtons() {
  document.querySelectorAll(".tag-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const query = btn.getAttribute("data-query");
      const input = document.getElementById("catalogSearchInput");
      if (input) {
        input.value = query;
        const clearBtn = document.getElementById("searchClearBtn");
        if (clearBtn) clearBtn.style.display = "flex";
      }
      filterCatalogByQuery(query.toLowerCase());
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function hideClearBtn() {
  const clearBtn = document.getElementById("searchClearBtn");
  if (clearBtn) clearBtn.style.display = "none";
}

function clearSearch() {
  const input = document.getElementById("catalogSearchInput");
  if (input) input.value = "";
  hideClearBtn();
  // Reactivate "All" filter
  document.querySelectorAll(".filter-btn").forEach(b => { b.classList.remove("active"); b.setAttribute("aria-selected","false"); });
  const allBtn = document.querySelector(".filter-btn[data-group='all']");
  if (allBtn) { allBtn.classList.add("active"); allBtn.setAttribute("aria-selected","true"); }
  renderCatalogGrid("all");
}

// Attach clearSearch to clear button
document.addEventListener("DOMContentLoaded", () => {
  const clearBtn = document.getElementById("searchClearBtn");
  if (clearBtn) clearBtn.addEventListener("click", clearSearch);
});

function filterCatalogByQuery(query) {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  const filtered = catalogData.filter(cat =>
    cat.title.toLowerCase().includes(query) ||
    cat.desc.toLowerCase().includes(query) ||
    cat.items.some(item => item.toLowerCase().includes(query))
  );

  if (filtered.length === 0) {
    grid.innerHTML = renderNoResults(`No products match "<strong>${escapeHtml(query)}</strong>". Try a different term.`);
    refreshIcons();
    return;
  }

  grid.innerHTML = filtered.map(cat => {
    // Highlight matched items
    const matchedItems = cat.items.filter(i => i.toLowerCase().includes(query));
    const otherItems = cat.items.filter(i => !i.toLowerCase().includes(query));
    const showItems = [...matchedItems, ...otherItems].slice(0, 4);
    const chips = showItems.map(i => {
      if (i.toLowerCase().includes(query)) {
        return `<span class="item-chip item-chip--match">${highlightMatch(escapeHtml(i), query)}</span>`;
      }
      return `<span class="item-chip">${escapeHtml(i)}</span>`;
    }).join("");
    const remaining = cat.items.length - 4;
    const moreChip = remaining > 0 ? `<span class="item-chip item-chip--more">+${remaining} More</span>` : "";

    return `
      <div class="category-card" role="listitem" tabindex="0"
           onclick="openCategoryModal('${cat.id}')"
           onkeydown="if(event.key==='Enter'||event.key===' ')openCategoryModal('${cat.id}')"
           aria-label="Category ${cat.num}: ${escapeHtml(cat.title)}">
        <div>
          <div class="card-header-top">
            <span class="card-cat-number">Category ${cat.num}</span>
            <div class="card-icon-wrapper" aria-hidden="true"><i data-lucide="${cat.icon}"></i></div>
          </div>
          <h3 class="card-title">${escapeHtml(cat.title)}</h3>
          <p class="card-desc">${escapeHtml(cat.desc)}</p>
          <div class="card-item-tags">${chips}${moreChip}</div>
        </div>
        <div class="card-footer">
          <span class="card-count-text"><strong>${cat.items.length}</strong> Supplies</span>
          <span class="explore-link">View &amp; Select <i data-lucide="arrow-right" style="width:16px;height:16px;"></i></span>
        </div>
      </div>
    `;
  }).join("");

  refreshIcons();
  revealCards();
}

function highlightMatch(html, query) {
  const regex = new RegExp(`(${escapeRegex(query)})`, "gi");
  return html.replace(regex, `<mark class="search-highlight">$1</mark>`);
}

// ─── CATEGORY MODAL ────────────────────────────────────────────────────────────
function openCategoryModal(catId) {
  const cat = catalogData.find(c => c.id === catId);
  if (!cat) return;
  currentCategoryModalId = catId;

  document.getElementById("modalCatTitle").innerHTML =
    `<i data-lucide="${cat.icon}" style="color:var(--primary);flex-shrink:0;"></i> Category ${cat.num}: ${escapeHtml(cat.title)}`;
  document.getElementById("modalCatDesc").textContent = cat.desc;

  renderModalItemList(cat);

  const modal = document.getElementById("categoryModal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  refreshIcons();
  // Focus first interactive element
  setTimeout(() => modal.querySelector(".close-modal-btn")?.focus(), 100);
}

function renderModalItemList(cat) {
  const container = document.getElementById("modalItemList");
  if (!container) return;

  container.innerHTML = cat.items.map(itemName => {
    const isSelected = rfqCart.some(c => c.categoryTitle === cat.title && c.name === itemName);
    return `
      <div class="item-check-card ${isSelected ? "selected" : ""}"
           role="checkbox" aria-checked="${isSelected}"
           tabindex="0"
           onclick="toggleItemInRFQ('${escapeHtml(cat.title)}','${escapeHtml(itemName)}',this)"
           onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();toggleItemInRFQ('${escapeHtml(cat.title)}','${escapeHtml(itemName)}',this)}"
           aria-label="${escapeHtml(itemName)}">
        <span class="item-check-name">${escapeHtml(itemName)}</span>
        <div class="checkbox-custom" aria-hidden="true">
          <i data-lucide="check" style="width:14px;height:14px;"></i>
        </div>
      </div>
    `;
  }).join("");

  updateModalSelectionCount(cat);
  refreshIcons();
}

function updateModalSelectionCount(cat) {
  const count = rfqCart.filter(c => c.categoryTitle === cat.title).length;
  const el = document.getElementById("modalSelectionCount");
  if (el) el.textContent = `${count} selected`;
}

function selectAllModalItems() {
  const cat = catalogData.find(c => c.id === currentCategoryModalId);
  if (!cat) return;
  cat.items.forEach(itemName => {
    const exists = rfqCart.some(c => c.categoryTitle === cat.title && c.name === itemName);
    if (!exists) rfqCart.push({ categoryTitle: cat.title, name: itemName, quantity: 1 });
  });
  updateRFQBadge();
  renderModalItemList(cat);
  renderRFQDrawerList();
  showToast(`All items from "${cat.title}" added to RFQ`, "success");
}

function deselectAllModalItems() {
  const cat = catalogData.find(c => c.id === currentCategoryModalId);
  if (!cat) return;
  rfqCart = rfqCart.filter(c => c.categoryTitle !== cat.title);
  updateRFQBadge();
  renderModalItemList(cat);
  renderRFQDrawerList();
  showToast(`All items from "${cat.title}" removed from RFQ`, "info");
}

function closeCategoryModal() {
  const modal = document.getElementById("categoryModal");
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

// ─── RFQ CART ──────────────────────────────────────────────────────────────────
function toggleItemInRFQ(categoryTitle, itemName, element) {
  const idx = rfqCart.findIndex(c => c.categoryTitle === categoryTitle && c.name === itemName);
  if (idx > -1) {
    rfqCart.splice(idx, 1);
    element.classList.remove("selected");
    element.setAttribute("aria-checked", "false");
    showToast(`Removed: ${itemName}`, "info");
  } else {
    rfqCart.push({ categoryTitle, name: itemName, quantity: 1 });
    element.classList.add("selected");
    element.setAttribute("aria-checked", "true");
    showToast(`Added: ${itemName}`, "success");
  }
  updateRFQBadge();
  renderRFQDrawerList();
  // Update modal count
  const cat = catalogData.find(c => c.id === currentCategoryModalId);
  if (cat) updateModalSelectionCount(cat);
}

function updateRFQBadge() {
  const el = document.getElementById("rfqCount");
  if (el) el.textContent = rfqCart.length;
}

function openRFQDrawer() {
  renderRFQDrawerList();
  const drawer = document.getElementById("rfqDrawer");
  drawer.classList.add("active");
  document.body.style.overflow = "hidden";
  refreshIcons();
  setTimeout(() => drawer.querySelector(".close-modal-btn")?.focus(), 100);
}

function closeRFQDrawer() {
  document.getElementById("rfqDrawer").classList.remove("active");
  document.body.style.overflow = "";
}

function renderRFQDrawerList() {
  const body = document.getElementById("drawerItemList");
  if (!body) return;

  if (rfqCart.length === 0) {
    body.innerHTML = `
      <div class="drawer-empty-state">
        <i data-lucide="shopping-bag" class="drawer-empty-icon" aria-hidden="true"></i>
        <h4>Your RFQ List is Empty</h4>
        <p>Browse the catalog and select items to build your quotation request.</p>
        <button class="btn btn-outline" onclick="closeRFQDrawer();document.getElementById('catalog').scrollIntoView({behavior:'smooth'});" style="margin-top:1rem;">
          <i data-lucide="grid" aria-hidden="true"></i> Browse Catalog
        </button>
      </div>`;
    refreshIcons();
    return;
  }

  // Group by category
  const grouped = rfqCart.reduce((acc, item) => {
    if (!acc[item.categoryTitle]) acc[item.categoryTitle] = [];
    acc[item.categoryTitle].push(item);
    return acc;
  }, {});

  body.innerHTML = Object.entries(grouped).map(([catTitle, items]) => `
    <div class="rfq-category-group">
      <div class="rfq-group-label">
        <i data-lucide="tag" style="width:14px;height:14px;" aria-hidden="true"></i>
        ${escapeHtml(catTitle)}
      </div>
      ${items.map((item, _) => {
        const globalIdx = rfqCart.findIndex(c => c.categoryTitle === item.categoryTitle && c.name === item.name);
        return `
          <div class="rfq-item-row">
            <span class="rfq-item-name">${escapeHtml(item.name)}</span>
            <div class="qty-control" role="group" aria-label="Quantity for ${escapeHtml(item.name)}">
              <button class="qty-btn" onclick="adjustItemQty(${globalIdx},-1)" aria-label="Decrease quantity">−</button>
              <span class="qty-display" aria-live="polite">${item.quantity}</span>
              <button class="qty-btn" onclick="adjustItemQty(${globalIdx},1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="qty-btn remove-btn" onclick="removeItemFromRFQ(${globalIdx})" aria-label="Remove ${escapeHtml(item.name)}">
              <i data-lucide="trash-2" style="width:15px;height:15px;" aria-hidden="true"></i>
            </button>
          </div>
        `;
      }).join("")}
    </div>
  `).join("");

  refreshIcons();
}

function adjustItemQty(idx, delta) {
  if (!rfqCart[idx]) return;
  rfqCart[idx].quantity += delta;
  if (rfqCart[idx].quantity <= 0) {
    rfqCart.splice(idx, 1);
  }
  updateRFQBadge();
  renderRFQDrawerList();
  if (currentCategoryModalId) {
    const cat = catalogData.find(c => c.id === currentCategoryModalId);
    if (cat) updateModalSelectionCount(cat);
  }
}

function removeItemFromRFQ(idx) {
  if (!rfqCart[idx]) return;
  const name = rfqCart[idx].name;
  rfqCart.splice(idx, 1);
  updateRFQBadge();
  renderRFQDrawerList();
  if (currentCategoryModalId) {
    const cat = catalogData.find(c => c.id === currentCategoryModalId);
    if (cat) { renderModalItemList(cat); }
  }
  showToast(`Removed: ${name}`, "info");
}

// ─── FORMS ─────────────────────────────────────────────────────────────────────
function setupForms() {
  // RFQ Form
  const rfqForm = document.getElementById("rfqForm");
  if (rfqForm) {
    rfqForm.addEventListener("submit", e => {
      e.preventDefault();
      if (rfqCart.length === 0) {
        showToast("Please add at least one item to your RFQ list first.", "error");
        return;
      }
      if (!validateRFQForm()) return;
      submitRFQRequest();
    });
  }

  // Contact Form
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      if (!validateContactForm()) return;
      submitContactForm();
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", e => {
      e.preventDefault();
      const email = document.getElementById("newsletterEmail");
      const errorEl = document.getElementById("newsletterError");
      if (!isValidEmail(email.value)) {
        showFieldError(errorEl, "Please enter a valid email address.");
        email.classList.add("field-invalid");
        return;
      }
      clearFieldError(errorEl);
      email.classList.remove("field-invalid");
      email.value = "";
      showToast("Subscribed! You'll receive our latest catalog updates.", "success");
    });
  }
}

function validateRFQForm() {
  const name = document.getElementById("rfqClientName");
  const email = document.getElementById("rfqClientEmail");
  const phone = document.getElementById("rfqClientPhone");
  let valid = true;

  [name, email, phone].forEach(el => el.classList.remove("field-invalid"));

  if (!name.value.trim() || name.value.trim().length < 2) {
    name.classList.add("field-invalid");
    showToast("Please enter your full name.", "error");
    name.focus();
    valid = false;
  } else if (!isValidEmail(email.value)) {
    email.classList.add("field-invalid");
    showToast("Please enter a valid email address.", "error");
    email.focus();
    valid = false;
  } else if (!phone.value.trim() || phone.value.trim().length < 7) {
    phone.classList.add("field-invalid");
    showToast("Please enter a valid phone number.", "error");
    phone.focus();
    valid = false;
  }
  return valid;
}

function validateContactForm() {
  let valid = true;

  const name = document.getElementById("contactName");
  const email = document.getElementById("contactEmail");
  const phone = document.getElementById("contactPhone");
  const message = document.getElementById("contactMessage");

  [name, email, phone, message].forEach(el => {
    el.classList.remove("field-invalid");
  });
  ["contactNameError","contactEmailError","contactPhoneError","contactMessageError"].forEach(id => {
    clearFieldError(document.getElementById(id));
  });

  if (!name.value.trim() || name.value.trim().length < 2) {
    name.classList.add("field-invalid");
    showFieldError(document.getElementById("contactNameError"), "Please enter your full name (minimum 2 characters).");
    if (valid) name.focus();
    valid = false;
  }
  if (!isValidEmail(email.value)) {
    email.classList.add("field-invalid");
    showFieldError(document.getElementById("contactEmailError"), "Please enter a valid email address.");
    if (valid) email.focus();
    valid = false;
  }
  if (!phone.value.trim() || phone.value.trim().length < 7) {
    phone.classList.add("field-invalid");
    showFieldError(document.getElementById("contactPhoneError"), "Please enter a valid phone number.");
    if (valid) phone.focus();
    valid = false;
  }
  if (!message.value.trim() || message.value.trim().length < 10) {
    message.classList.add("field-invalid");
    showFieldError(document.getElementById("contactMessageError"), "Please describe your requirements (minimum 10 characters).");
    if (valid) message.focus();
    valid = false;
  }

  return valid;
}

function submitRFQRequest() {
  const btn = document.getElementById("rfqSubmitBtn");
  const btnText = document.getElementById("rfqBtnText");
  btn.disabled = true;
  btnText.textContent = "Submitting…";

  setTimeout(() => {
    const clientName = document.getElementById("rfqClientName").value.trim();
    const clientCompany = document.getElementById("rfqClientCompany").value.trim();
    const refId = "AFT-RFQ-" + Math.floor(100000 + Math.random() * 900000);

    document.getElementById("rfqRefId").textContent = refId;
    document.getElementById("rfqClientSummary").textContent =
      clientCompany ? `${clientName} (${clientCompany})` : clientName;
    document.getElementById("rfqItemSummary").textContent =
      `${rfqCart.length} item${rfqCart.length !== 1 ? "s" : ""} across ${new Set(rfqCart.map(i => i.categoryTitle)).size} categor${new Set(rfqCart.map(i => i.categoryTitle)).size !== 1 ? "ies" : "y"}`;

    closeRFQDrawer();
    document.getElementById("successModal").classList.add("active");
    document.body.style.overflow = "hidden";

    // Clear cart
    rfqCart = [];
    updateRFQBadge();

    // Reset form
    document.getElementById("rfqForm").reset();
    btn.disabled = false;
    btnText.textContent = "Submit Quotation Request";

    showToast("RFQ submitted successfully! Reference: " + refId, "success");
    refreshIcons();
  }, 1000);
}

function submitContactForm() {
  const btn = document.getElementById("contactSubmitBtn");
  const btnText = document.getElementById("contactBtnText");
  btn.disabled = true;
  btnText.textContent = "Sending…";

  setTimeout(() => {
    document.getElementById("contactForm").reset();
    btn.disabled = false;
    btnText.textContent = "Submit General Inquiry";
    showToast("Message sent! We'll respond within 24–48 hours.", "success");
  }, 1000);
}

function closeSuccessModal() {
  closeModal("successModal");
}

function downloadQuotationPDF() {
  showToast("Preparing your quotation document…", "info");
  setTimeout(() => {
    window.print();
  }, 800);
}

// ─── MODALS ────────────────────────────────────────────────────────────────────
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove("active"); document.body.style.overflow = ""; }
}

function closeModalsOnOverlayClick() {
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", e => {
      if (e.target === overlay) {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  });
  // ESC key closes topmost modal
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const activeModal = document.querySelector(".modal-overlay.active, .drawer-overlay.active");
      if (activeModal) {
        activeModal.classList.remove("active");
        document.body.style.overflow = "";
      }
    }
  });
}

function showPrivacyPolicy(e) {
  e.preventDefault();
  document.getElementById("policyModal").classList.add("active");
  document.body.style.overflow = "hidden";
  refreshIcons();
}

function showTerms(e) {
  e.preventDefault();
  document.getElementById("termsModal").classList.add("active");
  document.body.style.overflow = "hidden";
  refreshIcons();
}

// ─── CALCULATOR ────────────────────────────────────────────────────────────────
function setupCalculator() {
  const inputs = ["calcCategory","calcScale","calcUrgency"];
  inputs.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("change", calculateBudgetEstimate);
  });
  calculateBudgetEstimate();
}

function calculateBudgetEstimate() {
  const cat = document.getElementById("calcCategory")?.value;
  const scale = document.getElementById("calcScale")?.value;
  const urgency = document.getElementById("calcUrgency")?.value;
  const display = document.getElementById("calcEstimateDisplay");
  if (!display) return;

  const baseRates = { hvac: 8500, electrical: 6000, plumbing: 4500, safety: 3000, medical: 5500, general: 2500, tools: 3500 };
  const scaleMultipliers = { small: 1, medium: 3.5, large: 8.0, enterprise: 18.0 };
  const urgencyMultiplier = urgency === "urgent" ? 1.15 : 1.0;

  const base = baseRates[cat] || 2500;
  const scaleMult = scaleMultipliers[scale] || 1;
  const total = Math.round(base * scaleMult * urgencyMultiplier);

  // Animated count-up
  animateNumber(display, total);
}

function animateNumber(el, target) {
  const duration = 600;
  const start = performance.now();
  const from = parseInt(el.textContent.replace(/[^0-9]/g, "")) || 0;
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + (target - from) * ease);
    el.textContent = "$" + current.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ─── SCROLL REVEAL ─────────────────────────────────────────────────────────────
function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  // Only observe static (non-dynamically-rendered) elements.
  // .category-card elements are rendered dynamically and revealed by revealCards()
  document.querySelectorAll(".reveal-fade, .reveal-right, .feature-box").forEach(el => {
    observer.observe(el);
  });
}


// ─── ANIMATED COUNTERS ─────────────────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll(".stat-number");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute("data-target"));
        countUp(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function countUp(el, target) {
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.ceil(ease * target) + "+";
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target + "+";
  }
  requestAnimationFrame(update);
}

// ─── TOAST NOTIFICATIONS ───────────────────────────────────────────────────────
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const icons = { success: "check-circle", error: "alert-circle", info: "info" };
  const icon = icons[type] || "info";

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "alert");
  toast.innerHTML = `<i data-lucide="${icon}" class="toast-icon" aria-hidden="true"></i><span>${escapeHtml(message)}</span>`;

  container.appendChild(toast);
  lucide.createIcons({ el: toast });

  // Animate in
  requestAnimationFrame(() => toast.classList.add("toast-visible"));

  setTimeout(() => {
    toast.classList.remove("toast-visible");
    toast.classList.add("toast-hiding");
    setTimeout(() => toast.remove(), 400);
  }, 3800);
}

// ─── FORM HELPERS ──────────────────────────────────────────────────────────────
function showFieldError(el, msg) {
  if (el) { el.textContent = msg; el.style.display = "block"; }
}

function clearFieldError(el) {
  if (el) { el.textContent = ""; el.style.display = "none"; }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// ─── UTILITY ───────────────────────────────────────────────────────────────────
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
