/* SQLD 페이지 — 시험 카운트다운 · 점수 · 실전 모드(90분) (2026-12-23 · scripts/build_sqld.py 가 만드는 페이지에서만)
   - 연습 모드 = quiz.js 가 누르는 즉시 채점 · 실전 모드 = 고르기만 하고 제출할 때 한꺼번에 채점(틀린 문제는 오답노트로)
   - 고른 답과 시작 시각은 이 기기에만 저장 → 새로 고쳐도 이어서 */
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
            var from = new Date($("sqld-hero").dataset.from).getTime(), r = Math.max(0, Math.min(100, (now() - from) / (EXAM - from) * 100));
            h.innerHTML = d > 0 ? seg(p[0], "일") + seg(pad(p[1]), "시간") + seg(pad(p[2]), "분") + seg(pad(p[3]), "초") : '<div class="hero-done" style="font-size:24px;font-weight:800;padding:10px 0 4px">' + (d > -LIMIT ? "지금 시험 중! 파이팅" : "수고했어요!") + "</div>";
            $("sq-bar").style.width = r.toFixed(2) + "%"; $("sq-pct").innerHTML = "준비 기간 <b>" + r.toFixed(3) + "%</b> 지남";
        }
        if (T) clock();
    }

    /* ── 회차 페이지 ── */
    var bar = $("sbar"), T = null;
    if (!bar) { tick(); setInterval(tick, 1000); return; }
    var Q = [].slice.call(document.querySelectorAll(".mcq")), KEY = "sqld:" + bar.dataset.round;
    function right(q) { return q.classList.contains("answered") && !q.querySelector(".opt.wrong") && !q.dataset.skip; }
    function count(p) { var a = Q.filter(function (q) { return !p || q.dataset.part === p; }); return { n: a.length, done: a.filter(function (q) { return q.classList.contains("answered"); }).length, ok: a.filter(right).length }; }
    function score() { if (T) { var k = Object.keys(T.pick).length; $("sb-score").textContent = "고른 문제 " + k + " / " + Q.length; } else { var c = count(); $("sb-score").textContent = c.done ? "맞힘 " + c.ok + " / 푼 문제 " + c.done : ""; } }
    function store() { try { T ? localStorage.setItem(KEY, JSON.stringify(T)) : localStorage.removeItem(KEY); } catch (e) { } }
    function paint() { Q.forEach(function (q) { [].forEach.call(q.querySelectorAll(".opt"), function (o) { o.classList.toggle("pick", !!T && T.pick[q.id] === o.dataset.opt); }); }); }
    function ui() { $("sb-time").hidden = !T; $("sb-end").hidden = !T; $("sb-go").hidden = !!T; $("sb-mode").textContent = T ? "⏱️ 실전 모드" : "✍️ 연습 모드 — 누르면 바로 채점"; score(); }
    function clock() { var left = LIMIT - (Date.now() - T.start), p = parts(left); $("sb-time").textContent = pad(p[1] * 60 + p[2]) + ":" + pad(p[3]); $("sb-time").style.color = left < 600000 ? "#d64545" : ""; if (left <= 0) end(true); }
    function reset() { Q.forEach(function (q) { q.classList.remove("answered"); delete q.dataset.skip; [].forEach.call(q.querySelectorAll(".opt"), function (o) { o.classList.remove("correct", "wrong", "pick"); }); var e = q.querySelector(".mcq-exp"); if (e) e.style.display = "none"; }); $("sb-res").innerHTML = ""; }
    function start() { reset(); T = { start: Date.now(), pick: {} }; store(); ui(); clock(); $("part1").scrollIntoView({ block: "start" }); }
    function end(auto) {
        var left = Q.filter(function (q) { return !T.pick[q.id]; }).length;
        if (!auto && left && !confirm("아직 안 고른 문제가 " + left + "개 있어요. 그래도 제출할까요?")) return;
        var pick = T.pick, used = Math.min(LIMIT, Date.now() - T.start); T = null; store(); paint();
        Q.forEach(function (q) { var o = pick[q.id] && q.querySelector('.opt[data-opt="' + pick[q.id] + '"]'); if (o) o.click(); else { q.dataset.skip = "1"; q.classList.add("answered"); var c = q.querySelector('.opt[data-opt="' + q.dataset.correct + '"]'); if (c) c.classList.add("correct"); var e = q.querySelector(".mcq-exp"); if (e) e.style.display = "block"; } });
        var a = count("1"), b = count("2"), s = (a.ok + b.ok) * 2, f1 = a.ok < a.n * .4, f2 = b.ok < b.n * .4, ok = s >= 60 && !f1 && !f2, m = parts(used);
        $("sb-res").innerHTML = '<div class="res ' + (ok ? "ok" : "no") + '"><h3>' + (ok ? "🎉 합격이에요 — " : "아직이에요 — ") + s + "점</h3><p>1과목 " + a.ok + " / " + a.n + (f1 ? " <b>(과락 · 4문제 이상 필요)</b>" : "") + " · 2과목 " + b.ok + " / " + b.n + (f2 ? " <b>(과락 · 16문제 이상 필요)</b>" : "") + "</p><p>걸린 시간 " + (m[1] * 60 + m[2]) + "분 " + m[3] + "초 · 틀린 문제는 <a href=\"../오답노트.html\">📕 오답노트</a>에 담겼어요. 아래로 내리면 문제마다 해설이 있어요.</p></div>";
        ui(); $("sb-res").scrollIntoView({ block: "center" });
    }
    document.addEventListener("click", function (e) {                     // 실전 모드: 채점(quiz.js)보다 먼저 가로채서 고르기만
        var o = T && e.target.closest && e.target.closest(".mcq .opt"); if (!o) { if (e.target.closest && e.target.closest(".mcq .opt")) setTimeout(score, 0); return; }
        e.stopPropagation(); e.preventDefault(); var q = o.closest(".mcq"); if (T.pick[q.id] === o.dataset.opt) delete T.pick[q.id]; else T.pick[q.id] = o.dataset.opt; store(); paint(); score();
    }, true);
    $("sb-go").onclick = start; $("sb-end").onclick = function () { end(false); };
    try { var old = JSON.parse(localStorage.getItem(KEY) || "null"); if (old && Date.now() - old.start < LIMIT) { T = old; paint(); } else localStorage.removeItem(KEY); } catch (e) { }
    ui(); tick(); setInterval(tick, 1000);
})();
