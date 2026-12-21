/* =====================================================================
   schedule.js  ·  전 과목 공통 시험 일정 + 자동 '시험 완료(복습)' 전환
   - 과목마다 중간고사 · 기말고사 시작 시각 (첫 화면 과목 카드의 data-mid · data-final 과 같은 값)
   - 지금 시험 = 그 학기 묶음(term)의 중간고사가 모두 끝나기 전엔 중간고사 · 끝나면 기말고사 (첫 화면 학기 화면과 같은 기준)
     (2026-12-07 고침 — 전엔 과목마다 중간고사 시각 하나만 있어서 10/22 뒤로 2학기 모든 과목 페이지가 '시험 종료 · 복습 모드'로 열렸음
      · 사용자: “c언어 시험만 끝났는데 다른 과목 페이지에도 맨 위에 시험종료 복습모드 카드가 있음”)
   - 지금 시험의 시작 + 1시간(EXAM_GRACE_MS = 시험 시간)이 지나면 그 과목은 '시험 완료'
     → 학사일정(시험 주간 월~금)이 아니라 내 시간표 기준 (2026-10-23 사용자: '운영체제 목 14:00 시험이 15시에 끝나면 시험 끝')
   - 과목 페이지 <head> 에 넣으면: 시험이 끝났으면 ?done=1 (복습 모드)을 붙이고 · 아직이면 남아 있던 ?done=1 을 뺌
     → 각 페이지의 done 처리(정답 공개 · 배너)가 그대로 따라감
   - 주소 뒤 ?now=2026-12-08T11:01 이면 그 시각인 것처럼 (첫 화면 미리보기와 같음 · 화면만)
   ===================================================================== */
(function () {
    "use strict";

    // 과목 파일명 → { term: 학기 묶음, mid: 중간고사 시작, final: 기말고사 시작 } — 모르는 시험은 빼기
    //  · 첫 화면 카드 시각과 꼭 같게 (전공 = index.html · 교양 = scripts/build_liberal_arts.py 의 SUBJECTS · 다르면 첫 화면 콘솔에 경고)
    //  · term = 첫 화면 학기 화면 하나 (교양 첫 화면은 교양 과목끼리 따로 계산하므로 묶음도 따로)
    window.EXAM_SCHEDULE = {
        // 1학년 1학기 전공 — 중간고사 = 2026년1학기 「중간고사시험 시간표(전공)」 Y1 줄 (수업 시간과 같은 칸) · 기말 시각은 근거 확인 전
        "프로그래밍방법론.html": { term: "2026-1", mid: "2026-04-27T10:00:00", final: "2026-06-22T10:00:00" },
        "SW개발도구활용.html":   { term: "2026-1", mid: "2026-04-27T14:00:00", final: "2026-06-22T14:00:00" },
        "컴퓨터공학기초.html":   { term: "2026-1", mid: "2026-04-24T10:00:00", final: "2026-06-19T10:00:00" },
        "파이썬프로그래밍.html": { term: "2026-1", mid: "2026-04-24T14:00:00", final: "2026-06-19T14:00:00" },
        "웹프로그래밍기초.html": { term: "2026-1", mid: "2026-04-23T14:00:00", final: "2026-06-18T14:00:00" },

        // 1학년 1학기 교양 (liberal-arts-courses/) — 세 과목 모두 수요일 · 시험 날 = 학사일정(중간 4/21 ~ 4/27 · 기말 6/16 ~ 6/22)의 수요일 + 수업 시작 시각으로 셈
        "진로설계와실천인성.html": { term: "2026-1 교양", mid: "2026-04-22T09:00:00", final: "2026-06-17T09:00:00" },
        "실천리더십.html":       { term: "2026-1 교양", mid: "2026-04-22T11:00:00", final: "2026-06-17T11:00:00" },
        "영어회화.html":       { term: "2026-1 교양", mid: "2026-04-22T14:00:00", final: "2026-06-17T14:00:00" },

        // 1학년 2학기 전공
        "프로그래밍언어실습.html": { term: "2026-2", mid: "2026-10-19T14:00:00", final: "2026-12-07T14:00:00" },
        "운영체제실습.html":       { term: "2026-2", mid: "2026-10-22T14:00:00", final: "2026-12-10T14:00:00" },
        "웹프로그래밍.html":       { term: "2026-2", mid: "2026-10-20T10:00:00", final: "2026-12-08T10:00:00" },
        "데이터베이스관리.html":   { term: "2026-2", mid: "2026-10-21T10:00:00", final: "2026-12-09T10:00:00" },
        "자바프로그래밍.html":     { term: "2026-2", mid: "2026-10-20T14:00:00", final: "2026-12-08T14:00:00" },

        // 1학년 2학기 교양 (liberal-arts-courses/) — 중간고사는 2026-10-08 과목 공지대로 (공동체 10:00 · 기업가정신 수업 시간 · 뇌인지 11:00)
        "기업가정신과창업.html":     { term: "2026-2 교양", mid: "2026-10-19T12:00:00", final: "2026-12-07T12:00:00" },
        "공동체와배려의실천.html":   { term: "2026-2 교양", mid: "2026-10-22T10:00:00", final: "2026-12-10T09:00:00" },
        "인공지능과뇌인지과학.html": { term: "2026-2 교양", mid: "2026-10-22T11:00:00", final: "2026-12-10T11:00:00" }
    };

    // 시험 시간 1시간 (운영체제 14:00 시작 → 15:00 끝) — 시작 + 1시간이 지나면 '완료(복습)'로 전환
    window.EXAM_GRACE_MS = 60 * 60 * 1000;

    // 지금 시각 — 주소 뒤 ?now= 가 있으면 그 시각인 것처럼
    var SHIFT = 0;
    try {
        var m = /[?&]now=([^&#]+)/.exec(location.search), t = m && new Date(decodeURIComponent(m[1])).getTime();
        if (t) SHIFT = t - Date.now();
    } catch (e) { /* 무시 */ }
    window.examNowMs = function () { return Date.now() + SHIFT; };

    function ms(iso) { return iso ? new Date(iso).getTime() : NaN; }
    function entry(file) {                       // 옛 모양("파일": "시각")은 그 시각 하나를 기말로 읽음
        var e = window.EXAM_SCHEDULE[file];
        return typeof e === "string" ? { final: e } : (e || null);
    }
    // 지금 시험 'mid' · 'final' — 같은 묶음의 마지막 중간고사가 끝나기(시작 + 1시간) 전이면 중간고사
    window.examKind = function (file) {
        var e = entry(file), end = -Infinity;
        if (!e) return null;
        Object.keys(window.EXAM_SCHEDULE).forEach(function (f) {
            var x = entry(f);
            if (x && x.term === e.term && x.mid) end = Math.max(end, ms(x.mid) + window.EXAM_GRACE_MS);
        });
        return window.examNowMs() < end ? "mid" : "final";
    };
    // 지금 시험의 시작 시각 (모르면 NaN)
    window.examStartMs = function (file) {
        var e = entry(file), k = window.examKind(file);
        return e && k ? ms(e[k]) : NaN;
    };
    // 지금 시험이 끝났는가? (시작 + 1시간)
    window.isExamFinished = function (file) {
        var start = window.examStartMs(file);
        return !isNaN(start) && window.examNowMs() >= start + window.EXAM_GRACE_MS;
    };

    // ---- 과목 페이지: 시험이 끝났으면 ?done=1(복습 모드) · 아직이면 남아 있던 ?done=1 을 뺌 ----
    try {
        var file = decodeURIComponent((location.pathname.split("/").pop() || ""));
        if (window.EXAM_SCHEDULE[file]) {
            var fin = window.isExamFinished(file), has = /[?&]done=1/.test(location.search);
            if (fin && !has) {
                history.replaceState(null, "", location.pathname + (location.search ? location.search + "&done=1" : "?done=1") + location.hash);
            } else if (!fin && has) {           // 예전 판단 때 붙은 주소(?done=1 · 열린 탭 · 방문 기록)로 다시 열어도 시험 전이면 정리 모드로
                var q = location.search.slice(1).split("&").filter(function (p) { return p && p !== "done=1"; }).join("&");
                history.replaceState(null, "", location.pathname + (q ? "?" + q : "") + location.hash);
            }
        }
    } catch (e) { /* file:// 등에서 pathname 접근 실패해도 무시 */ }
})();
