/* =====================================================================
   weeks.js  ·  교양 사이트(liberal-arts-courses) 2학기 과목 페이지의 1~15주차 버튼 — 전공 weeks.js 와 같은 코드
   - <div id="week-nav" data-subject="과목명"></div> 자리에 버튼 15개를 그림
   - 진도가 나간 주차(= weeks/ 에 주차 페이지가 있는 주차)만 열리고, 나머지는 잠김
   - 8주차 = 중간고사 시험문제 정리 · 15주차 = 기말고사
   - 누르면 주차 페이지가 새 탭(_blank)으로 열림
   - 아래 DATA 부분은 python3 scripts/build_weeks.py liberal-arts-courses 가 liberal-arts-courses/weeks/src/*.md 를 보고 자동으로 채움 (직접 고치지 마세요)
   사용: 과목 페이지 맨 끝에 <script src="weeks.js"></script>
   ===================================================================== */
(function () {
    "use strict";

    /* DATA:BEGIN */
    var WEEK_DATA = {
        "공동체와배려의실천": { 1: "오리엔테이션", 2: "인간은 어떻게 성장하는가", 3: "나는 누구인가", 5: "나는 존재하는가 실존하는가", 6: "나는 왜, 무엇을 욕망하는가?", 7: "나는 문화를 주체적으로 향유하는가?", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "동양 사상에 숨겨진 배려의 정신 — 유교 · 불교 · 도가", 10: "현대 서구의 배려이론 — 정의윤리 vs 배려윤리 · 나딩스 · 길리건", 11: "정의란 무엇인가 — 공자 · 아리스토텔레스 · 벤담 · 칸트 · 롤스", 12: "평등은 존재하는가 — 평등의 기원 · 🔥 Equality vs Equity vs Liberation · 세 가지 평등", 13: "다문화주의와 다문화교육 — 🔥 테일러 승인의 정치 · 다문화사회의 유형 · 뱅크스 (PDF 14주차)", 14: "자유란 무엇인가 — 🔥 자유 보장론 vs 규제론 · 밀 해악 원칙 · 홉스 리바이어던 (PDF 15주차)", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영) — 🔥 서술형 · OX · 강의자료 중심" },
        "기업가정신과창업": { 1: "강의소개", 2: "1차 산업혁명", 3: "2차와 3차 산업혁명 시기의 기업가정신", 5: "4차 산업혁명 · 대항문화 · 클라우드 · IoT", 6: "4차 산업혁명 — AI · AR · 전망 (보강 수업 · 시험범위 1~4차)", 7: "기업 — 기업의 형태 ★ (4강 · 시험범위 마지막)", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "창업 — 창업절차 · 사회적 기업 (5강)", 10: "창업아이템 1 — 창업기회의 발견 (PEST) · 창업자의 SWOT · 아이템 탐색 (6강)", 11: "창업아이템 2 — 창업아이디어 개발 · 마인드맵 · 브레인스토밍 · SCAMPER (7강)", 12: "사업타당성 — 의미 · 필요성 · 평가요소 5가지 (8강 · 10주차 자료로 수업)", 13: "13주차 · 사업계획서 발표 (수업 진도 없음)", 14: "🔥 기말고사 안내 — 시험 시간 · 5점 × 4 + 10점 × 1 · 범위 7가지 (창업절차 · 창업아이템 · PEST · 마인드맵 · 브레인스토밍 · 사업타당성 · 상권 vs 입지)", 15: "기말고사 시험문제 정리 (9 · 10 · 11 · 12 · 13 · 14주차 반영)" },
        "인공지능과뇌인지과학": { 1: "OT", 2: "인지과학 형성 역사", 3: "인지과학의 출범", 4: "인지신경과학 1 · 연구 방법", 5: "인지신경과학 2 · 뉴런", 6: "인지신경과학 3 · 약물과 효과 · 신경계의 구성", 7: "시지각 1 · 망막 · 광수용체 · 수용장", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "머신러닝 1 — 인공지능 정의 · 특성 · 역사 · 유형 (7장)", 10: "머신러닝 2 — 머신러닝 시스템의 종류 · 🔥 선형 회귀(MSE) · 도전 과제 (8장)", 11: "머신러닝 3 — 🔥 경사하강법 · 학습률 · 특성 스케일링 · SVM (9장)", 12: "신경망과 딥러닝 1 — 🔥 뉴런 논리 연산 · TLU 계단함수 · 퍼셉트론 (10장)", 13: "생성형 AI — 🔥 트랜스포머 · Attention · LLM 디코딩 (11장) · 🔥 “오늘까지 시험범위”", 14: "🔥 기말고사 안내 — 12/10(목) 11:00 · OX · 객관식 · 단답형 · 보너스 (총 35점)", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영) — 🔥 12/10(목) 11:00 · 1-101" },
        "실천리더십": { 2: "1장 서론 — 리더십이란 · 관리자와 리더의 차이", 3: "2장 특성이론 — SWOT · Big 5 · 리더십 기술", 5: "3장 행동이론 — 리더는 어떻게 행동하나", 7: "4장 리더십 상황이론 Ⅰ — 상황이 다르면 리더십도 달라진다", 8: "중간고사 정리 (1 ~ 4장) — 펜으로 “시험” 이라고 적은 곳 중심", 9: "5장 리더십 상황이론 Ⅱ — 경로 – 목표 이론 · 의사결정 모형", 10: "6장 카리스마적 리더십 — 비전으로 마음을 움직이는 리더", 12: "7장 변혁적 리더십 — 주고받는 리더와 바꾸는 리더", 13: "8장 LMX 이론 — 리더와 나, 한 사람씩의 관계", 14: "9장 팀 리더십 — 팀이 스스로 움직이게", 15: "기말고사 정리 (5 ~ 9장) — 별표 친 슬라이드가 시험" },
        "영어회화": { 1: "수업 안내 (OT) — 교수님께 영어로 연락하기", 2: "Unit 1 — 의문사로 묻기 · 짧은 대답 · a / an", 3: "Unit 2 — 지금 하는 일(현재진행)과 앞으로 할 일(미래)", 4: "Unit 3 My pencil is in my bag — 위치 말하기 (방 안 · 거리 · 주소)", 5: "Unit 4 — 몇 시야? 얼마나 자주 해? (시각 · 빈도 부사)", 6: "Unit 5 — 가족과 직업 · 3인칭 -s · at / in / for", 7: "Unit 6 — can / can't · 새 정보 더하기 · good at", 8: "중간고사 정리 (Unit 1 ~ 6) — 문법 10 · 어휘 5 · 쓰기 25", 9: "Unit 7 Did you have a good weekend? — 과거형으로 말하기", 10: "Unit 8 What's wrong with you? — 아플 때 · 조언 · and / but / or", 11: "Unit 9 What does your brother look like? — 사람 묘사와 옷", 12: "Unit 10 Italian food is more delicious than Chinese food — 비교하기 · prefer", 13: "Unit 11 I will have dinner after class — 앞으로의 계획", 14: "Unit 12 I have to make hotel reservations — 의무와 조언", 15: "기말고사 정리 (Unit 7 ~ 12) — 교재 동그라미 + 리뷰 PPT" },
        "진로설계와실천인성": { 1: "오리엔테이션 — 진로란 무엇인가 · 평가 방법", 2: "4차 산업혁명 시대의 진로와 인성", 3: "자기이해 Ⅰ — 성인진입기 · 자아정체감", 4: "자기이해 Ⅱ — 환경의 영향 · 직업가치관", 5: "자기이해 Ⅱ — 성격과 진로 (MBTI)", 6: "진로장벽과 진로의사결정", 7: "직업흥미와 적성 — 홀랜드(RIASEC)", 8: "중간고사 정리 (1 ~ 7주차) — 나를 알기", 9: "직업과 취업 정보 찾기", 10: "시간 관리와 스트레스 관리", 11: "나의 비전과 목표 설정", 12: "인성을 갖춘 인재 Ⅰ — 문서와 이메일", 13: "인성을 갖춘 인재 Ⅱ — 인사 · 명함 · 악수 · 전화", 14: "인성을 갖춘 인재 Ⅲ — 옷차림 · 경조사 · 소개 · 상석", 15: "기말고사 정리 (10 ~ 14주차) — 나를 관리하고 함께 일하기" }
    };
    /* DATA:END */

    var EXAMS = { 8: "중간고사", 15: "기말고사" };

    var css = ""
        + "#week-nav{margin:0 0 18px;}"
        + ".wk-card h2{display:flex;align-items:center;flex-wrap:wrap;gap:8px;}"
        + ".wk-lead{margin:0 0 12px;font-size:13.5px;color:#5e6b62;}"
        + ".wk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;}"
        + ".wk-btn{display:flex;flex-direction:column;gap:3px;min-height:74px;padding:10px 12px;border:1px solid var(--line);"
        + "border-radius:12px;background:var(--card);color:var(--ink);text-decoration:none;text-align:left;font:inherit;"
        + "transition:transform .12s,border-color .12s,box-shadow .12s;}"
        + "a.wk-btn:hover{transform:translateY(-2px);border-color:var(--main);box-shadow:0 6px 14px rgba(0,0,0,.08);}"
        + ".wk-btn b{font-size:15px;color:var(--main);}"
        + ".wk-btn small{font-size:12px;line-height:1.45;color:#5e6b62;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;}"
        + ".wk-btn.exam{border-color:var(--point);background:#fff8e6;}"
        + ".wk-btn.exam b{color:var(--point);}"
        + ".wk-btn.locked{cursor:not-allowed;background:#f1f3f1;border-style:dashed;}"   // 잠김 = 점선 · 회색 바탕 · 🔒 (흐리게 하지 않고 글자는 읽히게 · 2026-12-02)
        + ".wk-btn.locked b{color:#5f6b62;}"
        + ".wk-btn.locked small{color:#5f6b62;}";
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function fileName(subject, week) {
        return "weeks/" + subject + "-" + week + "주차" + (EXAMS[week] ? "-" + EXAMS[week] : "") + ".html";
    }

    function render(box) {
        var subject = box.getAttribute("data-subject");
        var weeks = WEEK_DATA[subject] || {};
        var done = Object.keys(weeks).map(Number).filter(function (w) { return !EXAMS[w]; });
        var last = done.length ? Math.max.apply(null, done) : 0;
        var html = '<section class="card wk-card">'
            + '<h2>📅 주차별로 보기<span class="week">' + (last ? last + "주차까지 진도" : "진도 전") + "</span></h2>"
            + '<p class="wk-lead">진도가 나간 주차만 열려요. 누르면 그 주차에 배운 내용(' + esc(box.getAttribute("data-src") || "노션 정리") + ')이 <b>새 탭</b>으로 열립니다.</p>'
            + '<div class="wk-grid">';
        for (var w = 1; w <= 15; w++) {
            var title = weeks[w];
            var exam = EXAMS[w];
            var label = w + "주차";
            if (title) {
                html += '<a class="wk-btn' + (exam ? " exam" : "") + '" href="' + esc(encodeURI(fileName(subject, w)))
                    + '" target="_blank" rel="noopener">'
                    + "<b>" + label + (exam ? " · " + exam : "") + "</b>"
                    + "<small>" + esc(exam ? "📝 " + exam + " 시험문제 정리" : title) + "</small></a>";
            } else {
                html += '<button class="wk-btn locked' + (exam ? " exam" : "") + '" type="button" disabled aria-disabled="true" title="아직 진도가 나가지 않았어요">'
                    + "<b>🔒 " + label + (exam ? " · " + exam : "") + "</b>"
                    + "<small>" + (exam ? "시험 준비 전" : "아직 진도 전") + "</small></button>";
            }
        }
        html += "</div></section>";
        box.innerHTML = html;
        box.addEventListener("click", function (e) {
            var locked = e.target.closest && e.target.closest(".wk-btn.locked");
            if (locked) { e.preventDefault(); e.stopPropagation(); }
        });
    }

    function init() {
        var box = document.getElementById("week-nav");
        if (box) render(box);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
