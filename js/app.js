// Global Tooltip handling
let tooltipTimeout;
window.showTooltip = function(e) {
    const tile = e.currentTarget;
    const brandId = tile.getAttribute('data-brand-id');
    const brand = BRANDS.find(b => b.id === brandId);
    if (!brand) return;

    clearTimeout(tooltipTimeout);
    tooltipTimeout = setTimeout(() => {
        const tooltip = document.getElementById('tier-tooltip');
        tooltip.innerHTML = `
            <div style="display:flex; align-items:center; gap:12px; margin-bottom:12px;">
                <div style="width:48px; height:48px; border:1px solid var(--border); border-radius:4px; padding:4px; background:#fff; display:flex; align-items:center; justify-content:center;">
                    <img src="${brand.logo_url}" onerror="this.src='${brand.logo_svg}'" style="max-width:100%; max-height:100%; object-fit:contain;">
                </div>
                <div>
                    <div style="font-weight:800; font-size:14px;">${brand.name_en}</div>
                    <div style="font-size:12px; color:var(--text-sec);">${brand.name_ko}</div>
                </div>
            </div>
            <div style="margin-bottom:8px;"><span style="font-weight:700; opacity:0.7;">소속 기업:</span> ${brand.parent_company}</div>
            <div style="margin-bottom:8px;"><span style="font-weight:700; opacity:0.7;">주요 라인업:</span> ${brand.sub_lines.join(', ')}</div>
            <div style="margin-bottom:8px;"><span style="font-weight:700; opacity:0.7;">주의 소재:</span> <span style="color:#f48c06; font-weight:700;">${brand.risk_materials.join(', ')}</span></div>
            <div><span style="font-weight:700; opacity:0.7;">세탁 등급:</span> ${brand.wash_label}</div>
        `;
        
        tooltip.style.display = 'block';
        const rect = tile.getBoundingClientRect();
        const ttRect = tooltip.getBoundingClientRect();
        
        let top = rect.top - ttRect.height - 10;
        let left = rect.left + (rect.width / 2) - (ttRect.width / 2);
        
        // Overflow protection
        if (top < 10) top = rect.bottom + 10;
        if (left < 10) left = 10;
        if (left + ttRect.width > window.innerWidth - 10) left = window.innerWidth - ttRect.width - 10;
        
        tooltip.style.top = top + 'px';
        tooltip.style.left = left + 'px';
    }, 200);
};

window.hideTooltip = function() {
    clearTimeout(tooltipTimeout);
    const tooltip = document.getElementById('tier-tooltip');
    tooltip.style.display = 'none';
};

// Global toggle for grade/company accordions
window.toggleSection = function(header) {
    const content = header.nextElementSibling; // .section-content
    const chevron = header.querySelector('.chevron');
    if (content.style.display === 'none') {
        content.style.display = ''; // show (reverts to CSS default)
        chevron.textContent = '▲';
    } else {
        content.style.display = 'none'; // hide
        chevron.textContent = '▼';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Storage & Init
    let currentTheme = localStorage.getItem('labelcheck-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.body.setAttribute('data-theme', currentTheme);
    document.getElementById('theme-color-meta').setAttribute('content', currentTheme === 'dark' ? '#121212' : '#FAFAFA');

    let currentView = localStorage.getItem('labelcheck-view') || 'list';
    const mainContainer = document.getElementById('main-container');
    mainContainer.className = currentView === 'list' ? 'list-view' : 'grid-view';

    // 2. Global Refs
    const state = { 
        query: '', 
        grades: [], 
        favorites: JSON.parse(localStorage.getItem('labelcheck-favorites') || '[]'),
        recent: JSON.parse(localStorage.getItem('labelcheck-recent') || '[]'),
        history: JSON.parse(localStorage.getItem('labelcheck-history') || '[]'),
        showFavs: false
    };

    const elements = {
        searchInput: document.getElementById('brand-search'),
        historyRow: document.getElementById('search-history'),
        resultsCount: document.getElementById('results-count'),
        searchList: document.getElementById('brand-list-search'),
        gradeChips: document.querySelectorAll('.grade-chip'),
        chipFav: document.getElementById('chip-fav'),
        defaultScreen: document.getElementById('default-screen'),
        recentList: document.getElementById('recent-views-list'),
        sGradeDefaultList: document.getElementById('s-grade-list'),
        gradeList: document.getElementById('brand-list-grade'),
        companyList: document.getElementById('brand-list-company'),
        navBtns: document.querySelectorAll('.nav-btn'),
        views: document.querySelectorAll('.view-section'),
        btnTop: document.getElementById('btn-top'),
        viewTierChart: document.getElementById('view-tierchart'),
        btnTierChart: document.getElementById('btn-tier-chart'),
        btnBackTier: document.getElementById('btn-back-tier'),
        btnPrintTier: document.getElementById('btn-print-tier'),
        tierChartContent: document.getElementById('tier-chart-content'),
        backdrop: document.getElementById('backdrop'),
        bottomSheet: document.getElementById('bottom-sheet'),
        sheetContent: document.getElementById('bottom-sheet-content'),
        btnCloseSheet: document.getElementById('btn-close-sheet'),
        dragHandle: document.querySelector('.sheet-drag-handle'),
        zoomIn: document.getElementById('zoom-in'),
        zoomOut: document.getElementById('zoom-out'),
        zoomPercent: document.getElementById('zoom-percent'),
        tierTooltip: document.getElementById('tier-tooltip')
    };

    const gradeColors = { S: 'var(--grade-s)', A: 'var(--grade-a)', B: 'var(--grade-b)', C: 'var(--grade-c)', D: 'var(--grade-d)' };
    const COMPANIES = ['삼성물산 패션부문', '한섬', 'LF', '신세계인터내셔날', '코오롱FnC', 'F&F', '이랜드', '세정', '대현'];
    const GRADES = ['S', 'A', 'B', 'C', 'D'];

    // 3. Sync Toggle Buttons UI
    function syncViewToggles() {
        document.querySelectorAll('.toggle-list').forEach(btn => btn.classList.toggle('active', currentView === 'list'));
        document.querySelectorAll('.toggle-grid').forEach(btn => btn.classList.toggle('active', currentView === 'grid'));
        document.querySelectorAll('.brand-logo-wrap').forEach(wrap => {
            wrap.className = `brand-logo-wrap ${currentView}`;
        });
    }
    syncViewToggles();

    document.querySelectorAll('.toggle-list').forEach(btn => {
        btn.addEventListener('click', () => {
            currentView = 'list';
            localStorage.setItem('labelcheck-view', 'list');
            mainContainer.className = 'list-view';
            syncViewToggles();
            applySearch();
        });
    });
    document.querySelectorAll('.toggle-grid').forEach(btn => {
        btn.addEventListener('click', () => {
            currentView = 'grid';
            localStorage.setItem('labelcheck-view', 'grid');
            mainContainer.className = 'grid-view';
            syncViewToggles();
            applySearch();
        });
    });

    document.getElementById('theme-toggle').addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', currentTheme);
        localStorage.setItem('labelcheck-theme', currentTheme);
        document.getElementById('theme-color-meta').setAttribute('content', currentTheme === 'dark' ? '#121212' : '#FAFAFA');
    });

    // 4. Tab Navigation
    document.querySelector('.logo-area').addEventListener('click', (e) => {
        e.preventDefault();
        elements.navBtns[0].click();
        elements.searchInput.value = '';
        state.query = '';
        applySearch();
    });

    elements.navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            elements.navBtns.forEach(b => b.classList.remove('active'));
            elements.views.forEach(v => v.classList.remove('active'));
            btn.classList.add('active');
            const target = document.getElementById(btn.getAttribute('data-target'));
            target.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    elements.btnTierChart.addEventListener('click', () => {
        elements.navBtns.forEach(b => b.classList.remove('active'));
        elements.views.forEach(v => v.classList.remove('active'));
        elements.viewTierChart.classList.add('active');
        document.getElementById('tier-date').textContent = new Date().toLocaleDateString('ko-KR');
        renderTierChart();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    elements.btnBackTier.addEventListener('click', () => {
        elements.navBtns[0].click();
    });

    elements.btnPrintTier.addEventListener('click', () => {
        window.print();
    });

    // 5. Favorites & Recent Logic
    window.toggleFavorite = function(id, e) {
        if (e) e.stopPropagation();
        const idx = state.favorites.indexOf(id);
        if (idx > -1) state.favorites.splice(idx, 1);
        else state.favorites.push(id);
        localStorage.setItem('labelcheck-favorites', JSON.stringify(state.favorites));
        applySearch();
        buildGradeTab();
        buildCompanyTab();
    };

    function saveRecentView(id) {
        state.recent = state.recent.filter(rid => rid !== id);
        state.recent.unshift(id);
        if (state.recent.length > 10) state.recent.pop();
        localStorage.setItem('labelcheck-recent', JSON.stringify(state.recent));
    }

    // 6. Rendering Functions
    function renderCardHTML(b) {
        const subs = b.sub_lines || [];
        const visibleSub = subs.slice(0, 3).map(str => `<span class="sub-chip">${str}</span>`).join('');
        const overflow = subs.length > 3 ? `<span class="sub-chip" style="background:var(--surface); border:1px solid var(--border)">+${subs.length - 3}</span>` : '';
        const isFav = state.favorites.includes(b.id);

        return `
        <article class="brand-item" data-bid="${b.id}">
            <div class="brand-card">
                <div class="fav-star ${isFav ? 'active' : ''}" onclick="window.toggleFavorite('${b.id}', event)">${isFav ? '★' : '☆'}</div>
                <div class="logo-container">
                    <div class="brand-logo-wrap ${currentView}">
                        <img src="${b.logo_url}" class="brand-logo"
                             onerror="this.src='${b.logo_svg}'; this.onerror=null; if(!this.src.includes('svg')) { this.closest('.brand-logo-wrap').style.display='none'; this.closest('.logo-container').querySelector('.avatar-fallback').style.display='flex' }"
                             alt="${b.name_en}" loading="lazy">
                    </div>
                    <div class="avatar-fallback" style="display:none; width:100%; height:100%; background:${gradeColors[b.grade]}; color:#fff; align-items:center; justify-content:center; font-weight:800; font-size:20px; border-radius: var(--radius-sm);">
                        ${b.name_en ? b.name_en.charAt(0).toUpperCase() : '?'}
                    </div>
                </div>
                <div class="card-text-block">
                    <div class="card-name-en">${b.name_en}</div>
                    <div class="card-name-ko"><span class="ko-txt">${b.name_ko}</span><span> · ${b.parent_company}</span></div>
                    <div class="card-sublines">${visibleSub}${overflow}</div>
                </div>
                <div class="grade-badge-card" style="background:${gradeColors[b.grade]}">${b.grade}</div>
                <div class="card-interact-icon"><i data-lucide="chevron-right" width="14" height="14"></i> 상세</div>
            </div>
        </article>
        `;
    }

    function openBottomSheet(b) {
        saveRecentView(b.id);
        const subs = b.sub_lines || [];
        const riskText = b.risk_materials && b.risk_materials.length ? b.risk_materials.join(', ') : '해당없음';
        const isFav = state.favorites.includes(b.id);
        
        const typeLabels = {
            "own": { ko: "국내 자체 제작", en: "Own Brand", color: "#3b82f6" },
            "import": { ko: "해외 직수입", en: "Import", color: "#10b981" },
            "license": { ko: "해외 브랜드 국내 생산", en: "License", color: "#f59e0b" }
        };
        const type = typeLabels[b.brand_type] || { ko: "정보 미확인", en: "Unknown", color: "#94a3b8" };

        elements.sheetContent.innerHTML = `
            <div class="sheet-header">
                <div class="sheet-logo"><img src="${b.logo_url}" onerror="this.src='${b.logo_svg}'" alt="${b.name_en}"></div>
                <div class="sheet-title-info">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <div class="en">${b.name_en}</div>
                        <div class="fav-toggle-sheet" data-bid="${b.id}" style="cursor:pointer; font-size:20px; color:${isFav ? '#fcc419' : '#ccc'}">${isFav ? '★' : '☆'}</div>
                    </div>
                    <div class="ko">${b.name_ko}</div>
                </div>
                <div class="sheet-grade-badge" style="background:${gradeColors[b.grade]}">${b.grade}</div>
            </div>
            <div class="sheet-divider"></div>
            <div class="brand-details">
                <div class="detail-row">
                    <span class="detail-label">브랜드 분류</span>
                    <div style="display:flex; flex-direction:column; margin-top:2px;">
                        <span style="font-size:14px; font-weight:800; color:${type.color}">${type.ko}</span>
                        <span style="font-size:10px; color:var(--text-sec); font-weight:600; opacity:0.7;">(${type.en})</span>
                    </div>
                </div>
                <div class="detail-row"><span class="detail-label">라인업 / 라벨 / 타겟</span><span class="detail-value">${subs.join(', ') || '-'}</span></div>
                <div class="detail-row"><span class="detail-label">소속 기업</span><span class="detail-value">${b.parent_company}</span></div>
                
                <div class="detail-row" style="margin-top:16px; padding:12px; background:var(--hover-bg); border-radius:8px;">
                    <span class="detail-label" style="opacity:1;">💰 주요 품목 가격대 (공식몰 기준)</span>
                    <span style="font-size:14px; font-weight:600; color:var(--text); line-height:1.5;">${b.price_detail || '가격 정보 미확인 — 매장 문의'}</span>
                </div>

                <div class="detail-row"><span class="detail-label">주의소재</span><span class="detail-value" style="color:#f48c06; font-weight:700;">${riskText}</span></div>
                
                <div class="detail-row" style="margin-top:16px;">
                    <div class="wash-wrap" style="background:${gradeColors[b.grade]}15; color:${gradeColors[b.grade]}; width:100%; justify-content:flex-start; padding:12px; border:1px solid ${gradeColors[b.grade]}40;">
                        <span style="font-size:16px; margin-right:4px;">${b.wash_label && b.wash_label.includes('⚠️') ? '⚠️' : '✅'}</span>
                        <span style="font-size:14px; font-weight:800;">${b.wash_label || '특이사항 없음 — 표준 관리'}</span>
                    </div>
                </div>

                ${b.notes ? `<div class="detail-row" style="padding-top:12px; border-top:1px dashed var(--border); font-size:12px; margin-top:16px;"><em>"${b.notes}"</em></div>` : ''}
                
                <a href="${b.shop_url}" target="_blank" rel="noopener" class="shop-link-btn" style="background:${gradeColors[b.grade]}; margin-top:24px;">
                    🔗 공식몰에서 상품 조회
                </a>
            </div>
        `;
        lucide.createIcons();
        
        const favBtn = elements.sheetContent.querySelector('.fav-toggle-sheet');
        favBtn.addEventListener('click', () => {
            const id = favBtn.getAttribute('data-bid');
            window.toggleFavorite(id);
            const active = state.favorites.includes(id);
            favBtn.textContent = active ? '★' : '☆';
            favBtn.style.color = active ? '#fcc419' : '#ccc';
        });

        elements.backdrop.classList.add('open');
        elements.bottomSheet.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    window.openBottomSheetById = function(id) {
        const b = BRANDS.find(x => x.id === id);
        if (b) openBottomSheet(b);
    };

    function renderDefaultSearchScreen() {
        if (state.query || state.grades.length > 0 || state.showFavs) {
            elements.defaultScreen.style.display = 'none';
            elements.searchList.style.display = 'grid';
            return;
        }

        elements.defaultScreen.style.display = 'block';
        elements.searchList.style.display = 'none';

        // Recent Views
        if (state.recent.length > 0) {
            elements.recentList.parentElement.style.display = 'block';
            elements.recentList.innerHTML = state.recent.map(id => {
                const b = BRANDS.find(x => x.id === id);
                if (!b) return '';
                return `
                <div class="h-scroll-item" onclick="openBottomSheetById('${id}')">
                    <div class="h-scroll-logo"><img src="${b.logo_url}" onerror="this.src='${b.logo_svg}'"></div>
                    <div class="h-scroll-name">${b.name_en}</div>
                </div>`;
            }).join('');
        } else {
            elements.recentList.parentElement.style.display = 'none';
        }

        // S-Grade Brands
        const sBrands = BRANDS.filter(b => b.grade === 'S');
        elements.sGradeDefaultList.innerHTML = sBrands.map(b => `
            <div class="h-scroll-item" onclick="openBottomSheetById('${b.id}')">
                <div class="h-scroll-logo" style="border-color:var(--grade-s)"><img src="${b.logo_url}" onerror="this.src='${b.logo_svg}'"></div>
                <div class="h-scroll-name">${b.name_en}</div>
            </div>
        `).join('');
    }

    function bindCardEvents(container) {
        container.querySelectorAll('.brand-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.fav-star')) return;
                const b = BRANDS.find(x => x.id === card.closest('.brand-item').getAttribute('data-bid'));
                if (b) openBottomSheet(b);
            });
        });
        lucide.createIcons();
    }

    function applySearch() {
        renderDefaultSearchScreen();
        if (elements.defaultScreen.style.display === 'block') {
            elements.resultsCount.textContent = `전체 브랜드: ${BRANDS.length}건`;
            return;
        }

        let res = SearchEngine.filterBrands(BRANDS, state.query, state.grades);
        if (state.showFavs) res = res.filter(b => state.favorites.includes(b.id));
        res = SearchEngine.sortDefault(res);
        elements.resultsCount.textContent = `검색결과: ${res.length}건`;
        
        if (res.length === 0) {
            elements.searchList.innerHTML = `<div class="empty-state" style="grid-column:1/-1; text-align:center; padding:40px 0;"><i data-lucide="search-x" style="width:48px;height:48px; opacity:0.3; margin-bottom:12px;"></i><h3>결과가 없습니다.</h3></div>`;
            lucide.createIcons();
        } else {
            elements.searchList.innerHTML = res.map(renderCardHTML).join('');
            bindCardEvents(elements.searchList);
        }
    }

    // 7. Event Listeners
    elements.searchInput.addEventListener('input', (e) => {
        state.query = e.target.value.trim();
        applySearch();
    });

    elements.gradeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
            state.grades = Array.from(elements.gradeChips).filter(c => c.classList.contains('active')).map(c => c.getAttribute('data-grade'));
            applySearch();
        });
    });

    elements.chipFav.addEventListener('click', () => {
        state.showFavs = !state.showFavs;
        elements.chipFav.classList.toggle('active', state.showFavs);
        applySearch();
    });

    elements.btnCloseSheet.addEventListener('click', () => {
        elements.backdrop.classList.remove('open');
        elements.bottomSheet.classList.remove('open');
        document.body.style.overflow = '';
    });
    elements.backdrop.addEventListener('click', () => elements.btnCloseSheet.click());

    // 8. Tabs Builder
    function buildGradeTab() {
        let html = '';
        GRADES.forEach(g => {
            let list = BRANDS.filter(b => b.grade === g);
            list = SearchEngine.sortAlphabetical(list);
            const isExpanded = (g === 'S');
            html += `
            <div class="grade-section">
                <div class="section-header" onclick="toggleSection(this)">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span class="grade-badge-card" style="position:static; background:${gradeColors[g]}">${g}</span>
                        <span style="font-weight:700;">${list.length}</span>
                    </div>
                    <span class="chevron">${isExpanded ? '▲' : '▼'}</span>
                </div>
                <div class="section-content" style="display:${isExpanded ? '' : 'none'}">
                    <div class="brand-list-container">
                        ${list.map(renderCardHTML).join('')}
                    </div>
                </div>
            </div>`;
        });
        elements.gradeList.innerHTML = html;
        bindCardEvents(elements.gradeList);
    }

    function buildCompanyTab() {
        let html = '';
        COMPANIES.forEach((comp, idx) => {
            let list = BRANDS.filter(b => b.parent_company === comp);
            list = SearchEngine.sortDefault(list);
            const isExpanded = (idx === 0);
            html += `
            <div class="grade-section">
                <div class="section-header" onclick="toggleSection(this)">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span style="font-weight:700;">${comp}</span>
                        <span style="font-size:12px; color:var(--text-sec);">(${list.length})</span>
                    </div>
                    <span class="chevron">${isExpanded ? '▲' : '▼'}</span>
                </div>
                <div class="section-content" style="display:${isExpanded ? '' : 'none'}">
                    <div class="brand-list-container">
                        ${list.map(renderCardHTML).join('')}
                    </div>
                </div>
            </div>`;
        });
        elements.companyList.innerHTML = html;
        bindCardEvents(elements.companyList);
    }

    // 9. Tier Chart
    function buildPyramidHTML(list) {
        let html = '';
        GRADES.forEach(g => {
            let tItems = list.filter(b => b.grade === g);
            if (!tItems.length) return;
            html += `
            <div class="tier-row" data-t="${g}">
                <div class="tier-header-bar" style="background:${gradeColors[g]}"><span>${g}</span><span>${g} — ${tItems.length}개</span></div>
                <div class="tier-items">
                    ${tItems.map(b => `<div class="tier-brand-tile" data-brand-id="${b.id}" onmouseover="showTooltip(event)" onmouseout="hideTooltip()" onclick="showTooltip(event)"><div class="img-wrap"><img src="${b.logo_url}" onerror="this.src='${b.logo_svg}'"></div><span>${b.name_en}</span></div>`).join('')}
                </div>
            </div>`;
        });
        return html;
    }

    function renderTierChart() {
        let h = `<div style="margin-bottom:32px;"><h3 style="margin-bottom:12px; font-size:16px; font-weight:700; color:var(--text);border-bottom:2px solid var(--border);padding-bottom:8px;">전체 브랜드 티어표</h3><div class="overall-pyramid">${buildPyramidHTML(BRANDS)}</div></div>`;
        COMPANIES.forEach(comp => {
            let list = BRANDS.filter(b => b.parent_company === comp);
            if (list.length) {
                h += `
                <div class="grade-section" style="margin-bottom:16px;">
                    <div class="section-header" onclick="toggleSection(this)">
                        <div><span style="font-weight:700;">${comp}</span><span style="font-size:12px;color:var(--text-sec);margin-left:8px;">(${list.length})</span></div>
                        <span class="chevron">▼</span>
                    </div>
                    <div class="section-content" style="display:none; padding-top:16px;">${buildPyramidHTML(list)}</div>
                </div>`;
            }
        });
        elements.tierChartContent.innerHTML = h;
    }

    // Zoom
    let zoomVal = parseFloat(localStorage.getItem('labelcheck-tier-zoom') || '1.0');
    function setZoom(z) {
        zoomVal = Math.max(0.75, Math.min(1.5, z));
        localStorage.setItem('labelcheck-tier-zoom', zoomVal);
        elements.tierChartContent.style.transform = `scale(${zoomVal})`;
        elements.zoomPercent.textContent = Math.round(zoomVal * 100) + '%';
    }
    elements.zoomIn.addEventListener('click', () => setZoom(zoomVal + 0.25));
    elements.zoomOut.addEventListener('click', () => setZoom(zoomVal - 0.25));
    setZoom(zoomVal);

    // Init
    applySearch();
    buildGradeTab();
    buildCompanyTab();
    
    window.addEventListener('scroll', () => {
        if(window.scrollY > 300) elements.btnTop.classList.add('visible');
        else elements.btnTop.classList.remove('visible');
    });
    elements.btnTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
});
