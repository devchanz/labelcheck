/**
 * [LabelCheck] v2.3 - Simplified App Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Storage & Init
    let currentTheme = localStorage.getItem('labelcheck-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.body.setAttribute('data-theme', currentTheme);
    document.getElementById('theme-color-meta').setAttribute('content', currentTheme === 'dark' ? '#121212' : '#FAFAFA');

    let currentView = localStorage.getItem('labelcheck-view') || 'list';
    const mainContainer = document.getElementById('main-container');
    mainContainer.className = currentView === 'list' ? 'list-view' : 'grid-view';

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
        gradeList: document.getElementById('brand-list-grade'),
        companyList: document.getElementById('brand-list-company'),
        navBtns: document.querySelectorAll('.nav-btn'),
        views: document.querySelectorAll('.view-section'),
        gradeChips: document.querySelectorAll('.grade-chip'),
        btnTop: document.getElementById('btn-top')
    };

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

    // 4. Component Builders
    function getDetailsHTML(b) {
        const subs = b.sub_lines || [];
        const riskText = b.risk_materials && b.risk_materials.length ? b.risk_materials.join(', ') : '해당없음';
        return `
            <div class="brand-details">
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
    }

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
            </div>
        </article>
        `;
    }

    function bindCardEvents(container) {
        container.querySelectorAll('.brand-card').forEach(card => {
            card.addEventListener('click', () => {
                const parent = card.closest('.brand-item');
                const wasExpanded = parent.classList.contains('expanded');
                
                // Clean up any previously expanded items
                const accList = parent.closest('.brand-list-container');
                if (accList) {
                    accList.querySelectorAll('.brand-item.expanded').forEach(item => {
                        item.classList.remove('expanded');
                        const cardEl = item.querySelector('.brand-card');
                        if (cardEl) {
                            cardEl.style.height = "";
                            cardEl.classList.remove('expanded');
                        }
                        const det = item.querySelector('.brand-details');
                        if (det) det.remove();
                    });
                }
                
                if (!wasExpanded) {
                    parent.classList.add('expanded');
                    card.style.height = "auto";
                    card.classList.add('expanded');
                    const b = BRANDS.find(x => x.id === parent.getAttribute('data-bid'));
                    if (b) {
                        parent.insertAdjacentHTML('beforeend', getDetailsHTML(b));
                        lucide.createIcons();
                    }
                } else {
                    parent.classList.remove('expanded');
                    card.style.height = "";
                    card.classList.remove('expanded');
                    const det = parent.querySelector('.brand-details');
                    if (det) det.remove();
                }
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
            html += `
            <div class="acc-section expanded">
                <div class="acc-header">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span class="grade-badge-card" style="position:static; background:${gradeColors[g]}">${g}</span>
                        <span>${list.length}</span>
                    </div>
                    <i data-lucide="chevron-down" class="acc-icon" style="transition:0.3s; transform:rotate(180deg)"></i>
                </div>
                <div class="acc-content brand-list-container" style="padding:16px 0">
                    ${list.map(renderCardHTML).join('')}
                </div>
            </div>`;
        });
        elements.gradeList.innerHTML = html;
        bindCardEvents(elements.gradeList);
    }

    // 7. Build Company Tab
    function buildCompanyTab() {
        let html = '';
        COMPANIES.forEach(comp => {
            let list = BRANDS.filter(b => b.parent_company === comp);
            list = SearchEngine.sortDefault(list);
            let totalS = list.filter(b=>b.grade==='S').length;
            html += `
            <div class="acc-section">
                <div class="acc-header">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span>${comp}</span>
                        <span style="font-size:12px; color:var(--text-sec); font-weight:500;">(${list.length})</span>
                    </div>
                    <div style="display:flex;align-items:center;gap:8px;">
                        ${totalS > 0 ? `<span style="font-size:11px; background:var(--grade-s); padding:2px 6px; border-radius:4px; color:#fff">S ${totalS}</span>` : ''}
                        <i data-lucide="chevron-down" class="acc-icon" style="transition:0.3s;"></i>
                    </div>
                </div>
                <div class="acc-content brand-list-container" style="padding:16px 0">
                    ${list.map(renderCardHTML).join('')}
                </div>
            </div>`;
        });
        
        let others = BRANDS.filter(b => !COMPANIES.includes(b.parent_company));
        if (others.length) {
            others = SearchEngine.sortDefault(others);
            html += `
            <div class="acc-section">
                <div class="acc-header">
                    <div style="display:flex;align-items:center;gap:8px">
                        <span>기타 독립브랜드</span><span style="font-size:12px; color:var(--text-sec); font-weight:500;">(${others.length})</span>
                    </div>
                    <i data-lucide="chevron-down" class="acc-icon" style="transition:0.3s;"></i>
                </div>
                <div class="acc-content brand-list-container" style="padding:16px 0">
                    ${others.map(renderCardHTML).join('')}
                </div>
            </div>`;
        }

        elements.companyList.innerHTML = html;
        bindCardEvents(elements.companyList);
    }

    function bindAccordions(container) {
        container.querySelectorAll('.acc-header').forEach(hdr => {
            hdr.addEventListener('click', () => {
                const sec = hdr.closest('.acc-section');
                sec.classList.toggle('expanded');
                const icon = hdr.querySelector('.acc-icon');
                icon.style.transform = sec.classList.contains('expanded') ? 'rotate(180deg)' : 'rotate(0deg)';
            });
        });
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

    // Global Scroll Top
    window.addEventListener('scroll', () => {
        if(window.scrollY > 300) elements.btnTop.classList.add('visible');
        else elements.btnTop.classList.remove('visible');
    });
    elements.btnTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
    
});
