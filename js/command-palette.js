/* ============================================================
   LMS Workspace — Command Palette (Ctrl+K Spotlight)
   ============================================================
   Drop-in module. Include this script on any page:
   <script src="../js/command-palette.js"></script>
   
   It will automatically:
   1. Inject the HTML overlay into the page
   2. Register Ctrl+K / Cmd+K shortcut
   3. Handle search, keyboard nav, and navigation
   ============================================================ */

(function () {
    'use strict';

    // ---- Data: All searchable items ----
    const ITEMS = [
        // Pages
        { id: 'nav-home',     type: 'Navigasi',      icon: 'ph-house',                label: 'Dashboard / Home',           desc: 'Kembali ke halaman utama',         url: '../dashboard/index.html',  keywords: 'home dashboard beranda utama' },
        { id: 'nav-chat',     type: 'Navigasi',      icon: 'ph-chat-teardrop-text',   label: 'Live Chat',                  desc: 'Buka ruang obrolan kelas',         url: '../chat/index.html',       keywords: 'live chat obrolan diskusi' },
        { id: 'nav-jadwal',   type: 'Navigasi',      icon: 'ph-calendar-blank',       label: 'Jadwal Kelas',               desc: 'Lihat jadwal pelajaran mingguan',  url: '../jadwal/index.html',     keywords: 'jadwal schedule kalender tabel' },
        { id: 'nav-vault',    type: 'Navigasi',      icon: 'ph-folder-notch',         label: 'The Vault',                  desc: 'Materi, tugas, dan file',          url: '../vault/index.html',      keywords: 'vault file materi tugas upload' },
        { id: 'nav-profile',  type: 'Navigasi',      icon: 'ph-user',                 label: 'Profil & Rapor',             desc: 'Statistik, badge, leaderboard',    url: '../profile/index.html',    keywords: 'profil rapor statistik badge xp level' },
        { id: 'nav-flash',    type: 'Navigasi',      icon: 'ph-cards',                label: 'Flashcard',                  desc: 'Latihan personal swipe & MCQ',     url: '../flashcard/index.html',  keywords: 'flashcard kartu belajar latihan swipe quiz' },

        // Subjects
        { id: 'subj-bio',     type: 'Mata Pelajaran', icon: 'ph-microscope',          label: 'Biologi Lintas Minat',       desc: '12 Materi • Pak Win Ce',           url: '../chat/index.html',       keywords: 'biologi bio sel metabolisme vakuola' },
        { id: 'subj-mtk',     type: 'Mata Pelajaran', icon: 'ph-function',            label: 'Matematika Wajib',           desc: '8 Materi • Pak Hendy',             url: '../chat/index.html',       keywords: 'matematika mtk turunan fungsi hitung' },
        { id: 'subj-agama',   type: 'Mata Pelajaran', icon: 'ph-hands-praying',       label: 'Pendidikan Agama',           desc: 'Pak Yudi',                         url: '../chat/index.html',       keywords: 'agama islam puasa ibadah' },
        { id: 'subj-bind',    type: 'Mata Pelajaran', icon: 'ph-book-open',           label: 'Bahasa Indonesia',           desc: '15 Materi • Bu Ratna',             url: '../chat/index.html',       keywords: 'bahasa indonesia teks prosedur eksplanasi' },
        { id: 'subj-bing',    type: 'Mata Pelajaran', icon: 'ph-translate',           label: 'Bahasa Inggris',             desc: '10 Materi • Mr. John',             url: '../chat/index.html',       keywords: 'bahasa inggris english narrative' },
        { id: 'subj-fisika',  type: 'Mata Pelajaran', icon: 'ph-atom',                label: 'Fisika Khusus',              desc: '6 Materi • Bu Sari',               url: '../chat/index.html',       keywords: 'fisika kinematika gerak gaya' },

        // Actions
        { id: 'act-absen',    type: 'Aksi Cepat',    icon: 'ph-scan',                 label: 'Scan Absensi',               desc: 'Presensi lewat scan Wi-Fi',        url: '../chat/index.html',       keywords: 'absen hadir presensi scan' },
        { id: 'act-tugas',    type: 'Aksi Cepat',    icon: 'ph-upload-simple',        label: 'Upload Tugas',               desc: 'Kirim tugas ke guru',              url: '../vault/index.html',      keywords: 'upload kirim tugas submit' },
        { id: 'act-tanya',    type: 'Aksi Cepat',    icon: 'ph-sparkle',              label: 'Tanya AI Companion',         desc: 'Ajukan pertanyaan ke AI',          url: '../chat/index.html',       keywords: 'tanya ai pertanyaan bantuan companion' },
        { id: 'act-flash',    type: 'Aksi Cepat',    icon: 'ph-cards',                label: 'Latihan Flashcard',          desc: 'Belajar dengan kartu flash',       url: '../flashcard/index.html',  keywords: 'flashcard latihan belajar kartu' },

        // People
        { id: 'ppl-wince',    type: 'Guru',          icon: 'ph-chalkboard-teacher',   label: 'Pak Win Ce',                 desc: 'Guru Biologi Lintas Minat',        url: '../chat/index.html',       keywords: 'win ce guru biologi' },
        { id: 'ppl-hendy',    type: 'Guru',          icon: 'ph-chalkboard-teacher',   label: 'Pak Hendy',                  desc: 'Guru Matematika Wajib',            url: '../chat/index.html',       keywords: 'hendy guru matematika' },
        { id: 'ppl-ratna',    type: 'Guru',          icon: 'ph-chalkboard-teacher',   label: 'Bu Ratna',                   desc: 'Guru Bahasa Indonesia',            url: '../chat/index.html',       keywords: 'ratna guru bahasa indonesia' },

        // Files
        { id: 'file-metab',   type: 'File Terbaru',  icon: 'ph-file-pdf',             label: 'Bab 3: Metabolisme Sel.pdf', desc: 'Biologi • Diunggah hari ini',      url: '../vault/index.html',      keywords: 'metabolisme sel pdf biologi bab 3' },
        { id: 'file-vakuola', type: 'File Terbaru',  icon: 'ph-image',                label: 'Diagram Struktur Vakuola',   desc: 'Biologi • Gambar PNG',             url: '../vault/index.html',      keywords: 'vakuola diagram gambar biologi' },
    ];

    // ---- Type-to-color mapping (using inline styles for reliability) ----
    const TYPE_STYLES = {
        'Navigasi':       { bg: '#f0eaff', color: '#6b4d96' },
        'Mata Pelajaran': { bg: '#dbeafe', color: '#2563eb' },
        'Aksi Cepat':     { bg: '#fef3c7', color: '#d97706' },
        'Guru':           { bg: '#d1fae5', color: '#059669' },
        'File Terbaru':   { bg: '#fee2e2', color: '#ef4444' },
    };

    // ---- Inject HTML ----
    function injectPalette() {
        const overlay = document.createElement('div');
        overlay.id = 'cmd-palette-overlay';
        overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;display:none;';
        overlay.innerHTML = `
            <div id="cmd-backdrop" style="position:absolute;inset:0;background:rgba(0,0,0,0.5);"></div>
            <div style="position:relative;z-index:2;display:flex;align-items:flex-start;justify-content:center;padding-top:15vh;padding-left:1rem;padding-right:1rem;">
                <div id="cmd-palette" style="width:100%;max-width:32rem;background:#ffffff;border-radius:1rem;box-shadow:0 25px 60px -12px rgba(0,0,0,0.35);border:1px solid #e5e7eb;overflow:hidden;">
                    
                    <div style="display:flex;align-items:center;gap:0.75rem;padding:1rem 1.25rem;border-bottom:1px solid #f3f4f6;">
                        <i class="ph-bold ph-magnifying-glass" style="font-size:1.25rem;color:#9ca3af;flex-shrink:0;"></i>
                        <input 
                            id="cmd-input"
                            type="text"
                            placeholder="Cari halaman, mapel, guru, file..."
                            style="flex:1;font-size:0.875rem;color:#1f2937;background:transparent;outline:none;font-weight:500;border:none;font-family:inherit;"
                            autocomplete="off"
                            spellcheck="false"
                        >
                        <span style="display:inline-flex;align-items:center;padding:0.2rem 0.5rem;font-size:10px;font-weight:700;color:#9ca3af;background:#f3f4f6;border:1px solid #e5e7eb;border-radius:0.375rem;">ESC</span>
                    </div>

                    <div id="cmd-results" style="max-height:50vh;overflow-y:auto;padding:0.5rem;scrollbar-width:none;"></div>

                    <div style="display:flex;align-items:center;justify-content:space-between;padding:0.625rem 1.25rem;border-top:1px solid #f3f4f6;background:#fafafa;">
                        <div style="display:flex;align-items:center;gap:0.75rem;font-size:10px;color:#9ca3af;font-weight:500;">
                            <span style="display:flex;align-items:center;gap:0.25rem;"><kbd style="padding:0.1rem 0.4rem;background:#e5e7eb;border-radius:0.25rem;color:#6b7280;font-weight:700;font-family:inherit;">↑↓</kbd> Navigasi</span>
                            <span style="display:flex;align-items:center;gap:0.25rem;"><kbd style="padding:0.1rem 0.4rem;background:#e5e7eb;border-radius:0.25rem;color:#6b7280;font-weight:700;font-family:inherit;">↵</kbd> Buka</span>
                        </div>
                        <span style="font-size:10px;color:#d1d5db;font-weight:700;letter-spacing:0.05em;">⌘K SPOTLIGHT</span>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        // Inject minimal CSS
        const style = document.createElement('style');
        style.textContent = `
            #cmd-results::-webkit-scrollbar { display: none; }
            #cmd-palette-overlay.open { display: block !important; animation: cmdOverlayIn 0.15s ease; }
            @keyframes cmdOverlayIn { from { opacity: 0; } to { opacity: 1; } }
            .cmd-row { display: flex; align-items: center; gap: 0.75rem; padding: 0.625rem 0.75rem; border-radius: 0.75rem; cursor: pointer; border: none; background: transparent; width: 100%; text-align: left; font-family: inherit; transition: background 0.08s ease; }
            .cmd-row:hover, .cmd-row.active { background: #f0eaff; }
            .cmd-row .cmd-icon-box { width: 2.25rem; height: 2.25rem; border-radius: 0.5rem; display: flex; align-items: center; justify-content: center; font-size: 1.125rem; flex-shrink: 0; transition: transform 0.15s ease; }
            .cmd-row.active .cmd-icon-box { transform: scale(1.08); }
            .cmd-row .cmd-label { font-size: 0.875rem; font-weight: 600; color: #1f2937; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.3; }
            .cmd-row .cmd-desc { font-size: 0.6875rem; color: #9ca3af; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.3; margin-top: 0.125rem; }
            .cmd-row .cmd-arrow { font-size: 0.875rem; color: #d1d5db; opacity: 0; transition: opacity 0.15s ease; flex-shrink:0; }
            .cmd-row:hover .cmd-arrow, .cmd-row.active .cmd-arrow { opacity: 1; }
            .cmd-group-label { font-size: 10px; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 0.05em; padding: 0.75rem 0.75rem 0.375rem; }
            .cmd-highlight { background: #fef08a; color: #1f2937; border-radius: 2px; padding: 0 2px; font-weight: 700; }
            #cmd-trigger { position: fixed; z-index: 9990; right: 1rem; bottom: 5.5rem; width: 2.75rem; height: 2.75rem; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: none; cursor: pointer; transition: transform 0.15s ease, box-shadow 0.15s ease; }
            #cmd-trigger:hover { transform: scale(1.1); }
            #cmd-trigger:active { transform: scale(0.95); }
            @media (min-width: 768px) { #cmd-trigger { bottom: 1.5rem; } }
        `;
        document.head.appendChild(style);
    }

    // ---- State ----
    let isOpen = false;
    let activeIndex = 0;
    let filteredItems = [...ITEMS];

    // ---- Render Results ----
    function renderResults(query) {
        const container = document.getElementById('cmd-results');
        if (!container) return;

        const q = (query || '').toLowerCase().trim();

        if (q) {
            filteredItems = ITEMS.filter(item => {
                const searchable = (item.label + ' ' + item.desc + ' ' + item.keywords + ' ' + item.type).toLowerCase();
                return q.split(/\s+/).every(word => searchable.indexOf(word) !== -1);
            });
        } else {
            filteredItems = ITEMS.slice();
        }

        activeIndex = 0;

        if (filteredItems.length === 0) {
            container.innerHTML = '<div style="text-align:center;padding:2.5rem 1rem;">' +
                '<i class="ph-fill ph-binoculars" style="font-size:2.5rem;color:#d1d5db;display:block;margin-bottom:0.5rem;"></i>' +
                '<p style="font-size:0.875rem;font-weight:700;color:#6b7280;margin-bottom:0.25rem;">Tidak ditemukan</p>' +
                '<p style="font-size:0.75rem;color:#9ca3af;">Coba kata kunci lain</p></div>';
            return;
        }

        // Group by type
        var groups = {};
        var globalIdx = 0;
        filteredItems.forEach(function(item) {
            if (!groups[item.type]) groups[item.type] = [];
            groups[item.type].push({ item: item, gIdx: globalIdx });
            globalIdx++;
        });

        var html = '';
        var types = Object.keys(groups);
        for (var t = 0; t < types.length; t++) {
            var type = types[t];
            var items = groups[type];
            html += '<p class="cmd-group-label">' + type + '</p>';
            for (var i = 0; i < items.length; i++) {
                var entry = items[i];
                var item = entry.item;
                var idx = entry.gIdx;
                var st = TYPE_STYLES[item.type] || { bg: '#f3f4f6', color: '#6b7280' };
                var isActive = idx === activeIndex ? ' active' : '';
                html += '<button class="cmd-row' + isActive + '" data-idx="' + idx + '" onmouseenter="window.__cmdHover(' + idx + ')" onclick="window.__cmdGo(' + idx + ')">' +
                    '<div class="cmd-icon-box" style="background:' + st.bg + ';color:' + st.color + ';"><i class="ph-fill ' + item.icon + '"></i></div>' +
                    '<div style="flex:1;min-width:0;"><div class="cmd-label">' + highlightMatch(item.label, q) + '</div><div class="cmd-desc">' + escapeHtml(item.desc) + '</div></div>' +
                    '<i class="ph-bold ph-arrow-right cmd-arrow"></i></button>';
            }
        }

        container.innerHTML = html;
    }

    function escapeHtml(str) {
        return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    }

    function highlightMatch(text, query) {
        if (!query) return escapeHtml(text);
        var escaped = escapeHtml(text);
        var words = query.split(/\s+/).filter(Boolean);
        for (var w = 0; w < words.length; w++) {
            var word = words[w].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            var regex = new RegExp('(' + word + ')', 'gi');
            escaped = escaped.replace(regex, '<span class="cmd-highlight">$1</span>');
        }
        return escaped;
    }

    // ---- Global handlers ----
    window.__cmdHover = function (idx) {
        activeIndex = idx;
        var rows = document.querySelectorAll('.cmd-row');
        for (var i = 0; i < rows.length; i++) {
            rows[i].classList.toggle('active', parseInt(rows[i].dataset.idx) === idx);
        }
    };

    window.__cmdGo = function (idx) {
        var item = filteredItems[idx];
        if (item && item.url) {
            closePalette();
            window.location.href = item.url;
        }
    };

    // ---- Open / Close ----
    function openPalette() {
        if (isOpen) return;
        isOpen = true;
        var overlay = document.getElementById('cmd-palette-overlay');
        overlay.style.display = 'block';
        overlay.classList.add('open');
        var input = document.getElementById('cmd-input');
        input.value = '';
        renderResults('');
        setTimeout(function() { input.focus(); }, 50);
        document.body.style.overflow = 'hidden';
    }

    function closePalette() {
        if (!isOpen) return;
        isOpen = false;
        var overlay = document.getElementById('cmd-palette-overlay');
        overlay.style.display = 'none';
        overlay.classList.remove('open');
        document.body.style.overflow = '';
    }

    // ---- Keyboard ----
    function handleKeyDown(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            isOpen ? closePalette() : openPalette();
            return;
        }

        if (!isOpen) return;

        if (e.key === 'Escape') { e.preventDefault(); closePalette(); return; }

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeIndex = Math.min(activeIndex + 1, filteredItems.length - 1);
            window.__cmdHover(activeIndex);
            scrollActive();
            return;
        }
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeIndex = Math.max(activeIndex - 1, 0);
            window.__cmdHover(activeIndex);
            scrollActive();
            return;
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            window.__cmdGo(activeIndex);
            return;
        }
    }

    function scrollActive() {
        var el = document.querySelector('.cmd-row.active');
        if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    // ---- Init ----
    function init() {
        injectPalette();

        document.addEventListener('keydown', handleKeyDown);

        document.getElementById('cmd-backdrop').addEventListener('click', closePalette);

        document.getElementById('cmd-input').addEventListener('input', function () {
            renderResults(this.value);
        });

        // Floating trigger button
        var trigger = document.createElement('button');
        trigger.id = 'cmd-trigger';
        trigger.setAttribute('title', 'Spotlight Search (Ctrl+K)');
        trigger.style.cssText += 'background:#6b4d96;color:#fff;box-shadow:0 4px 15px rgba(107,77,150,0.4);';
        trigger.innerHTML = '<i class="ph-bold ph-magnifying-glass" style="font-size:1.25rem;"></i>';
        trigger.addEventListener('click', openPalette);
        document.body.appendChild(trigger);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
