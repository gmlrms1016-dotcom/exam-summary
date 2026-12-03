/* =====================================================================
   theme.js  ·  다크모드(기본) / 화이트모드 전환 — 전 페이지 공용
   - 사용: <head> 의 맨 위(meta charset 바로 다음)에 <script src="theme.js"></script>
           (weeks/ 안의 페이지는 ../theme.js)
   - 저장값이 없으면 다크모드로 시작 (localStorage "exam-summary-theme")
   - 화이트모드 = 원래 디자인 그대로 (색을 하나도 바꾸지 않음)
   - 다크모드 = 인스타그램 다크모드 느낌
       · 배경 #0c1014 · 카드 #13171b · 회색 버튼 #25292e + 흰 글씨 · 보조 글씨 #a8a8a8
       · 강조(번호·확인 버튼·배지·정답) = 파란 버튼 #0a66c8 + 흰 글씨 (2026-12-02 가독성: #0095f6 위 흰 글씨는 대비 3.2 → 5.6 · 다크에서 #f5f5f5 로 바뀐 글씨도 5.1) · 녹색/주황 계열은 쓰지 않음
         파란 글자 · 테두리 · 진행 막대는 그대로 #0095f6 / #4cb5f9
       ① 공용 부품(헤더·카드·목차·표·팁·퀴즈·주차 버튼·첫 화면)은 아래 DARK_CSS 로 색을 직접 지정
       ② 그 밖에 페이지마다 직접 쓴 색(인라인 style·SVG 등)은 무채색·파랑으로 자동 변환
   - 오른쪽 위 ☀️/🌙 버튼으로 전환 · 주소 뒤 ?theme=light / ?theme=dark 로도 지정 가능
   - 소스코드 색칠 codecolor.js 도 여기서 함께 불러옴 (VS Code 고대비 색)
   - 애니메이션 · 인터랙션 motion.js 도 여기서 함께 불러옴 (자세한 건 motion.js 맨 위 설명)
   - 출력 결과 상자 outview.js 도 여기서 함께 불러옴 (줄 번호 · 키보드 입력 표시 · 줄마다 설명)
   - 명령을 누르면 출력이 펼쳐지는 터미널 termclick.js 도 여기서 함께 불러옴 (.tclick)
   - 쓰기 편하게 다듬는 ux.js 도 여기서 함께 불러옴 (아이폰 입력칸 확대 막기 · 작은 버튼 누르는 영역 · 아이콘 · 위쪽 색)
   - 전환 버튼을 누르면 버튼 자리에서 원이 퍼지며 모드가 바뀜 (View Transitions 지원 브라우저)
   ===================================================================== */
(function () {
    "use strict";

    var KEY = "exam-summary-theme";
    var root = document.documentElement;

    // 소스코드 색칠(codecolor.js) · 애니메이션(motion.js)도 모든 페이지에서 함께 불러옴 — theme.js 와 같은 폴더
    var selfSrc = document.currentScript && document.currentScript.src;
    function loadSibling(id, name) {
        if (!selfSrc || document.getElementById(id)) return;
        var s = document.createElement("script");
        s.id = id;
        s.src = selfSrc.replace(/theme\.js(\?[^#]*)?(#.*)?$/, name + "$1");   // ?v= 버전도 그대로 넘김(캐시 끊기)
        (document.head || root).appendChild(s);
    }
    loadSibling("codecolor-js", "codecolor.js");
    loadSibling("motion-js", "motion.js");
    loadSibling("outview-js", "outview.js");      // ▶ 출력 결과 상자: 줄 번호 · 입력 표시 · 줄마다 설명
    loadSibling("codecopy-js", "codecopy.js");    // ⧉ 복사 — 모든 코드블록 (주차 페이지 · 나중에 생기는 코드 포함)
    loadSibling("termclick-js", "termclick.js");  // 🖥️ 명령을 누르면 출력이 펼쳐지는 터미널 (.tclick · 원고 ```term)
    loadSibling("ux-js", "ux.js");
    loadSibling("tableband-js", "tableband.js");  // ▤ 표 줄무늬: 첫 칸이 같은 행끼리 연한 · 진한 색 번갈아 (2026-12-02)
    loadSibling("wrongnote-js", "wrongnote.js");  // 📕 오답노트: 틀린 문제를 이 기기에 계속 모음 · 다시 맞히면 뺌 (2026-11-26 · 오답노트.html)                // 👆 쓰기 편하게: 아이폰 입력칸 확대 막기 · 작은 버튼 누르는 영역 · 아이콘 · 위쪽 색

    // ---- 전공 과목 로고 — 과목 이름 왼쪽에 (2026-10-09 사용자 요청) ----
    //  과목 페이지 · 주차 페이지 · 중간고사 페이지 · 실제시험의 제목(h1, 앞의 이모지는 로고로 바꿈) + 첫 화면 과목 카드 아이콘
    //  로고 = logo/<이름>.png (256×256 정사각형 · 투명 배경 · 비율 그대로 가운데) · 컴퓨터공학기초는 프로그램이 없는 이론 과목이라 CPU 칩 + 01
    //  motion.js 가 이 뒤에 제목을 낱말로 쪼개고 위쪽 막대를 만들 때 로고도 같이 씀 → DOMContentLoaded 를 motion.js 보다 먼저 등록
    var SUBJ_LOGO = [                              // 긴 이름부터 (웹프로그래밍 기초 → 웹프로그래밍)
        ["프로그래밍언어실습", "c"], ["운영체제실습", "os"], ["웹프로그래밍 기초", "webbasic"], ["웹프로그래밍기초", "webbasic"],
        ["웹프로그래밍", "web"], ["데이터베이스관리", "db"], ["자바프로그래밍", "java"], ["컴퓨터공학기초", "cs"],
        ["파이썬프로그래밍", "python"], ["프로그래밍방법론", "method"], ["SW개발도구활용", "swtool"]
    ];
    function logoOf(text) {                        // "🐧 운영체제실습 · 6주차" → "os"
        var t = String(text || "").replace(/^[^0-9A-Za-z가-힣]+/, "");   // 앞의 이모지 · 기호 · 띄어쓰기는 빼고 비교
        for (var i = 0; i < SUBJ_LOGO.length; i++) if (t.indexOf(SUBJ_LOGO[i][0]) === 0) return SUBJ_LOGO[i][1];
        return "";
    }
    function logoImg(slug) {
        var img = document.createElement("img");
        img.className = "subj-logo";
        img.src = (selfSrc || "").replace(/theme\.js(\?[^#]*)?(#.*)?$/, "logo/" + slug + ".png$1");
        img.alt = ""; img.setAttribute("aria-hidden", "true"); img.decoding = "async";
        return img;
    }
    function addLogos() {
        if (!selfSrc) return;
        var h = document.querySelector(".page-head h1");
        var slug = h && !h.querySelector(".subj-logo") && logoOf(h.textContent);
        if (slug) {
            var first = h.firstChild;               // 제목 맨 앞의 이모지는 로고와 겹치니 지움 (🐧 · 🗄️ …)
            if (first && first.nodeType === 3) first.nodeValue = first.nodeValue.replace(/^[^0-9A-Za-z가-힣]+/, "");
            h.insertBefore(logoImg(slug), h.firstChild);
        }
        [].forEach.call(document.querySelectorAll(".subject .subj-ic"), function (ic) {   // 첫 화면 과목 카드 — 아이콘 자리를 로고로
            var card = ic.closest(".subject"), name = card && card.querySelector(".subj-name");
            var s = name && logoOf(name.textContent);
            if (!s || ic.classList.contains("has-logo")) return;
            ic.classList.add("has-logo");
            card.classList.add("subj-logo-card");          // 로고 판을 카드 왼쪽에 꽉 붙임 (아래 CSS)
            ic.innerHTML = "";
            ic.appendChild(logoImg(s));
        });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addLogos);
    else addLogos();

    function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
    function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

    var forced = /[?&]theme=(light|dark)\b/.exec(location.search);
    if (forced) store(forced[1]);
    var theme = (forced ? forced[1] : load()) === "light" ? "light" : "dark";
    root.setAttribute("data-theme", theme);

    // ---- 첫 화면 깜빡임 방지: 다크 변환이 끝날 때까지 본문을 숨김 ----
    var pre = document.createElement("style");
    pre.setAttribute("data-theme-skip", "");
    pre.textContent =
        'html[data-theme="dark"]{background:#0c1014;color-scheme:dark}' +
        'html.theme-pending body{visibility:hidden}' +
        'html.theme-switching *,html.theme-switching *::before,html.theme-switching *::after{transition:none!important}' +
        'html.mo-boot .wrap{opacity:0}' +
        'html.theme-vt::view-transition-old(root),html.theme-vt::view-transition-new(root){animation:none;mix-blend-mode:normal}';
    (document.head || root).appendChild(pre);
    if (theme === "dark") root.classList.add("theme-pending");

    // ---- 꼬리말(© 줄) = 첫 화면 맨 밑(응원 메시지 밑) .foot 과 똑같이 (2026-12-03 사용자: 과목 페이지 꼬리말이 카드로 과하게 감싸져 있음) ----
    //  과목 · 주차 · 그림 · 실제시험 페이지의 <footer class="page-head"><p>COPYRIGHT …</p></footer> 를 카드 없이
    //  글씨체 · 크기 · 굵기 · 줄 간격 · 색 · 위 간격 = index.html .foot 값 그대로 (라이트 #5e6b62 · 다크 #8e8e8e = 첫 화면 --ink-2)
    var foot = document.createElement("style");
    foot.id = "site-foot-css";
    foot.setAttribute("data-theme-skip", "");
    foot.textContent =
        'footer.page-head{background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;padding:0!important;margin:26px 0 24px!important;text-align:center!important}' +
        'footer.page-head::before,footer.page-head::after{content:none!important}' +
        'footer.page-head p{margin:0!important;font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic","맑은 고딕",system-ui,sans-serif!important;' +
        'font-size:12px!important;font-weight:400!important;line-height:1.6!important;letter-spacing:normal!important;text-transform:none!important;color:#5e6b62!important;opacity:1!important}' +
        'html[data-theme="dark"] footer.page-head p{color:#8e8e8e!important}' +
        // 필기 막대(ink.js · 아래에 떠 있는 유리 막대 = 화면 아래 127px)가 켜져 있으면 맨 밑 © 줄이 막대에 가려짐 → 그때만 밑 여백을 더 (폰 · 막대 끔 · 최소화 · 위에 붙임은 그대로)
        'html:not(.ink-min):not(.ink-mkoff):has(.ink-dock.d-bottom) footer.page-head{margin-bottom:140px!important}' +
        // 폰처럼 좁은 화면 = © 줄이 거의 가로 꽉 참 → 오른쪽 아래 ↑(맨 위로) · '틀린 문제 복사' 버튼(화면 아래 121px 까지)에 가리지 않게 밑 여백을 더
        '@media (max-width:640px){footer.page-head{margin-bottom:110px!important}}';
    (document.head || root).appendChild(foot);

    // ---- motion.js 가 준비될 때까지 본문을 잠깐 투명하게 (카드가 한 번 보였다가 다시 떠오르는 깜빡임 방지) ----
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (selfSrc && !calm) {
        root.classList.add("mo-boot");
        var unboot = function () { root.classList.remove("mo-boot"); };
        document.addEventListener("DOMContentLoaded", function () { setTimeout(unboot, 900); });
        setTimeout(unboot, 3000);                                   // motion.js 가 늦거나 실패해도 본문은 반드시 보이게
    }

    // ================= 인스타그램 다크 팔레트 =================
    var IG = {
        bg: [12, 16, 20],       // #0c1014 페이지
        card: [19, 23, 27],     // #13171b 카드
        elev: [28, 31, 35],     // #1c1f23 한 단계 떠 있는 면(표 머리·팁)
        gray: [37, 41, 46],     // #25292e 회색 버튼
        gray2: [51, 55, 60],    // #33373c
        code: [22, 25, 29],     // #16191d 코드·어두운 면
        line: [38, 42, 47],     // #262a2f 테두리
        line2: [58, 62, 67],    // #3a3e43 진한 테두리
        text: [245, 245, 245],  // #f5f5f5 기본 글자
        text2: [168, 168, 168], // #a8a8a8 보조 글자
        blue: [0, 149, 246],    // #0095f6 강조 버튼
        blueD: [24, 119, 242],  // #1877f2
        btn: [10, 102, 200],    // #0a66c8 흰 글씨를 올리는 파란 면 (흰 글씨 대비 5.6)
        btnD: [9, 89, 184],     // #0959b8 더 진한 파란 면
        btnRed: [201, 36, 52],  // #c92434 흰 글씨를 올리는 빨간 면 (흰 글씨 대비 5.5)
        link: [76, 181, 249],   // #4cb5f9 강조 글자
        red: [237, 73, 86],     // #ed4956
        redSoft: [255, 154, 162]
    };

    var DARK_CSS = [
        // ---- 색 변수 (style.css · index.html 공통) ----
        "html[data-theme=dark]{--main:#0095f6;--main-d:#1877f2;--point:#0095f6;--green:#4cb5f9;--green-soft:#1c1f23;",
        "--bg:#0c1014;--card:#13171b;--line:#262a2f;--line-2:#262a2f;--ink:#f5f5f5;--ink-2:#a8a8a8;--muted:#8e8e8e;",
        "--code-bg:#16191d;--brand-bg:#25292e;--accent-bg:#25292e;--sh-1:none;--sh-2:none;--sh-3:0 10px 28px rgba(0,0,0,.5)}",
        "html[data-theme=dark] body{background:#0c1014;color:#f5f5f5}",
        "html[data-theme=dark] h1,html[data-theme=dark] h2,html[data-theme=dark] h3{color:#f5f5f5}",
        "html[data-theme=dark] ::selection{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .card a:not([class]),html[data-theme=dark] .tip a:not([class]){color:#4cb5f9}",
        "html[data-theme=dark] input::placeholder,html[data-theme=dark] textarea::placeholder{color:#8a8a8a}",

        // ---- 과목 페이지 공용 (style.css) ----
        "html[data-theme=dark] .page-head{background:#1c1f23;color:#f5f5f5;border:1px solid #262a2f;box-shadow:none}",
        "html[data-theme=dark] .page-head h1{color:#f5f5f5}",
        "html[data-theme=dark] .page-head p{color:#a8a8a8}",
        "html[data-theme=dark] .back-link{display:inline-flex!important;align-items:center;background:#25292e;color:#f5f5f5!important;padding:8px 14px;border-radius:999px;font-size:14px!important}",
        "html[data-theme=dark] .back-link:hover{background:#33373c}",
        "html[data-theme=dark] .toc{background:#13171b;border-color:#262a2f}",
        "html[data-theme=dark] .toc a{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .toc a:hover{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .card{background:#13171b;border-color:#262a2f;box-shadow:none}",
        "html[data-theme=dark] .card h2{border-bottom-color:#262a2f}",
        "html[data-theme=dark] .week{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .demo{background:#16191d;border-color:#3a3e43}",
        "html[data-theme=dark] .demo::before{color:#4cb5f9}",
        "html[data-theme=dark] pre{background:#16191d;color:#e6edf3;border:1px solid #262a2f}",
        "html[data-theme=dark] pre::before{color:#a8a8a8}",
        "html[data-theme=dark] th,html[data-theme=dark] td{border-color:#262a2f}",
        "html[data-theme=dark] th{background:#30363e;color:#e3e3e3}",
        "html[data-theme=dark] .ref td:first-child{color:#f5f5f5}",
        "html[data-theme=dark] .pos-parent,html[data-theme=dark] .flex-demo{background:#1c1f23;border-color:#262a2f}",
        "html[data-theme=dark] .tip{background:#1c1f23;border-left-color:#0095f6;color:#f5f5f5}",
        "html[data-theme=dark] .tip b{color:#4cb5f9}",

        // ---- 퀴즈 (style.css · quiz.js) ----
        "html[data-theme=dark] #quiz-score,html[data-theme=dark] .quiz-score{background:#1c1f23;color:#f5f5f5}",
        "html[data-theme=dark] .quiz-item{background:#1c1f23;border-color:#262a2f}",
        "html[data-theme=dark] .quiz-q b{color:#4cb5f9}",
        "html[data-theme=dark] .quiz-cat{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .quiz-filter button,html[data-theme=dark] .quiz-mode button{background:#25292e;color:#f5f5f5;border-color:#25292e}",
        "html[data-theme=dark] .quiz-filter button.active,html[data-theme=dark] .quiz-mode button.active{background:#0a66c8;color:#fff;border-color:#0a66c8}",
        "html[data-theme=dark] .quiz-gate{background:#1c1f23;border-color:#0095f6;color:#f5f5f5}",
        "html[data-theme=dark] .quiz-gate b{color:#4cb5f9}",
        "html[data-theme=dark] .kind-html{background:#25292e}",
        "html[data-theme=dark] .kind-css{background:#0a66c8}",
        "html[data-theme=dark] .single-progress{background:#1c1f23}",
        "html[data-theme=dark] .single-progress b{color:#4cb5f9}",
        "html[data-theme=dark] .quiz-btn,html[data-theme=dark] .quiz-btn.next{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .quiz-btn:hover{background:#0959b8;opacity:1}",
        "html[data-theme=dark] .quiz-btn.ghost{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .quiz-btn.ghost:hover{background:#33373c}",
        "html[data-theme=dark] .quiz-done{background:#1c1f23;border-color:#0095f6;color:#f5f5f5}",
        "html[data-theme=dark] .quiz-item input[type=text],html[data-theme=dark] .quiz-item textarea{background:#0c1014;border-color:#3a3e43;color:#f5f5f5}",
        "html[data-theme=dark] .quiz-feedback.ok{background:#0f2438;color:#9fd3ff}",
        "html[data-theme=dark] .quiz-feedback.no{background:#3a1a1e;color:#ff9aa2}",
        "html[data-theme=dark] .quiz-feedback .ans{color:#f5f5f5}",
        "html[data-theme=dark] .ans-code{background:#0c1014;border-color:#262a2f;color:#4cb5f9}",
        "html[data-theme=dark] .mcq{background:#1c1f23;border-color:#262a2f}",
        "html[data-theme=dark] .mcq-no{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .opt{background:#25292e;border-color:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .opt:hover{background:#33373c;border-color:#33373c}",
        "html[data-theme=dark] .opt b{color:#a8a8a8}",
        "html[data-theme=dark] .opt.correct{background:#0a66c8;border-color:#0a66c8;color:#fff}",
        "html[data-theme=dark] .opt.correct b,html[data-theme=dark] .opt.correct::after{color:#fff}",
        "html[data-theme=dark] .opt.wrong{background:#3a1a1e;border-color:#ed4956;color:#ffb3b8}",
        "html[data-theme=dark] .opt.wrong::after{color:#ed4956}",
        "html[data-theme=dark] .mcq-exp{background:#16191d;border-left-color:#0095f6;color:#f5f5f5}",
        "html[data-theme=dark] .mcq-exp b{color:#4cb5f9}",
        "html[data-theme=dark] .oq-null,html[data-theme=dark] .ct-null,html[data-theme=dark] span.oq-nl{color:#a8a8a8}",   // NULL · ⏎ 표시는 다크에서도 흐린 회색 (라이트 #646c69 는 자동 변환하면 흰색이 됨)
        // var(--main) 면 + 흰 글씨 부품 (채점기 · 첫 화면 · 오답노트 · 실제시험) — 그 부품 안에서만 --main 을 진한 파랑으로 (2026-12-02 가독성)
        "html[data-theme=dark] :is(.oq-no,.oq-check,.ct-no,.ct-run,.hcal-btns button.pri,.vq-b.main,.wn-chip.on,.wn-btn.main,",
        ".ex-btn,.ex-lock button,.ex-lock .ex-eye.on,.ex-essay-check,.ex-call,.ex-srcview-close,.ex-rq-no,.exmcq .quiz-cat,.exessay .quiz-cat,.ex-q .quiz-cat){--main:#0a66c8}",

        // ---- 틀린 문제 복사 · 코드 복사 (review.js) ----
        "html[data-theme=dark] #rv-fab{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] #rv-overlay{background:rgba(0,0,0,.65)}",
        "html[data-theme=dark] #rv-modal{background:#1c1f23;color:#f5f5f5}",
        "html[data-theme=dark] #rv-grab i{background:#3a3e43}",
        "html[data-theme=dark] #rv-head{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] #rv-head p{color:#a8a8a8}",
        "html[data-theme=dark] #rv-text{background:#0c1014;border-color:#262a2f;color:#f5f5f5}",
        "html[data-theme=dark] #rv-foot{border-top-color:#262a2f}",
        "html[data-theme=dark] .rv-btn.copy{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .rv-btn.close{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] #rv-empty{color:#a8a8a8}",
        "html[data-theme=dark] .codecopy>.cc-btn{background:#25292e;color:#f5f5f5;border-color:#3a3e43}",
        "html[data-theme=dark] .codecopy>.cc-btn:hover{background:#33373c}",
        "html[data-theme=dark] .codecopy>.cc-btn.done{background:#0a66c8;border-color:#0a66c8;color:#fff}",

        // ---- 1~15주차 버튼 (weeks.js) · 주차 페이지 (weeks/*.html) ----
        "html[data-theme=dark] .wk-lead{color:#a8a8a8}",
        "html[data-theme=dark] .wk-btn{background:#25292e;border-color:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] a.wk-btn:hover{background:#33373c;border-color:#33373c;box-shadow:none}",
        "html[data-theme=dark] .wk-btn b{color:#f5f5f5}",
        "html[data-theme=dark] .wk-btn small{color:#a8a8a8}",
        "html[data-theme=dark] .wk-btn.exam{background:#0a66c8;border-color:#0a66c8}",
        "html[data-theme=dark] a.wk-btn.exam:hover{background:#0959b8;border-color:#0959b8}",
        "html[data-theme=dark] .wk-btn.exam b{color:#fff}",
        "html[data-theme=dark] .wk-btn.exam small{color:#f0f7ff}",
        "html[data-theme=dark] .wk-btn.locked{background:#13171b;border-color:#262a2f}",
        "html[data-theme=dark] .wk-btn.locked b,html[data-theme=dark] .wk-btn.locked small{color:#8e8e8e}",
        "html[data-theme=dark] .wk-bar a{color:#f5f5f5}",
        "html[data-theme=dark] .wk-hint,html[data-theme=dark] .wk-src{color:#8e8e8e}",
        "html[data-theme=dark] .wk-tag.star{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .wk-tag.note{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .wk-tag.fix{background:#3a1a1e;color:#ff9aa2}",
        "html[data-theme=dark] .wk-tag.memo{background:#25292e;color:#a8a8a8}",
        "html[data-theme=dark] .card h3{color:#f5f5f5}",
        "html[data-theme=dark] .wk-details{background:#16191d;border-color:#262a2f}",
        "html[data-theme=dark] .wk-details>summary{color:#f5f5f5}",
        "html[data-theme=dark] .wk-pager a,html[data-theme=dark] .wk-pager span{background:#1c1f23;border-color:#262a2f;color:#f5f5f5}",
        "html[data-theme=dark] .wk-pager a:hover{background:#25292e}",
        "html[data-theme=dark] .wk-pager a b{color:#f5f5f5}",
        "html[data-theme=dark] .wk-exam{background:#13171b;border-color:#0095f6;box-shadow:none}",
        "html[data-theme=dark] .wk-exam-head{border-color:#262a2f}",
        "html[data-theme=dark] .wk-exam-badge{color:#4cb5f9}",
        "html[data-theme=dark] .wk-exam-where,html[data-theme=dark] .wk-exam-grid dd.wk-exam-note{color:#a8a8a8}",
        "html[data-theme=dark] .wk-chip{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .wk-chip.bad{background:#3a1a1e;color:#ff9aa2}",
        "html[data-theme=dark] .wk-exam-wk{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .wk-exam-more .wm-open{background:#0a66c8;color:#fff;box-shadow:none}",
        "html[data-theme=dark] .wk-exam-more .wm-close{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .wk-exam-more .wm-sub{color:#a8a8a8}",
        "html[data-theme=dark] .wk-exam-more .wm-body{background:#0c1014;border-color:#262a2f}",
        "html[data-theme=dark] .wk-exambtn{--eb-glow:0,149,246}",
        "html[data-theme=dark] .wk-exambtn a{background:linear-gradient(135deg,#0a66c8,#084f9e);color:#fff}",
        "html[data-theme=dark] .wk-exambtn .eb-go{background:#fff;color:#084f9e}",

        // ---- 첫 화면 (index.html) ----
        "html[data-theme=dark] .hero{background:#1c1f23;color:#f5f5f5;border:1px solid #262a2f;box-shadow:none}",
        "html[data-theme=dark] .hero::after{display:none}",
        "html[data-theme=dark] .hero-eyebrow,html[data-theme=dark] .seg-l,html[data-theme=dark] .hero-date,html[data-theme=dark] .hero-pct{color:#a8a8a8}",
        "html[data-theme=dark] .hero-pct b{color:#f5f5f5}",
        "html[data-theme=dark] .seg{background:#25292e;border-color:#25292e}",
        "html[data-theme=dark] .hero-bar{background:#25292e}",
        "html[data-theme=dark] .hero-bar i{background:#0095f6}",
        "html[data-theme=dark] .bigbtn{background:#1c1f23;border-color:#262a2f;color:#f5f5f5;box-shadow:none}",
        "html[data-theme=dark] .bigbtn:hover{background:#25292e;border-color:#25292e;box-shadow:none}",
        "html[data-theme=dark] .bb-ic,html[data-theme=dark] .bb-ic.g1,html[data-theme=dark] .bb-ic.g2,html[data-theme=dark] .bb-ic.g3,html[data-theme=dark] .bb-ic.g4{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .bigbtn:hover .bb-ic{background:#33373c}",
        "html[data-theme=dark] .bb-t{color:#f5f5f5}",
        "html[data-theme=dark] .bb-go,html[data-theme=dark] .bigbtn:hover .bb-go{color:#a8a8a8}",
        "html[data-theme=dark] .bigbtn.soon{background:#13171b;border-color:#1c1f23}",
        "html[data-theme=dark] .bigbtn.soon:hover{background:#13171b;border-color:#1c1f23}",
        "html[data-theme=dark] .bigbtn.soon .bb-ic{background:#1c1f23;color:#737373}",
        "html[data-theme=dark] .bigbtn.soon .bb-t{color:#8e8e8e}",
        "html[data-theme=dark] .tag-done{background:#25292e;color:#a8a8a8}",
        "html[data-theme=dark] .backbtn{color:#f5f5f5}",
        "html[data-theme=dark] .backbtn:hover{color:#a8a8a8}",
        "html[data-theme=dark] .head .sub{color:#a8a8a8}",
        "html[data-theme=dark] .subject{background:#1c1f23;border-color:#262a2f;color:#f5f5f5;box-shadow:none}",
        "html[data-theme=dark] .subject:hover{background:#25292e;border-color:#25292e;box-shadow:none}",
        "html[data-theme=dark] .subj-ic{background:#25292e}",
        "html[data-theme=dark] .subj-name{color:#f5f5f5}",
        "html[data-theme=dark] .subj-desc{color:#a8a8a8}",
        "html[data-theme=dark] .subject.fin{background:#13171b}",
        "html[data-theme=dark] .subject.fin .subj-ic{background:#1c1f23}",
        "html[data-theme=dark] .subject.fin .subj-name{color:#a8a8a8}",
        "html[data-theme=dark] .subj-name-card{background:#1c1f23;border-color:#262a2f}",
        "html[data-theme=dark] .subj-name-card .subj-name{color:#f5f5f5}",
        "html[data-theme=dark] .pill.soon,html[data-theme=dark] .cd{background:#0a66c8;color:#fff;border-color:#0a66c8}",
        "html[data-theme=dark] .pill.wk,html[data-theme=dark] .cd.wk{background:#25292e;color:#f5f5f5;border-color:#25292e}",
        "html[data-theme=dark] .pill.live,html[data-theme=dark] .cd.live{background:#c92434;color:#fff;border-color:#c92434}",
        "html[data-theme=dark] .pill.fin{background:#25292e;color:#a8a8a8;border-color:#25292e}",
        "html[data-theme=dark] .cd.fin{background:#25292e;color:#a8a8a8;border-color:#25292e}",   // 시험 기간 끝 (복습 칩과 같은 색)
        // 1주일 이내 여유 칩(.wk.urgent · index.html) — 다크: 흰 글자가 순간 빨개지고 빨간 링 (동작 줄이기면 빨간 글자 · 테두리만)
        "@keyframes urg-flash-d{0%,14%{color:#ff4d5e}26%,100%{color:#f5f5f5}}",
        "@keyframes urg-ring-d{0%{box-shadow:0 0 0 0 rgba(237,73,86,.55);border-color:#ed4956}30%,100%{box-shadow:0 0 0 9px rgba(237,73,86,0);border-color:#25292e}}",
        "@media (prefers-reduced-motion:no-preference){",
        "html[data-theme=dark] .pill.wk.urgent,html[data-theme=dark] .cd.wk.urgent{animation-name:urg-ring-d}",
        "html[data-theme=dark] .pill.wk.urgent .chip-in,html[data-theme=dark] .cd.wk.urgent .chip-in{animation-name:urg-shake,urg-flash-d}}",
        "@media (prefers-reduced-motion:reduce){",
        "html[data-theme=dark] .pill.wk.urgent,html[data-theme=dark] .cd.wk.urgent{border-color:#ed4956}",
        "html[data-theme=dark] .pill.wk.urgent .chip-in,html[data-theme=dark] .cd.wk.urgent .chip-in{color:#ff4d5e}}",
        "html[data-theme=dark] .ph{background:#13171b;border-color:#3a3e43;color:#a8a8a8}",
        "html[data-theme=dark] .ph .em{color:#8e8e8e}",
        "html[data-theme=dark] .ph b{color:#f5f5f5}",
        "html[data-theme=dark] .foot{color:#8e8e8e}",
        "html[data-theme=dark] .cheer-in{background:#1c1f23;border-color:#262a2f;color:#f5f5f5}",
        "html[data-theme=dark] .haksa{background:#13171b;border-color:#262a2f;box-shadow:none}",
        "html[data-theme=dark] .haksa-head{border-bottom-color:#262a2f}",
        "html[data-theme=dark] .haksa-t,html[data-theme=dark] .haksa-month,html[data-theme=dark] .haksa-n{color:#f5f5f5}",
        "html[data-theme=dark] .haksa-arrow{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .haksa-arrow:hover:not(:disabled){background:#33373c}",
        "html[data-theme=dark] .haksa-list li+li{border-top-color:#262a2f}",
        "html[data-theme=dark] .haksa-d,html[data-theme=dark] .haksa-more{color:#a8a8a8}",
        "html[data-theme=dark] .haksa-more:hover{color:#f5f5f5}",
        "html[data-theme=dark] .haksa-now{background:#0a66c8;color:#fff}",
        "html[data-theme=dark] .haksa-now.fin{background:#25292e;color:#a8a8a8}",   // 학사일정 · 내 시험 끝
        "html[data-theme=dark] .haksa-list li.haksa-empty{color:#8e8e8e}",
        "html[data-theme=dark] .haksa-foot{background:#16191d;border-top-color:#262a2f}",
        "html[data-theme=dark] .haksa-open{background:#25292e;color:#f5f5f5}",
        "html[data-theme=dark] .haksa-open:hover{background:#33373c}",
        "html[data-theme=dark] .haksa-frame{background:#0c1014;border-top-color:#262a2f}",

        // ---- 과목 로고 (제목 · 위쪽 막대 · 첫 화면 카드) — 흰 둥근 판 고정(라이트 · 다크 둘 다 · 2026-10-09 사용자) ----
        //  로고 그림은 여백 없이(긴 쪽이 틀에 닿게 · 비율 그대로) → 판 안쪽 여백만 남기고 꽉 채움
        ".subj-logo{display:inline-block;width:1.3em;height:1.3em;object-fit:contain;vertical-align:-.28em;margin-right:.32em;",
        "background:#fff;border-radius:.26em;padding:.11em;box-sizing:border-box;box-shadow:0 0 0 1px rgba(0,0,0,.09)}",
        "html[data-theme=dark] .subj-logo{background:#f5f5f5;box-shadow:none}",
        ".mo-bar-t .subj-logo{width:1.45em;height:1.45em;vertical-align:-.38em;margin-right:.45em}",
        // 결과 맞히기 풀이(정답 포함)는 outquiz.js 가 불러와지기 전에도 안 보이게 (정답 보기 때는 .oq-key 안으로 옮겨져 보임 · 2026-10-12 시험 검사)
        ".oq > .oq-why{display:none}",
        //  첫 화면 과목 카드: 흰 판이 카드 왼쪽 · 위 · 아래 끝까지 꽉 차는 정사각형 (2026-10-09 사용자 "카드를 꽉 채우게 · 카드랑 평탄하게")
        //  판은 카드 테두리 바로 안쪽에 붙음 → 왼쪽 모서리는 카드 모서리와 같은 곡선, 오른쪽은 곧은 경계 · 카드 높이(min-height) = 판 크기라 정사각형
        ".subject.subj-logo-card{--subj-ic:82px;position:relative;min-height:calc(var(--subj-ic) + 2px);padding-left:calc(var(--subj-ic) + 16px)}",
        ".subj-logo-card .subj-ic.has-logo{position:absolute;left:0;top:0;bottom:0;width:var(--subj-ic);height:auto;",
        "border-radius:calc(var(--r,18px) - 1px) 0 0 calc(var(--r,18px) - 1px)}",
        ".subj-ic.has-logo,.subject.fin .subj-ic.has-logo{background:#fff;box-shadow:inset -1px 0 0 rgba(0,0,0,.08)}",   // 라이트: 흰 카드와 판 사이 옅은 경계선
        "html[data-theme=dark] .subj-ic.has-logo,html[data-theme=dark] .subject.fin .subj-ic.has-logo{background:#f5f5f5;box-shadow:none}",
        ".subj-ic.has-logo .subj-logo{width:100%;height:100%;margin:0;padding:13px;vertical-align:top;background:none;box-shadow:none;border-radius:0;",
        "transition:transform .5s var(--mo-spring,ease)}",
        ".subject:hover .subj-ic.has-logo{transform:none}",                                   // 판은 카드에 붙은 채로 두고
        "@media (prefers-reduced-motion:no-preference){.subject:hover .subj-ic.has-logo .subj-logo{transform:scale(1.08) rotate(-6deg)}}",   // 로고만 스프링 (motion.js 아이콘 효과와 같은 값 · 동작 줄이기면 안 움직임)

        // ---- 전환 버튼 ----
        ".theme-toggle{position:fixed;top:14px;right:14px;z-index:9999;width:44px;height:44px;border-radius:50%;",
        "border:1px solid rgba(127,127,127,.35);font-size:20px;line-height:1;cursor:pointer;display:flex;align-items:center;",
        "justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.18);transition:transform .15s;padding:0}",
        ".theme-toggle:hover{transform:scale(1.08)}",
        "html[data-theme=dark] .theme-toggle{background:#25292e;color:#f5f5f5;border-color:#3a3e43}",
        "html[data-theme=light] .theme-toggle{background:#ffffff;color:#1d241e}",
        "@media print{.theme-toggle{display:none}}"
    ].join("\n");

    // ================= 색 계산 (DARK_CSS 가 못 덮는 나머지 색) =================
    var TOKEN = /url\((?:[^()"']|"[^"]*"|'[^']*')*\)|#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|rgba?\([^()]*\)|\b(?:white|black)\b/gi;
    var HAS_COLOR = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b|rgba?\(|\b(?:white|black)\b/i;

    function parse(tok) {
        tok = tok.trim().toLowerCase();
        if (tok === "white") return [255, 255, 255, 1];
        if (tok === "black") return [0, 0, 0, 1];
        if (tok.charAt(0) === "#") {
            var h = tok.slice(1);
            if (h.length <= 4) h = h.split("").map(function (c) { return c + c; }).join("");
            return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16),
                    h.length === 8 ? parseInt(h.substr(6, 2), 16) / 255 : 1];
        }
        var m = /rgba?\(([^)]*)\)/.exec(tok);
        if (!m) return null;
        var p = m[1].split(/[\s,\/]+/).filter(Boolean);
        if (p.length < 3) return null;
        function ch(v) { return v.indexOf("%") > -1 ? parseFloat(v) * 2.55 : parseFloat(v); }
        var a = p.length > 3 ? (p[3].indexOf("%") > -1 ? parseFloat(p[3]) / 100 : parseFloat(p[3])) : 1;
        var out = [ch(p[0]), ch(p[1]), ch(p[2]), a];
        return out.some(isNaN) ? null : out;
    }

    function toHsl(r, g, b) {
        r /= 255; g /= 255; b /= 255;
        var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
        if (d) {
            s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
            h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
            h /= 6;
        }
        return [h, s, l];
    }

    // role: bg(배경) · text(글자) · border(테두리·선) · fill(SVG 채우기: 어두우면 글자, 밝으면 면)
    function pick(c, role) {
        var hsl = toHsl(c[0], c[1], c[2]), h = hsl[0], s = hsl[1], l = hsl[2];
        var colorful = s >= 0.28 && l >= 0.18 && l <= 0.8;        // 초록·주황·보라·파랑 같은 '색이 있는' 색
        var red = colorful && (h < 0.035 || h > 0.955);
        if (role === "fill") role = l < 0.5 ? "text" : "bg";
        if (role === "bg") {
            if (colorful && l <= 0.7) return red ? IG.btnRed : (l < 0.3 ? IG.btnD : IG.btn);   // 진한 색 배경 = 강조 버튼 (흰 글씨가 잘 읽히는 진한 파랑 · 빨강)
            if (l >= 0.97) return IG.card;
            if (l >= 0.88) return IG.elev;
            if (l >= 0.5) return IG.gray;
            return l < 0.2 ? IG.code : IG.gray2;
        }
        if (role === "text") {
            if (colorful) return red ? IG.redSoft : IG.link;
            if (l < 0.45) return IG.text;
            if (l < 0.7) return IG.text2;
            return IG.text;
        }
        if (role === "border") {
            if (colorful) return red ? IG.red : IG.blue;
            return l >= 0.5 ? IG.line : IG.line2;
        }
        // 이름으로 역할을 모르는 CSS 변수
        if (colorful) return red ? IG.red : IG.blue;
        return l >= 0.5 ? pick(c, "bg") : IG.text;
    }

    function mapColor(c, role) {
        var rgb = pick(c, role);
        return c[3] < 1 ? "rgba(" + rgb.join(", ") + ", " + (+c[3].toFixed(3)) + ")" : "rgb(" + rgb.join(", ") + ")";
    }

    function mapValue(val, role) {
        return val.replace(TOKEN, function (tok) {
            if (/^url\(/i.test(tok)) return tok;
            var c = parse(tok);
            return c ? mapColor(c, role) : tok;
        });
    }

    function propRole(prop, selector) {
        if (prop === "color" || prop === "caret-color" || prop === "-webkit-text-fill-color" ||
            prop === "text-decoration-color" || prop === "column-rule-color") return "text";
        if (prop === "fill") return /\btext\b|tspan/i.test(selector || "") ? "text" : "fill";
        if (prop === "background-color" || prop === "background-image" || prop === "stop-color") return "bg";
        if (prop === "stroke" || prop === "outline-color" || (prop.indexOf("border") === 0 && /color$/.test(prop))) return "border";
        return null;                                             // box-shadow · text-shadow 등은 그대로
    }

    function varRole(name) {
        var n = name.toLowerCase();
        if (/sh-|shadow|ease|font|^--r(-|$)/.test(n)) return null;
        if (/bg|card|back|surface|paper|soft/.test(n)) return "bg";
        if (/line|border|stroke|rule/.test(n)) return "border";
        if (/ink|text|muted|fg/.test(n)) return "text";
        return "var";
    }

    // var() 가 섞인 한 줄 속성(background: 그라데이션, var(--bg) 등)은 세부 속성 값이 비어 있어서 묶음 이름으로 읽어야 함
    var SHORTHANDS = { "background": "bg", "border": "border", "border-top": "border", "border-right": "border",
                       "border-bottom": "border", "border-left": "border", "border-color": "border", "outline": "border",
                       "text-decoration": "text", "column-rule": "text" };

    // ================= 적용 / 복원 =================
    var saved = [];                   // [대상, 속성, 원래값, 우선순위]
    var doneSheets = new WeakSet();
    var lastSet = new WeakMap();      // 대상 → {속성: 내가 넣은 값}  (내가 바꾼 변경을 다시 변환하지 않도록)

    function remember(target, prop, mappedNow) {
        var m = lastSet.get(target);
        if (!m) { m = {}; lastSet.set(target, m); }
        m[prop] = mappedNow;
    }
    function isMine(target, prop, val) {
        var m = lastSet.get(target);
        return !!(m && m[prop] === val);
    }

    function processDecl(decl, selector) {
        var names = [];
        for (var i = 0; i < decl.length; i++) names.push(decl[i]);
        Object.keys(SHORTHANDS).forEach(function (sh) {
            var val = decl.getPropertyValue(sh);
            if (val && val.indexOf("var(") > -1 && names.indexOf(sh) === -1) names.push(sh);
        });
        names.forEach(function (prop) {
            var role = prop.indexOf("--") === 0 ? varRole(prop) : (SHORTHANDS[prop] || propRole(prop, selector));
            if (!role) return;
            var val = decl.getPropertyValue(prop);
            if (!val || !HAS_COLOR.test(val) || isMine(decl, prop, val)) return;
            var mapped = mapValue(val, role);
            if (mapped === val) return;
            var prio = decl.getPropertyPriority(prop);
            saved.push([decl, prop, val, prio]);
            decl.setProperty(prop, mapped, prio);
            remember(decl, prop, decl.getPropertyValue(prop));
        });
    }

    function processRules(rules) {
        for (var i = 0; i < rules.length; i++) {
            var r = rules[i];
            if (r.style) processDecl(r.style, r.selectorText);
            if (r.cssRules) processRules(r.cssRules);
        }
    }

    function processSheet(sheet) {
        if (!sheet || doneSheets.has(sheet)) return;
        var owner = sheet.ownerNode;
        if (owner && owner.hasAttribute && owner.hasAttribute("data-theme-skip")) return;
        var rules;
        try { rules = sheet.cssRules; } catch (e) { return; }  // 다른 도메인 CSS(웹폰트)는 건너뜀
        if (!rules) return;
        doneSheets.add(sheet);
        processRules(rules);
    }

    function processEl(el) {
        if (!el || el.nodeType !== 1 || (el.closest && el.closest("[data-theme-skip]"))) return;
        if (el.hasAttribute("style")) processDecl(el.style, "");
        if (typeof SVGElement !== "undefined" && el instanceof SVGElement) {
            ["fill", "stroke", "stop-color"].forEach(function (a) {
                var v = el.getAttribute(a);
                if (!v || !HAS_COLOR.test(v) || isMine(el, "@" + a, v)) return;
                var role = a === "stroke" ? "border" : a === "stop-color" ? "bg" :
                           /^(text|tspan|textPath)$/i.test(el.tagName) ? "text" : "fill";
                var m = mapValue(v, role);
                if (m === v) return;
                saved.push([el, "@" + a, v, ""]);
                el.setAttribute(a, m);
                remember(el, "@" + a, m);
            });
        }
    }

    function scan(node) {
        processEl(node);
        if (node.querySelectorAll) {
            node.querySelectorAll("style, [style], svg, svg *").forEach(function (c) {
                if (c.tagName === "STYLE") processSheet(c.sheet); else processEl(c);
            });
        }
    }

    var observer = new MutationObserver(function (list) {
        list.forEach(function (m) {
            if (m.type === "attributes") { processEl(m.target); return; }
            if (m.target && m.target.tagName === "STYLE") processSheet(m.target.sheet);
            m.addedNodes.forEach(function (n) {
                if (n.nodeType !== 1) return;
                if (n.tagName === "STYLE") processSheet(n.sheet);
                else if (n.tagName === "LINK" && /stylesheet/i.test(n.rel)) {
                    if (n.sheet) processSheet(n.sheet);
                    n.addEventListener("load", function () { processSheet(n.sheet); });
                }
                scan(n);
            });
        });
    });

    function applyDark(done) {
        var pending = 0;
        function finish() { if (--pending <= 0 && done) { done(); done = null; } }
        pending++;
        document.querySelectorAll('link[rel~="stylesheet"]').forEach(function (l) {
            if (l.sheet) return;
            pending++;
            l.addEventListener("load", function () { processSheet(l.sheet); finish(); });
            l.addEventListener("error", finish);
        });
        for (var i = 0; i < document.styleSheets.length; i++) processSheet(document.styleSheets[i]);
        scan(document.documentElement);
        observer.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "fill", "stroke"] });
        finish();
    }

    function restoreLight() {
        observer.disconnect();
        for (var i = saved.length - 1; i >= 0; i--) {
            var s = saved[i];
            if (s[1].charAt(0) === "@") s[0].setAttribute(s[1].slice(1), s[2]);
            else s[0].setProperty(s[1], s[2], s[3]);
        }
        saved = [];
        doneSheets = new WeakSet();
        lastSet = new WeakMap();
    }

    function reveal() { root.classList.remove("theme-pending"); }

    // ================= 전환 버튼 =================
    var btn = null;
    function updateBtn() {
        if (!btn) return;
        var label = theme === "dark" ? "화이트모드로 바꾸기" : "다크모드로 바꾸기";
        btn.textContent = theme === "dark" ? "☀️" : "🌙";
        btn.title = label;
        btn.setAttribute("aria-label", label);
    }

    function setTheme(t) {
        if (t === theme) return;
        theme = t;
        store(t);
        root.classList.add("theme-switching");                // 전환하는 순간엔 애니메이션 없이 바로 바뀌게
        root.setAttribute("data-theme", t);
        if (t === "dark") applyDark(); else restoreLight();
        retagExam();
        updateBtn();
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { root.classList.remove("theme-switching"); });
        });
    }

    // ---- 시험 글자 빨갛게 (2026-10-18 사용자: 전공 · 교양 사이트의 '시험' '시험범위' 등 시험에 관한 글자를 빨간색으로) ----
    //  글 조각만 <span class="exam-word"> 로 감쌈 (textContent 는 그대로 → 필기 앵커 · 채점에 영향 없음) · 코드 · 입력칸 · 버튼 · 색 배경 머리글 · 실제시험 페이지는 건드리지 않음
    var EXAM_RE = /[가-힣]*(?:시험|중간고사|기말고사|출제)[가-힣]*(?:\s(?:꼭\s)?나(?:옴|온다|와요|옵니다|오는|올|왔)[가-힣]*)?/g;
    var EXAM_SKIP = "pre,code,kbd,textarea,input,select,option,button,script,style,svg,title,.page-head,.hero,.wk-exambtn,.wk-exam-wk,.exam-word,.theme-toggle,.ink-ui,[contenteditable],[data-no-examred]";
    // 색 면(파란 버튼 · 배지 · 그라데이션) 위인지 — 빨간 글자가 묻히는 곳 (2026-12-02 가독성 점검: 파란 면 위 빨강 대비 1.5)
    function onColorBg(el) {
        for (var e = el; e && e !== document.documentElement; e = e.parentElement) {
            var cs = getComputedStyle(e);
            if (cs.backgroundImage && cs.backgroundImage.indexOf("gradient") >= 0) return true;
            var m = (cs.backgroundColor || "").match(/[\d.]+/g);
            if (!m || (m.length > 3 && +m[3] < 0.5)) continue;                 // 투명 · 반투명 → 바깥 칸으로
            var r = m[0] / 255, g = m[1] / 255, b = m[2] / 255,
                mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2,
                sat = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
            return sat >= 0.35 && l >= 0.2 && l <= 0.75;                       // 진한 색 면만 (연노랑 · 연초록 같은 옅은 면은 그대로 빨강)
        }
        return false;
    }
    function markExamWords(box) {
        if (/-실제시험\.html$|\/_t_[^\/]*\.html$/.test(decodeURIComponent(location.pathname))) return;
        if (!document.getElementById("exam-word-css")) {
            var css = document.createElement("style");
            css.id = "exam-word-css";
            css.setAttribute("data-theme-skip", "");
            css.textContent = ".exam-word{color:#c62828!important;font-weight:800}html[data-theme=dark] .exam-word{color:#ff6b6b!important}" +
                ".exam-word.on-color,html[data-theme=dark] .exam-word.on-color{color:inherit!important;text-decoration:underline 2px #ff8a8a;text-underline-offset:3px}";
            document.head.appendChild(css);
        }
        var w = document.createTreeWalker(box || document.body, NodeFilter.SHOW_TEXT, {
            acceptNode: function (n) {
                var v = n.nodeValue;
                if (!v || !/시험|중간고사|기말고사|출제/.test(v)) return NodeFilter.FILTER_REJECT;
                var p = n.parentElement;
                return p && !p.closest(EXAM_SKIP) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
            }
        });
        var list = [], made = [], n;
        while ((n = w.nextNode())) list.push(n);
        list.forEach(function (t) {
            var s = t.nodeValue, last = 0, frag = document.createDocumentFragment(), m;
            EXAM_RE.lastIndex = 0;
            while ((m = EXAM_RE.exec(s))) {
                if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
                var sp = document.createElement("span");
                sp.className = "exam-word";
                sp.textContent = m[0];
                frag.appendChild(sp);
                made.push(sp);
                last = m.index + m[0].length;
            }
            if (!last) return;
            if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
            t.parentNode.replaceChild(frag, t);
        });
        if (made.length) retagExam();
    }
    // 색 면 위 시험 글자 = 흰 글씨 + 빨간 밑줄 — 다크 · 라이트에서 바탕색이 달라질 수 있어 테마를 바꿀 때마다 다시 판단
    function retagExam() {
        try {
            var list = document.querySelectorAll(".exam-word");
            for (var i = 0; i < list.length; i++) list[i].classList.toggle("on-color", onColorBg(list[i].parentElement));
        } catch (e) { }
    }

    function start() {
        // © 줄 글씨체 = 첫 화면과 같은 Pretendard — 첫 화면만 jsDelivr 에서 불러오고 과목 · 주차 · 실제시험 페이지는 안 불러옴
        //  → 꼬리말이 있는 페이지에만 첫 화면과 똑같은 주소로 (첫 화면에서 넘어오면 이미 받아 둔 글꼴을 그대로 씀)
        if (document.querySelector("footer.page-head") && !document.querySelector('link[href*="pretendard"]')) {
            var pf = document.createElement("link");
            pf.rel = "stylesheet";
            pf.href = "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css";
            pf.setAttribute("data-theme-skip", "");
            document.head.appendChild(pf);
        }
        try { markExamWords(); } catch (e) { }
        window.addEventListener("load", function () { setTimeout(function () { try { markExamWords(); } catch (e) { } }, 800); });   // 뒤늦게 그려지는 글(일정 · 첫 화면)도 한 번 더
        var st = document.createElement("style");
        st.id = "theme-dark-css";
        st.setAttribute("data-theme-skip", "");
        st.textContent = DARK_CSS;
        document.head.appendChild(st);

        btn = document.createElement("button");
        btn.type = "button";
        btn.className = "theme-toggle";
        btn.setAttribute("data-theme-skip", "");
        btn.addEventListener("click", function () {
            var next = theme === "dark" ? "light" : "dark";
            var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (!document.startViewTransition || still) { setTheme(next); return; }
            // 버튼 자리에서 원이 퍼지며 새 모드가 화면을 덮음 (View Transitions 를 지원하는 브라우저만)
            var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
            var radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
            var done = function () { root.classList.remove("theme-vt"); };
            root.classList.add("theme-vt");
            var vt = document.startViewTransition(function () { setTheme(next); });
            vt.ready.then(function () {
                root.animate({ clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
                             { duration: 650, easing: "cubic-bezier(.22,1,.36,1)", pseudoElement: "::view-transition-new(root)" });
            }, done);
            vt.finished.then(done, done);
        });
        document.body.appendChild(btn);
        updateBtn();

        if (theme === "dark") applyDark(function () { reveal(); retagExam(); }); else reveal();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
    setTimeout(reveal, 2500);                                   // 혹시 변환이 멈춰도 본문은 반드시 보이게
})();
