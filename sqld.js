/* SQLD 페이지 — 시험 카운트다운 · 점수 · 실전 모드(90분) (2026-12-23 · scripts/build_sqld.py 가 만드는 페이지에서만)
   - 연습 모드 = quiz.js 가 누르는 즉시 채점 · 실전 모드 = 고르기만 하고 제출할 때 한꺼번에 채점(틀린 문제는 오답노트로)
   - 고른 답과 시작 시각은 이 기기에만 저장 → 새로 고쳐도 이어서
   - 푼 기록 "sqld:done" = { "63-29": 1 맞힘 | 0 틀림 } → 첫 화면의 막대 · 오늘의 10문제 · 이어서 풀기 (이 기기에만)
   - 오늘의 문제 = 처음 푼 날("sqld:start")이 1일째 · 옛 회차 → 새 회차 · 시험 전날에 끝나게 하루 몇 묶음(10문제)인지 자동 · 회차 페이지 ?from=21 이면 21 ~ 30번만 보임 */
(function () {
    "use strict";
    var EXAM = new Date("2027-03-13T10:00:00").getTime(), LIMIT = 90 * 60000;
    var SHIFT = (function () { var m = /[?&]now=([^&#]+)/.exec(location.search), t = m && new Date(decodeURIComponent(m[1])).getTime(); return t ? t - Date.now() : 0; })();   // ?now=2027-03-12T09:00 미리보기
    function now() { return Date.now() + SHIFT; }
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function $(id) { return document.getElementById(id); }
    function parts(ms) { var s = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60]; }

    /* ── 카운트다운 ── */
    function seg(n, l) { return '<div class="seg"><span class="seg-n">' + n + '</span><span class="seg-l">' + l + "</span></div>"; }
    function tick() {
        var d = EXAM - now(), p = parts(d), h = $("sq-clock");
        [].forEach.call(document.querySelectorAll("[data-dday]"), function (e) { e.textContent = d > 0 ? (p[0] ? "D-" + p[0] : pad(p[1]) + ":" + pad(p[2]) + ":" + pad(p[3])) : "시험이 끝났어요"; });
        if (h) {
            h.innerHTML = d > 0 ? seg(p[0], "일") + seg(pad(p[1]), "시간") + seg(pad(p[2]), "분") + seg(pad(p[3]), "초") : '<div class="hero-done" style="font-size:24px;font-weight:800;padding:10px 0 4px">' + (d > -LIMIT ? "지금 시험 중! 파이팅" : "수고했어요!") + "</div>";
        }
        if (T) clock();
    }

    /* ── 푼 기록 ── */
    var DK = "sqld:done", D = {}; try { D = JSON.parse(localStorage.getItem(DK) || "{}") || {}; } catch (e) { D = {}; }
    function each(sel, f) { [].forEach.call(document.querySelectorAll(sel), f); }
    function hub() {
        var el = $("sq-map"); if (!el) return;
        var M = JSON.parse(el.textContent), all = [], rs = Object.keys(M.rounds).sort(function (a, b) { return a - b; });
        rs.forEach(function (r) { for (var n = 1; n <= M.rounds[r]; n++) all.push(r + "-" + n); });
        function stat(ids) { var d = 0, ok = 0; ids.forEach(function (k) { if (k in D) { d++; ok += D[k]; } }); return { n: ids.length, d: d, ok: ok }; }
        function fill(k, s) { each('[data-prog="' + k + '"] i', function (e) { e.style.width = (s.n ? s.d / s.n * 100 : 0) + "%"; }); return s; }
        var a = fill("all", stat(all)); $("td-all").textContent = a.d + " / " + a.n + "문제" + (a.d ? " · 맞힌 비율 " + Math.round(a.ok / a.d * 100) + "%" : "");
        rs.forEach(function (r) { fill("r" + r, stat(all.filter(function (k) { return k.indexOf(r + "-") === 0; }))); });
        Object.keys(M.topics).forEach(function (t) { var s = fill("t-" + t, stat(M.topics[t])); each('[data-pct="t-' + t + '"]', function (e) { e.textContent = s.d ? "· " + Math.round(s.ok / s.d * 100) + "%" : ""; }); });
        // 계획 = 처음 한 문제를 푼 날이 1일째 · 시험 전날까지 남은 날로 나눠 하루 몇 문제인지 (10문제 한 묶음)
        function d0(t) { t = new Date(t); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
        function gap(a, b) { return Math.round((b - a) / 864e5); }
        var SK = "sqld:start", st = localStorage.getItem(SK), today = d0(now()), eve = d0(EXAM - 864e5);
        if (!st && a.d) { st = today.getFullYear() + "-" + pad(today.getMonth() + 1) + "-" + pad(today.getDate()); try { localStorage.setItem(SK, st); } catch (e) { } }
        if (st && !a.d) { localStorage.removeItem(SK); st = null; }
        var from = st ? d0(st + "T00:00:00") : today, day = Math.max(0, gap(from, today)), days = Math.max(1, gap(from, eve) + 1), SN = Math.ceil(all.length / 10), lo = Math.floor(day * SN / days), hi = Math.floor((day + 1) * SN / days), avg = Math.round(all.length / days);
        var sets = []; for (var z = 0; z < SN; z++) sets.push(all.slice(z * 10, z * 10 + 10));
        function no(k) { return k.split("-"); }
        var mine = day < days ? sets.slice(lo, Math.max(hi, lo + 1)) : [], left = mine.filter(function (p) { return stat(p).d < p.length; }), part = left[0] || mine[mine.length - 1];
        var next = all.filter(function (k) { return !(k in D); })[0], late = all.slice(0, lo * 10).filter(function (k) { return !(k in D); }).length;
        if (part) {
            var p = no(part[0]), s = stat(part); $("td-go").href = "sqld/" + p[0] + "회.html?from=" + p[1]; $("td-go").firstChild.nodeValue = "오늘의 " + mine.length * 10 + "문제";
            $("td-sub").textContent = p[0] + "회 " + p[1] + " ~ " + no(part[part.length - 1])[1] + "번 · " + (st ? (day + 1) + "일째 / " + days + "일" + (left.length ? (mine.length > 1 ? " · 오늘 " + (mine.length - left.length) + " / " + mine.length + "묶음" : s.d ? " · " + s.d + "개 풀었음" : "") : " · 오늘 것 끝!") : "풀면 1일째");
            $("td-text").innerHTML = st ? "하루 " + avg + "문제쯤이면 시험 <b>전날</b>에 끝나요." : "처음 한 문제를 푼 날이 <b>1일째</b>예요. 오늘 시작하면 하루 <b>" + avg + "문제</b>쯤이면 시험 전날에 끝나요.";
        } else { $("td-go").href = "오답노트.html"; $("td-sub").textContent = "계획한 문제를 다 지났어요 · 오답노트 복습"; }
        if (next) { var q = no(next); $("td-next").href = "sqld/" + q[0] + "회.html#q" + q[1]; $("td-nsub").textContent = q[0] + "회 " + q[1] + "번부터"; } else { $("td-next").href = "오답노트.html"; $("td-nsub").textContent = "모두 풀었어요! 오답노트로"; }
        if (late && st) $("td-text").innerHTML = "어제까지 풀 문제 가운데 <b>" + late + "개</b>가 남았어요. ‘이어서 풀기’로 채우면 돼요.";
    }

    /* ── 회차 · 주제 페이지 ── */
    var bar = $("sbar"), T = null;
    if (!bar) { hub(); tick(); setInterval(tick, 1000); window.addEventListener("pageshow", function (e) { if (e.persisted) location.reload(); }); return; }
    var Q = [].slice.call(document.querySelectorAll(".mcq")), KEY = "sqld:" + bar.dataset.round;
    function key(q) { var k = q.id.slice(1); return k.indexOf("-") > 0 ? k : bar.dataset.round + "-" + k; }
    function keep(q) { if (!q.classList.contains("answered")) return; try { D = JSON.parse(localStorage.getItem(DK) || "{}") || {}; D[key(q)] = right(q) ? 1 : 0; localStorage.setItem(DK, JSON.stringify(D)); if (!localStorage.getItem("sqld:start")) { var n = new Date(now()); localStorage.setItem("sqld:start", n.getFullYear() + "-" + pad(n.getMonth() + 1) + "-" + pad(n.getDate())); } } catch (e) { } }
    function right(q) { return q.classList.contains("answered") && !q.querySelector(".opt.wrong") && !q.dataset.skip; }
    function count(p) { var a = Q.filter(function (q) { return !p || q.dataset.part === p; }); return { n: a.length, done: a.filter(function (q) { return q.classList.contains("answered"); }).length, ok: a.filter(right).length }; }
    function score() { if (T) { var k = Object.keys(T.pick).length; $("sb-score").textContent = "고른 문제 " + k + " / " + Q.length; } else { var c = count(); $("sb-score").textContent = c.done ? "맞힘 " + c.ok + " / 푼 문제 " + c.done : ""; } }
    if (!$("sb-go")) {                                                     // 주제별 모아 풀기 — 누르면 바로 채점 · 안 푼 문제만 보기
        var only = false, bt = $("sb-left");
        document.addEventListener("click", function (e) { var o = e.target.closest && e.target.closest(".mcq .opt"); if (o) setTimeout(function () { keep(o.closest(".mcq")); score(); }, 0); });
        bt.onclick = function () { only = !only; var n = 0; Q.forEach(function (q) { var h = only && key(q) in D; q.style.display = h ? "none" : ""; n += !h; }); bt.textContent = only ? "모두 보기" : "안 푼 문제만"; $("sb-mode").textContent = only ? (n ? "안 푼 문제 " + n + "개" : "이 주제는 다 풀었어요!") : "✍️ 누르면 바로 채점"; };
        tick(); setInterval(tick, 1000); return;
    }
    var FROM = +((/[?&]from=(\d+)/.exec(location.search) || [])[1] || 0);     // 오늘의 10문제 — 그 10개만 남기기
    if (FROM) {
        Q = Q.filter(function (q) { var n = +q.id.slice(1), y = n >= FROM && n < FROM + 10; if (!y) q.style.display = "none"; return y; });
        ["part1", "part2"].forEach(function (p) { var s = $(p); if (s && !Q.some(function (q) { return s.contains(q); })) s.style.display = "none"; });
    }
    function ten() {
        if (!FROM || $("sb-res").innerHTML || !Q.length || !Q.every(function (q) { return q.classList.contains("answered"); })) return;
        var c = count(); $("sb-res").innerHTML = '<div class="res ok"><h3>📅 오늘의 10문제 끝 — ' + c.ok + "개 맞힘</h3><p>" + (c.ok === c.n ? "모두 맞혔어요!" : "틀린 " + (c.n - c.ok) + "개는 <a href=\"../오답노트.html\">📕 오답노트</a>에 담겼어요.") + ' <a href="../SQLD.html">SQLD 첫 화면으로 →</a></p></div>'; $("sb-res").scrollIntoView({ block: "center", behavior: "smooth" });
    }
    function store() { try { T ? localStorage.setItem(KEY, JSON.stringify(T)) : localStorage.removeItem(KEY); } catch (e) { } }
    function paint() { Q.forEach(function (q) { [].forEach.call(q.querySelectorAll(".opt"), function (o) { o.classList.toggle("pick", !!T && T.pick[q.id] === o.dataset.opt); }); }); }
    function ui() { $("sb-time").hidden = !T; $("sb-end").hidden = !T; $("sb-go").hidden = !!T || !!FROM; if (FROM) $("sb-mode").innerHTML = "📅 오늘의 10문제 · " + FROM + " ~ " + (FROM + 9) + '번 <a href="' + location.pathname + '" style="margin-left:6px;color:var(--main)">50문제 모두 보기</a>'; else $("sb-mode").textContent = T ? "⏱️ 실전 모드" : "✍️ 연습 모드 — 누르면 바로 채점"; score(); }
    function clock() { var left = LIMIT - (Date.now() - T.start), p = parts(left); $("sb-time").textContent = pad(p[1] * 60 + p[2]) + ":" + pad(p[3]); $("sb-time").style.color = left < 600000 ? "#d64545" : ""; if (left <= 0) end(true); }
    function reset() { Q.forEach(function (q) { q.classList.remove("answered"); delete q.dataset.skip; [].forEach.call(q.querySelectorAll(".opt"), function (o) { o.classList.remove("correct", "wrong", "pick"); }); var e = q.querySelector(".mcq-exp"); if (e) e.style.display = "none"; }); $("sb-res").innerHTML = ""; }
    function start() { reset(); T = { start: Date.now(), pick: {} }; store(); ui(); clock(); $("part1").scrollIntoView({ block: "start" }); }
    function end(auto) {
        var left = Q.filter(function (q) { return !T.pick[q.id]; }).length;
        if (!auto && left && !confirm("아직 안 고른 문제가 " + left + "개 있어요. 그래도 제출할까요?")) return;
        var pick = T.pick, used = Math.min(LIMIT, Date.now() - T.start); T = null; store(); paint();
        Q.forEach(function (q) { var o = pick[q.id] && q.querySelector('.opt[data-opt="' + pick[q.id] + '"]'); if (o) o.click(); else { q.dataset.skip = "1"; q.classList.add("answered"); var c = q.querySelector('.opt[data-opt="' + q.dataset.correct + '"]'); if (c) c.classList.add("correct"); var e = q.querySelector(".mcq-exp"); if (e) e.style.display = "block"; } setTimeout(function () { keep(q); }, 0); });
        var a = count("1"), b = count("2"), s = (a.ok + b.ok) * 2, f1 = a.ok < a.n * .4, f2 = b.ok < b.n * .4, ok = s >= 60 && !f1 && !f2, m = parts(used);
        $("sb-res").innerHTML = '<div class="res ' + (ok ? "ok" : "no") + '"><h3>' + (ok ? "🎉 합격이에요 — " : "아직이에요 — ") + s + "점</h3><p>1과목 " + a.ok + " / " + a.n + (f1 ? " <b>(과락 · 4문제 이상 필요)</b>" : "") + " · 2과목 " + b.ok + " / " + b.n + (f2 ? " <b>(과락 · 16문제 이상 필요)</b>" : "") + "</p><p>걸린 시간 " + (m[1] * 60 + m[2]) + "분 " + m[3] + "초 · 틀린 문제는 <a href=\"../오답노트.html\">📕 오답노트</a>에 담겼어요. 아래로 내리면 문제마다 해설이 있어요.</p></div>";
        ui(); $("sb-res").scrollIntoView({ block: "center" });
    }
    document.addEventListener("click", function (e) {                     // 실전 모드: 채점(quiz.js)보다 먼저 가로채서 고르기만
        var o = T && e.target.closest && e.target.closest(".mcq .opt"); if (!o) { var c = e.target.closest && e.target.closest(".mcq .opt"); if (c) setTimeout(function () { keep(c.closest(".mcq")); score(); ten(); }, 0); return; }
        e.stopPropagation(); e.preventDefault(); var q = o.closest(".mcq"); if (T.pick[q.id] === o.dataset.opt) delete T.pick[q.id]; else T.pick[q.id] = o.dataset.opt; store(); paint(); score();
    }, true);
    $("sb-go").onclick = start; $("sb-end").onclick = function () { end(false); };
    try { var old = JSON.parse(localStorage.getItem(KEY) || "null"); if (old && !FROM && Date.now() - old.start < LIMIT) { T = old; paint(); } else if (!FROM) localStorage.removeItem(KEY); } catch (e) { }
    ui(); tick(); setInterval(tick, 1000);
})();
