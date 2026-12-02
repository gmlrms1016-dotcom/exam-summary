/* =====================================================================
   tableband.js  ·  표 공용 — 줄무늬 · 가운데 정렬 · 글자 크기 맞춤 · 테두리 (2026-12-02 사용자 요청)
   [줄무늬]
   - 사용자: “홍길동이 3번 출력되면 홍길동끼리는 연한 어두운색, 임꺽정은 진한 어두운색, 박찬호는 다시 연한 어두운색”
             “전공 · 교양 사이트의 모든 <table> 에 연한 · 어두운 반복 · 라이트모드도 흰색 · 회색 반복”
   - 묶음 = 첫 칸 글자가 같은 이웃 행 (첫 칸이 비었거나 위 행의 rowspan 이 덮고 있으면 앞 행과 한 묶음)
       → 묶음마다 a(연한) · b(진한)를 번갈아 칠함
       → 첫 칸이 모두 같아 묶음이 하나뿐이면 그냥 한 줄씩 번갈아 (표 전체가 한 색이 되지 않게)
         단 <table data-band-mode="group"> 은 늘 첫 칸으로만 묶음 (실험실처럼 행이 하나씩 늘어나는 표 — 중간에 색이 바뀌지 않게)
   - 색: 다크 a = 연한 어두운색 · b = 진한 어두운색 / 라이트 a = 흰색 · b = 회색 (아래 --tb-a · --tb-b)
   - 행(tr) 배경으로만 칠하고 규칙 우선순위는 0(:where) → 칸에 직접 칠한 색(실험실 강조 · 빈칸 · 인라인 색)과
     페이지가 정한 행 색(실제시험 카드 등)이 늘 이김
   - 칠하지 않는 표: 엑셀 모양 시트(.xl-sheet) · data-noband · 머리 행(th 만 있는 행 · thead · tfoot)
   - 나중에 그려지는 표(채점 결과 · 실험실 애니메이션 · 실제시험)도 MutationObserver 로 화면에 그려지기 전에 칠함
   - theme.js 가 모든 페이지에 불러옴 · theme.js 를 안 쓰는 실험실 페이지(weeks/anim)는 직접 <script src="../../tableband.js">
   [가운데 정렬]  사용자: “테이블에 글자를 모두 가운데 정렬해”
   - 페이지 · 칸마다 적은 왼쪽 정렬보다 우선(!important) · 앞으로 새로 만드는 표도 저절로 가운데
   - 예외: 엑셀 모양 시트(.xl-sheet — 진짜 엑셀처럼 글자 왼쪽 · 숫자 오른쪽) · 칸 안 코드 블록(pre — 줄 왼쪽 맞춤이라야 들여쓰기가 보임)
   [글자 크기 — 표 자리에 꽉 차게]  사용자: “테이블 크기에 맞춰서 글자를 최대로 키우고”
   - 칸 글자를 한 줄로 늘어놓은 표 폭(max-content)이 표가 놓인 자리(부모 폭)와 같아질 때까지 글자를 키움
   - 원래 크기보다 작게는 안 함(긴 설명이 있어 이미 꽉 찬 표는 그대로) · 최대 원래의 2배 · 0.5px 단위
   - 창 크기가 바뀌거나 숨어 있던 표가 보이면(탭 · 접힌 상자) 다시 맞춤(ResizeObserver) · 표 내용이 바뀌어도 다시(MutationObserver)
   - 맞추지 않는 표: 엑셀 모양 시트 · 결과 입력 표(.oq-gtbl — 칸이 입력 상자) · data-nofit · 표 안의 표
   - 칸 안 글자 크기는 px 말고 em 으로 쓸 것 (px 이면 표 글자를 키워도 그 글자만 그대로 작게 남음)
   [테두리]  사용자: “엑셀에서 모든 테두리 한 거처럼 모든 테두리를 조금 더 두껍고 진한 색으로”
   - 모든 칸에 1.5px 진한 선 (라이트 #5b655f · 다크 #737c85 · --tb-line) · 엑셀 모양 시트는 원래 엑셀 눈금 그대로
   ===================================================================== */
(function () {
    "use strict";
    if (window.__tableBand) return;
    window.__tableBand = true;

    var SKIP = ".xl-sheet,[data-noband]";

    // ---- 색 · 정렬 · 테두리 (theme.js 의 다크 색 변환이 건드리지 않게 data-theme-skip) ----
    var css = document.createElement("style");
    css.id = "tableband-css";
    css.setAttribute("data-theme-skip", "");
    css.textContent =
        ":root{--tb-a:#ffffff;--tb-b:#edf0ed;--tb-line:#5b655f}" +                 // 라이트: 흰색 · 회색 · 진한 회색 선
        "html[data-theme=dark]{--tb-a:#232931;--tb-b:#111418;--tb-line:#737c85}" + // 다크: 연한 · 진한 어두운색 · 잘 보이는 회색 선
        ":where(tr[data-band=a]){background-color:var(--tb-a)}" +
        ":where(tr[data-band=b]){background-color:var(--tb-b)}" +
        ".oq-gtbl tr[data-band]>td:not(.h){background:transparent}" +             // 결과 입력 칸 표(outquiz)는 칸이 카드 색으로 덮여 있어서 비움
        "table:not(.xl-sheet){border-collapse:collapse}" +                        // 칸 테두리가 겹치지 않고 한 줄로
        "table:not(.xl-sheet) :is(th,td){text-align:center!important;border:1.5px solid var(--tb-line)!important}" +   // 가운데 · 모든 테두리
        "table:not(.xl-sheet) :is(th,td) pre{text-align:left}";                    // 칸 안 코드 블록은 줄 왼쪽 맞춤 (들여쓰기 보이게)
    (document.head || document.documentElement).appendChild(css);

    function text(cell) { return cell ? (cell.textContent || "").replace(/\s+/g, " ").trim() : ""; }

    function isHead(tr) {
        var p = tr.parentNode, tag = p && p.tagName;
        if (tag === "THEAD" || tag === "TFOOT") return true;
        var cells = tr.cells;
        if (!cells.length) return true;
        for (var i = 0; i < cells.length; i++) {
            var c = cells[i];
            if (c.tagName !== "TH" && !(c.classList && c.classList.contains("h"))) return false;   // td.h = 결과 입력 표의 열 이름 행
        }
        return true;
    }

    function set(tr, v) {
        if (v) { if (tr.getAttribute("data-band") !== v) tr.setAttribute("data-band", v); }
        else if (tr.hasAttribute("data-band")) tr.removeAttribute("data-band");
    }

    // 머리 행 사이의 데이터 행 한 덩어리를 칠함
    function paint(rows, groupOnly) {
        if (!rows.length) return;
        var groups = [], cur = null, prev = null, cover = 0;
        rows.forEach(function (tr) {
            var first = tr.cells[0], same;
            if (cover > 0) { same = true; cover--; }                             // 위 행 첫 칸이 rowspan 으로 덮는 행
            else {
                var key = text(first);
                same = cur !== null && (key === "" || key === prev);
                if (key !== "") prev = key;
                if (first && first.rowSpan > 1) cover = first.rowSpan - 1;
            }
            if (!same) { cur = []; groups.push(cur); }
            cur.push(tr);
        });
        if (groups.length < 2 && !groupOnly) groups = rows.map(function (tr) { return [tr]; });   // 묶음이 하나뿐 → 한 줄씩
        groups.forEach(function (g, i) { g.forEach(function (tr) { set(tr, i % 2 ? "b" : "a"); }); });
    }

    function band(t) {
        if (!t || !t.rows) return;
        var off = t.closest && t.closest(SKIP);
        var groupOnly = t.getAttribute("data-band-mode") === "group", run = [];
        for (var i = 0; i < t.rows.length; i++) {
            var tr = t.rows[i];
            if (off || isHead(tr)) { set(tr, null); paint(run, groupOnly); run = []; }
            else run.push(tr);
        }
        paint(run, groupOnly);
    }

    function bandAll(root) {
        var list = (root || document).getElementsByTagName("table");
        for (var i = 0; i < list.length; i++) band(list[i]);
    }

    // ---- 글자 크기 맞춤 ----
    var FIT_SKIP = ".xl-sheet,.oq-gtbl,[data-nofit]", FIT_MAX = 2;
    var fitQ = [], fitRaf = 0;

    function px(v) { return parseFloat(v) || 0; }
    function innerW(p) { var ps = getComputedStyle(p); return p.clientWidth - px(ps.paddingLeft) - px(ps.paddingRight); }

    // 표가 놓인 자리(부모)의 폭이 바뀌면 그 안의 표를 다시 맞춤 — 높이만 바뀐 알림(글자를 키워서 생김)은 무시
    var ro = window.ResizeObserver ? new ResizeObserver(function (ents) {
        ents.forEach(function (e) {
            var p = e.target, w = Math.round(e.contentRect.width);
            if (p.__tbW === w) return;
            p.__tbW = w;
            for (var i = 0; i < p.children.length; i++) if (p.children[i].tagName === "TABLE") fitLater(p.children[i]);
        });
    }) : null;

    function fitLater(t) {
        if (fitQ.indexOf(t) < 0) fitQ.push(t);
        if (!fitRaf) fitRaf = requestAnimationFrame(function () { fitRaf = 0; var q = fitQ; fitQ = []; fit(q); });
    }
    function fitAll() {
        var list = document.getElementsByTagName("table");
        for (var i = 0; i < list.length; i++) fitLater(list[i]);
    }

    function fitOk(t) {
        var p = t.parentElement;
        return t.isConnected && p && !t.closest(FIT_SKIP) && !p.closest("td,th");
    }

    // 여러 표를 한꺼번에: 쓰기 → 읽기를 모아서 화면 계산을 몇 번만
    function fit(list) {
        list = list.filter(fitOk);
        if (!list.length) return;
        list.forEach(function (t) {
            var s = t.style;
            if (!t.__tbO) t.__tbO = { fs: s.fontSize, w: s.width, mn: s.minWidth, mx: s.maxWidth };   // 페이지가 직접 적은 값은 지키기
            s.fontSize = t.__tbO.fs; s.width = "max-content"; s.minWidth = "0"; s.maxWidth = "none";
            if (ro) ro.observe(t.parentElement);
        });
        function back(t, keepFont) {
            var s = t.style, o = t.__tbO;
            s.width = o.w; s.minWidth = o.mn; s.maxWidth = o.mx;
            if (!keepFont) s.fontSize = o.fs;
        }
        // ① 원래 글자 크기 · 한 줄 폭 · 자리 폭
        var m = list.map(function (t) {
            var p = t.parentElement, ts = getComputedStyle(t), pw = innerW(p);
            p.__tbW = Math.round(pw);
            return { t: t, f0: px(ts.fontSize), w0: t.getBoundingClientRect().width, a: pw - px(ts.marginLeft) - px(ts.marginRight) };
        }).filter(function (o) {
            var ok = o.a > 40 && o.w0 > 0 && o.f0 > 0 && o.w0 < o.a - 1;   // 숨은 표 · 이미 꽉 찬 표는 그대로
            if (!ok) back(o.t);
            return ok;
        });
        if (!m.length) return;
        // ② 글자를 2배로 했을 때의 폭 → 폭 = 고정 부분(여백 · 테두리) + 글자에 비례하는 부분
        m.forEach(function (o) { o.t.style.fontSize = o.f0 * 2 + "px"; });
        m.forEach(function (o) { o.w2 = o.t.getBoundingClientRect().width; });
        // ③ 자리 폭에 맞는 크기를 넣고 → 다시 재서 넘치면 조금씩 줄임
        m.forEach(function (o) {
            var c = (o.w2 - o.w0) / o.f0, fixed = o.w0 - c * o.f0;
            o.f = c > 0 ? Math.max(o.f0, Math.min(o.f0 * FIT_MAX, Math.floor((o.a - fixed) / c * 2) / 2)) : o.f0;
            o.t.style.fontSize = o.f + "px";
        });
        for (var k = 0; k < 4; k++) {
            var over = m.filter(function (o) { return o.f > o.f0 && o.t.getBoundingClientRect().width > o.a + 0.5; });
            if (!over.length) break;
            over.forEach(function (o) { o.f = Math.max(o.f0, Math.floor(o.f * 0.96 * 2) / 2); o.t.style.fontSize = o.f + "px"; });
        }
        m.forEach(function (o) { back(o.t, o.f >= o.f0 * 1.04); });   // 거의 그대로면 원래 크기
    }

    // ---- 나중에 바뀌는 표: 바뀐 표만 다시 칠함 (MutationObserver 는 화면을 그리기 전에 돌아서 깜빡이지 않음) ----
    var mo = new MutationObserver(function (list) {
        var todo = [];
        function add(t) { if (t && todo.indexOf(t) < 0) todo.push(t); }
        for (var i = 0; i < list.length; i++) {
            var m = list[i], tg = m.target, el = tg.nodeType === 1 ? tg : tg.parentElement;
            if (el) add(el.tagName === "TABLE" ? el : el.closest("table"));
            for (var j = 0; j < m.addedNodes.length; j++) {
                var n = m.addedNodes[j];
                if (n.nodeType !== 1) continue;
                if (n.tagName === "TABLE") add(n);
                else if (n.getElementsByTagName) {
                    var ts = n.getElementsByTagName("table");
                    for (var k = 0; k < ts.length; k++) add(ts[k]);
                }
            }
        }
        todo.forEach(function (t) { band(t); fitLater(t); });
    });

    function start() {
        bandAll(document);
        fitAll();
        mo.observe(document.body || document.documentElement, { childList: true, subtree: true, characterData: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitAll);   // 글꼴이 늦게 오면 폭이 바뀌니 한 번 더
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();

    window.tableBand = { band: band, all: bandAll, fit: function (t) { if (t) fitLater(t); else fitAll(); } };   // 필요하면 페이지에서 다시
})();
