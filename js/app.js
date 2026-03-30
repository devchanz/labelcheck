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
    
    // Ensure searchList has standard grid container wrapper
    const searchListEl = document.getElementById('brand-list-search');
    if (searchListEl) searchListEl.classList.add('brand-list-container');

    document.getElementById('theme-toggle').addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', currentTheme);
        localStorage.setItem('labelcheck-theme', currentTheme);
        document.getElementById('theme-color-meta').setAttribute('content', currentTheme === 'dark' ? '#121212' : '#FAFAFA');
    });

    // Sync Toggle Buttons UI State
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
        });
    });
    document.querySelectorAll('.toggle-grid').forEach(btn => {
        btn.addEventListener('click', () => {
            currentView = 'grid';
            localStorage.setItem('labelcheck-view', 'grid');
            mainContainer.className = 'grid-view';
            syncViewToggles();
        });
    });

    // 2. Global Refs
    const state = { query: '', grades: [], history: JSON.parse(localStorage.getItem('labelcheck-history') || '[]') };
    const elements = {
        searchInput: document.getElementById('brand-search'),
        historyRow: document.getElementById('search-history'),
        resultsCount: document.getElementById('results-count'),
        searchList: document.getElementById('brand-list-search'),
        gradeChips: document.querySelectorAll('.grade-chip'),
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
        // Task 2 Zoom/Tooltip Elements
        zoomIn: document.getElementById('zoom-in'),
        zoomOut: document.getElementById('zoom-out'),
        zoomPercent: document.getElementById('zoom-percent'),
        tierTooltip: document.getElementById('tier-tooltip')
    };
    if (elements.searchList) elements.searchList.classList.add('brand-list-container');

    const gradeColors = { S: 'var(--grade-s)', A: 'var(--grade-a)', B: 'var(--grade-b)', C: 'var(--grade-c)', D: 'var(--grade-d)' };
    const COMPANIES = ['삼성물산 패션부문', '한섬', 'LF', '신세계인터내셔날', '코오롱FnC', 'F&F', '이랜드', '세정', '대현'];
    const GRADES = ['S', 'A', 'B', 'C', 'D'];

    // 3. Tab Navigation Map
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

    // 3.5 Tier Chart Navigation
    elements.btnTierChart.addEventListener('click', () => {
        elements.navBtns.forEach(b => b.classList.remove('active'));
        elements.views.forEach(v => v.classList.remove('active'));
        elements.viewTierChart.classList.add('active');
        document.getElementById('tier-date').textContent = new Date().toLocaleDateString('ko-KR');
        renderTierChart();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    elements.btnBackTier.addEventListener('click', () => {
        elements.navBtns[0].click(); // Return to search
    });
    elements.btnPrintTier.addEventListener('click', () => {
        window.print();
    });

    // 4. Bottom Sheet Implementation
    function openBottomSheet(b) {
        const subs = b.sub_lines || [];
        const riskText = b.risk_materials && b.risk_materials.length ? b.risk_materials.join(', ') : '해당없음';
        
        elements.sheetContent.innerHTML = `
            <div class="sheet-header">
                <div class="sheet-logo"><img src="${b.logo_url}" onerror="this.src='${b.logo_svg}'" alt="${b.name_en}"></div>
                <div class="sheet-title-info">
                    <div class="en">${b.name_en}</div>
                    <div class="ko">${b.name_ko}</div>
                </div>
                <div class="sheet-grade-badge" style="background:${gradeColors[b.grade]}">${b.grade}</div>
            </div>
            <div class="sheet-divider"></div>
            <div class="brand-details" style="display:block; padding:0; border:none;">
                <div class="detail-row"><span class="detail-label">라인업 / 라벨 / 타겟</span><span class="detail-value">${subs.join(', ') || '-'}</span></div>
                <div class="detail-row"><span class="detail-label">소속 기업</span><span class="detail-value">${b.parent_company}</span></div>
                <div class="detail-row"><span class="detail-label">주의소재</span><span class="detail-value" style="color:var(--grade-s)">${riskText}</span></div>
                <div class="detail-row" style="margin-top:16px;">
                    <div class="wash-wrap" style="background:${gradeColors[b.grade]}15; color:${gradeColors[b.grade]};">
                        <i data-lucide="info" style="width:14px;height:14px;"></i> ${b.wash_label}
                    </div>
                </div>
                ${b.notes ? `<div class="detail-row" style="padding-top:12px; border-top:1px dashed var(--border); font-size:12px"><em>"${b.notes}"</em></div>` : ''}
                <a href="${b.shop_url}" target="_blank" rel="noopener" class="shop-link-btn" style="background:${gradeColors[b.grade]}">
                    🔗 공식몰에서 상품 조회
                </a>
            </div>
        `;
        lucide.createIcons();
        
        elements.backdrop.classList.add('open');
        elements.bottomSheet.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeBottomSheet() {
        elements.backdrop.classList.remove('open');
        elements.bottomSheet.classList.remove('open');
        document.body.style.overflow = '';
    }

    elements.backdrop.addEventListener('click', closeBottomSheet);
    elements.btnCloseSheet.addEventListener('click', closeBottomSheet);
    if(elements.dragHandle) {
        let startY;
        elements.dragHandle.addEventListener('touchstart', e => startY = e.touches[0].clientY);
        elements.dragHandle.addEventListener('touchmove', e => {
            if (e.touches[0].clientY - startY > 50) closeBottomSheet();
        });
    }

    // Replace getDetailsHTML with new controller flow
    // getDetailsHTML is removed
    function renderCardHTML(b) {
        const subs = b.sub_lines || [];
        const visibleSub = subs.slice(0, 3).map(str => `<span class="sub-chip">${str}</span>`).join('');
        const overflow = subs.length > 3 ? `<span class="sub-chip" style="background:var(--surface); border:1px solid var(--border)">+${subs.length - 3}</span>` : '';

        return `
        <article class="brand-item" data-bid="${b.id}">
            <div class="brand-card">
                <div class="logo-container">
                    <div class="brand-logo-wrap ${currentView}">
                        <img src="${b.logo_url}" class="brand-logo"
                             onerror="this.src='${b.logo_svg}'; this.onerror=function(){this.closest('.brand-logo-wrap').style.display='none'; this.closest('.logo-container').querySelector('.avatar-fallback').style.display='flex'}"
                             alt="${b.name_en}" loading="lazy">
                    </div>
                    <div class="avatar-fallback" style="display:none; width:100%; height:100%; background:${gradeColors[b.grade]}; color:#fff; align-items:center; justify-content:center; font-weight:800; font-size:20px; border-radius: var(--radius-sm);">
                        ${b.name_en.charAt(0).toUpperCase()}
                    </div>
                </div>
                
                <div class="card-text-block">
                    <div class="card-name-en">${b.name_en}</div>
                    <div class="card-name-ko"><span class="ko-txt">${b.name_ko}</span><span class="ko-comp" style="display:var(--comp-display, inline)"> · ${b.parent_company}</span></div>
                    <div class="card-sublines">${visibleSub}${overflow}</div>
                </div>
                
                <div class="grade-badge-card" style="background:${gradeColors[b.grade]}">${b.grade}</div>
                <div class="card-interact-icon"><i data-lucide="chevron-right" width="14" height="14"></i> 상세</div>
            </div>
        </article>
        `;
    }

    function bindCardEvents(container) {
        container.querySelectorAll('.brand-card').forEach(card => {
            card.addEventListener('click', () => {
                const b = BRANDS.find(x => x.id === card.closest('.brand-item').getAttribute('data-bid'));
                if (b) openBottomSheet(b);
            });
        });
        lucide.createIcons();
    }

    // 5. Search Engine Interaction
    function applySearch() {
        let res = SearchEngine.filterBrands(BRANDS, state.query, state.grades);
        res = SearchEngine.sortDefault(res);
        elements.resultsCount.textContent = `검색결과: ${res.length}건`;
        
        if (res.length === 0) {
            elements.searchList.innerHTML = `<div class="empty-state"><i data-lucide="search-x" style="width:48px;height:48px; opacity:0.3; margin-bottom:12px;"></i><h3>검색 결과가 없습니다.</h3></div>`;
            lucide.createIcons();
            return;
        }

        elements.searchList.innerHTML = res.map(renderCardHTML).join('');
        bindCardEvents(elements.searchList);
    }

    // History logic
    function renderHistory() {
        if (!state.history.length) { elements.historyRow.style.display = 'none'; return; }
        elements.historyRow.innerHTML = state.history.map((t, i) => `<div class="history-chip" data-term="${t}" style="cursor:pointer;"><i data-lucide="clock" style="width:14px;"></i> ${t} <i data-lucide="x" class="chip-rm" data-idx="${i}"></i></div>`).join('');
        lucide.createIcons();

        document.querySelectorAll('.history-chip').forEach(c => {
            c.addEventListener('click', (e) => {
                if(e.target.closest('.chip-rm')) return;
                elements.searchInput.value = c.getAttribute('data-term');
                elements.historyRow.style.display = 'none';
                state.query = elements.searchInput.value;
                applySearch();
            });
        });
        document.querySelectorAll('.chip-rm').forEach(btn => {
            btn.addEventListener('click', (e) => {
                state.history.splice(e.target.closest('.chip-rm').getAttribute('data-idx'), 1);
                localStorage.setItem('labelcheck-history', JSON.stringify(state.history));
                renderHistory();
            });
        });
    }

    elements.searchInput.addEventListener('focus', () => {
        if (!elements.searchInput.value && state.history.length) elements.historyRow.style.display = 'flex';
    });
    let debounceTimer;
    elements.searchInput.addEventListener('input', (e) => {
        elements.historyRow.style.display = 'none';
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            state.query = e.target.value.trim();
            applySearch();
        }, 200);
    });
    elements.searchInput.addEventListener('keydown', (e) => {
        if(e.key === 'Enter' && state.query) {
            state.history = state.history.filter(h => h !== state.query);
            state.history.unshift(state.query);
            if(state.history.length > 10) state.history.pop();
            localStorage.setItem('labelcheck-history', JSON.stringify(state.history));
            renderHistory();
        }
    });

    elements.gradeChips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('active');
            state.grades = Array.from(elements.gradeChips).filter(c => c.classList.contains('active')).map(c => c.getAttribute('data-grade'));
            applySearch();
        });
    });

    // 6. Build Grade Tab
    function buildGradeTab() {
        let html = '';
        GRADES.forEach(g => {
            let list = BRANDS.filter(b => b.grade === g);
            list = SearchEngine.sortAlphabetical(list);
            const isExpanded = (g === 'S'); // Default S to expanded
            html += `
            <div class="grade-section">
                <div class="section-header" onclick="toggleSection(this)" data-grade="${g}">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span class="grade-badge-card" style="position:static; background:${gradeColors[g]}">${g}</span>
                        <span style="font-weight:700;">${list.length}</span>
                    </div>
                    <span class="chevron" style="font-size:14px; color:var(--text-sec)">${isExpanded ? '▲' : '▼'}</span>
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

    // 7. Build Company Tab
    function buildCompanyTab() {
        let html = '';
        COMPANIES.forEach((comp, idx) => {
            let list = BRANDS.filter(b => b.parent_company === comp);
            list = SearchEngine.sortDefault(list);
            let totalS = list.filter(b=>b.grade==='S').length;
            const isExpanded = (idx === 0); // Default first company to expanded
            html += `
            <div class="grade-section">
                <div class="section-header" onclick="toggleSection(this)">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span style="font-weight:700;">${comp}</span>
                        <span style="font-size:12px; color:var(--text-sec); font-weight:500;">(${list.length})</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                        ${totalS > 0 ? `<span style="font-size:11px; background:var(--grade-s); padding:2px 6px; border-radius:4px; color:#fff">S ${totalS}</span>` : ''}
                        <span class="chevron" style="font-size:14px; color:var(--text-sec)">${isExpanded ? '▲' : '▼'}</span>
                    </div>
                </div>
                <div class="section-content" style="display:${isExpanded ? '' : 'none'}">
                    <div class="brand-list-container">
                        ${list.map(renderCardHTML).join('')}
                    </div>
                </div>
            </div>`;
        });
        
        let others = BRANDS.filter(b => !COMPANIES.includes(b.parent_company));
        if (others.length) {
            others = SearchEngine.sortDefault(others);
            html += `
            <div class="grade-section">
                <div class="section-header" onclick="toggleSection(this)">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span style="font-weight:700;">기타 독립브랜드</span><span style="font-size:12px; color:var(--text-sec); font-weight:500;">(${others.length})</span>
                    </div>
                    <span class="chevron" style="font-size:14px; color:var(--text-sec)">▼</span>
                </div>
                <div class="section-content" style="display:none">
                    <div class="brand-list-container">
                        ${others.map(renderCardHTML).join('')}
                    </div>
                </div>
            </div>`;
        }

        elements.companyList.innerHTML = html;
        bindCardEvents(elements.companyList);
    }

    // Legacy - not used anymore now that we're using onclick="toggleSection(this)" natively
    function bindAccordions(container) {
        // preserved gracefully as empty operation
    }

    // 8. Tier Chart Builder
    function buildPyramidHTML(list) {
        let html = '';
        GRADES.forEach(g => {
            const tierBrands = list.filter(b => b.grade === g);
            if (tierBrands.length === 0) return;
            let bgColor = gradeColors[g];
            if(document.body.getAttribute('data-theme')==='dark'){
                if(g==='C') bgColor="#533483"; 
                if(g==='B') bgColor="#0f3460";
            }
            html += `
            <div class="tier-row" data-t="${g}">
                <div class="tier-header-bar" style="background:${bgColor}"><span>${g}</span><span>${g} — ${tierBrands.length}개</span></div>
                <div class="tier-items">
                    ${tierBrands.map(b => `<div class="tier-brand-tile" data-brand-id="${b.id}" onmouseover="showTooltip(event)" onmouseout="hideTooltip()" onclick="showTooltip(event)"><div class="img-wrap"><img src="${b.logo_url}" onerror="this.src='${b.logo_svg}'"></div><span>${b.name_en}</span></div>`).join('')}
                </div>
            </div>`;
        });
        return html;
    }

    function renderTierChart() {
        if (elements.tierChartContent.children.length === 0) {
            let overallHTML = `
            <div style="margin-bottom:32px;">
                <h3 style="margin-bottom:12px; font-size:16px; font-weight:700; color:var(--text);border-bottom:2px solid var(--border);padding-bottom:8px;">전체 브랜드 티어표</h3>
                <div class="overall-pyramid">${buildPyramidHTML(BRANDS)}</div>
            </div>`;
            
            COMPANIES.forEach(comp => {
                let list = BRANDS.filter(b => b.parent_company === comp);
                if (list.length) {
                    overallHTML += `
                    <div class="grade-section" style="margin-bottom:16px;">
                        <div class="section-header" onclick="toggleSection(this)">
                            <div><span style="font-weight:700;">${comp}</span><span style="font-size:12px;color:var(--text-sec);margin-left:8px;">(${list.length})</span></div>
                            <span class="chevron">▼</span>
                        </div>
                        <div class="section-content" style="display:none; padding-top:16px;">
                            ${buildPyramidHTML(list)}
                        </div>
                    </div>`;
                }
            });
            elements.tierChartContent.innerHTML = overallHTML;
        }
    }

    // Init Logic
    setTimeout(() => {
        applySearch();
        renderHistory();
        buildGradeTab();
        buildCompanyTab();
        bindAccordions(elements.gradeList);
        bindAccordions(elements.companyList);
    }, 50);

    // Task 2b: Zoom Controller
    let currentZoom = parseFloat(localStorage.getItem('labelcheck-tier-zoom') || '1.0');
    function updateZoom(newZ) {
        currentZoom = Math.max(0.75, Math.min(1.5, newZ));
        localStorage.setItem('labelcheck-tier-zoom', currentZoom);
        elements.tierChartContent.style.transform = `scale(${currentZoom})`;
        elements.zoomPercent.textContent = Math.round(currentZoom * 100) + '%';
        // Adjust chart content margin to compensate for scale vertical shrinkage if needed
        elements.tierChartContent.style.marginBottom = (currentZoom < 1 ? - (1-currentZoom)*50 : 0) + '%';
    }
    updateZoom(currentZoom);

    elements.zoomIn.addEventListener('click', () => updateZoom(currentZoom + 0.25));
    elements.zoomOut.addEventListener('click', () => updateZoom(currentZoom - 0.25));

    // Global Scroll Top
    window.addEventListener('scroll', () => {
        if(window.scrollY > 300) elements.btnTop.classList.add('visible');
        else elements.btnTop.classList.remove('visible');
    });
    elements.btnTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

    // Initial tooltips for mobile (tap to dismiss elsewhere)
    document.addEventListener('touchstart', (e) => {
        if (!e.target.closest('.tier-brand-tile') && elements.tierTooltip.style.display === 'block') {
            hideTooltip();
        }
    });
    
});
