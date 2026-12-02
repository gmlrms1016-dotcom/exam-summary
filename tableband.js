/* =====================================================================
   tableband.js  ·  표 줄무늬 — 전 페이지 공용 (2026-12-02 사용자 요청)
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
   - 표 글자는 모두 가운데 정렬 (2026-12-02 사용자: “테이블에 글자를 모두 가운데 정렬해”)
       → 페이지 · 칸마다 적은 왼쪽 정렬보다 우선(!important) · 앞으로 새로 만드는 표도 저절로 가운데
       → 예외: 엑셀 모양 시트(.xl-sheet — 진짜 엑셀처럼 글자 왼쪽 · 숫자 오른쪽) · 칸 안 코드 블록(pre — 줄 왼쪽 맞춤이라야 들여쓰기가 보임)
   - 나중에 그려지는 표(채점 결과 · 실험실 애니메이션 · 실제시험)도 MutationObserver 로 화면에 그려지기 전에 칠함
   - theme.js 가 모든 페이지에 불러옴 · theme.js 를 안 쓰는 실험실 페이지(weeks/anim)는 직접 <script src="../../tableband.js">
   ===================================================================== */
(function () {
    "use strict";
    if (window.__tableBand) return;
    window.__tableBand = true;

    var SKIP = ".xl-sheet,[data-noband]";

    // ---- 색 (theme.js 의 다크 색 변환이 건드리지 않게 data-theme-skip) ----
    var css = document.createElement("style");
    css.id = "tableband-css";
    css.setAttribute("data-theme-skip", "");
    css.textContent =
        ":root{--tb-a:#ffffff;--tb-b:#edf0ed}" +                               // 라이트: 흰색 · 회색
        "html[data-theme=dark]{--tb-a:#232931;--tb-b:#111418}" +               // 다크: 연한 어두운색 · 진한 어두운색
        ":where(tr[data-band=a]){background-color:var(--tb-a)}" +
        ":where(tr[data-band=b]){background-color:var(--tb-b)}" +
        ".oq-gtbl tr[data-band]>td:not(.h){background:transparent}" +         // 결과 입력 칸 표(outquiz)는 칸이 카드 색으로 덮여 있어서 비움
        "table:not(.xl-sheet) :is(th,td){text-align:center!important}" +       // 표 글자 = 모두 가운데
        "table:not(.xl-sheet) :is(th,td) pre{text-align:left}";                // 칸 안 코드 블록은 줄 왼쪽 맞춤 (들여쓰기 보이게)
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
        todo.forEach(band);
    });

    function start() {
        bandAll(document);
        mo.observe(document.body || document.documentElement, { childList: true, subtree: true, characterData: true });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();

    window.tableBand = { band: band, all: bandAll };      // 필요하면 페이지에서 다시 칠하기
})();
