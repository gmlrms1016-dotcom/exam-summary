/* =====================================================================
   weeks.js  ·  2학기 과목 페이지의 1~15주차 버튼
   - <div id="week-nav" data-subject="과목명"></div> 자리에 버튼 15개를 그림
   - 진도가 나간 주차(= weeks/ 에 주차 페이지가 있는 주차)만 열리고, 나머지는 잠김
   - 8주차 = 중간고사 시험문제 정리 · 15주차 = 기말고사
   - 누르면 주차 페이지가 새 탭(_blank)으로 열림
   - 아래 DATA 부분은 scripts/build_weeks.py 가 weeks/src/*.md 를 보고 자동으로 채움 (직접 고치지 마세요)
   사용: 과목 페이지 맨 끝에 <script src="weeks.js"></script>
   ===================================================================== */
(function () {
    "use strict";

    /* DATA:BEGIN */
    var WEEK_DATA = {
        "프로그래밍언어실습": { 1: "강의소개 / C 개요", 2: "C 기본 실습 (ch02)", 3: "변수·상수·자료형 (ch03)", 4: "연산자 (ch05)", 5: "조건 · 반복 (ch06 · ch07)", 6: "함수 · 표준 입출력 · 헤더파일 (ch09)", 7: "중간고사 대비 복습 · 5장 연산자 (시험 예고)", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "빌드 · 메모리 공간 · 변수의 유효범위 (ch10 지역 · 전역변수)", 10: "배열 (ch08) — 선언 · 초기화 · for 로 출력 · sizeof · 2차원 · 배열 복사", 11: "포인터 1 (w11) — 배열명 = 시작 주소 · 배열과 함수 · 포인터 & · * · static · NULL", 12: "포인터 2 (w12) — 이중 포인터 · 배열 포인터 · 포인터 배열 · 함수 포인터 · void 포인터 · 포인터 연산", 13: "문자열 (w13) — 명령행 인수 argc · argv · 문자 입출력 · 문자열 · 문자열 함수 + 🔥 기말고사 시험 방식", 14: "함수의 인수 전달 (w14) — call by value · call by reference · 배열을 함수로 + 🔥 기말 범위 · 13 · 14주차 퀴즈", 15: "기말고사 시험문제 정리 (9 · 10 · 11 · 12 · 13 · 14주차 반영)" },
        "운영체제실습": { 1: "리눅스 환경 / 기본 명령어", 2: "리눅스 명령어 실습", 3: "마운트 · 링크 · 권한 · 사용자관리", 4: "사용자·그룹 관리 · rpm·dnf 패키지 설치", 5: "작업 예약 cron · at · 월간 백업 스크립트", 6: "셸 스크립트 프로그래밍 · 프로세스 · 작업 제어", 7: "프로세스 · 서비스 · 도전문제 총정리 (중간고사 대비)", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "디스크 추가 · 파티션 · 마운트 · fstab · 쿼터 (6장)", 10: "RAID — Linear RAID 구축 · 고장 · 복구 · RAID 0 (6장)", 11: "원격 접속 — 🔥 텔넷 서버 · XRDP 원격 데스크톱 + 🔥 LVM 개념", 12: "DB 서버 · NFS — 🔥 MariaDB 설치 · 원격 사용자 + NFS 공유 폴더", 13: "웹 서버 · APM — 🔥 Apache · PHP · MariaDB 설치 + 클라우드 저장소 ownCloud", 14: "🔥 기말고사 문제 파일 2개 + 실기 연습 4문제", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영) — 🔥 교수님 문제 파일 2개가 먼저" },
        "웹프로그래밍": { 1: "강좌 OT / 웹 개요", 2: "<9월 1일> 실행단계·이벤트·함수·객체", 3: "<9월 8일> 변수·자료형·형변환·객체", 4: "<9월 15일> 연산자·truthy/falsy·단락 평가", 5: "<9월 22일> 함수·콜백·객체·배열", 6: "<9월 29일> 비동기·타이머·구조분해 할당·DOM", 7: "<10월 13일> switch·truthy/falsy·객체 생성·spread·Rest·얕은/깊은 복사·BOM", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "<10월 27일> 🔥 이벤트 4요소 · 요소 순회(for · for…of · Object.keys) · 요청과 응답(JSON)", 10: "<11월 3일> 🔥 기말 = 실기 · 이벤트 복습(누른 항목 선택 · e.target) · 배열 메서드 — 요소 조작 6가지 · 순회 · 탐색", 11: "<11월 10일> 🎮 미니게임 과제 · 두더지잡기(setInterval · Math.random · 위치) · 선택 삭제 · 배열 변형 map · filter", 12: "<11월 17일> 🔥 HTTP 메시지 구조 · 이벤트 핸들러 3가지 · onload · fetch · DNS · 요청 방식 · CRUD · 기말 = 필기 + 실기", 13: "<11월 24일> 콜백 · 콜백 지옥 · Promise · async / await · HTTP 메서드", 14: "<12월 1일> 🔥 기말 = 필기(중간고사처럼) + 실기(수업 소스만 오픈북 · 주석 X) · HTTP 메시지 3개 · URL 나누기 · 상태코드 · localStorage · 폼 유효성 검사", 15: "기말고사 시험문제 정리 (9 · 10 · 11 · 12 · 13 · 14주차 반영)" },
        "데이터베이스관리": { 1: "강의소개 / DB 개념", 2: "DB 정의·특징 / MySQL 실습", 3: "DBMS·데이터언어·기본키", 4: "관계형 데이터 모델·기본키/외래키·스키마", 5: "키 5종 · 뷰(view) · 널 값 · INSERT", 6: "무결성 제약조건 · SELECT · UPDATE · DELETE", 7: "ALTER · GRANT/REVOKE · Quiz 7-3 기본키 · 외래키 테이블 생성", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "SELECT 문법 — 연산자 · LIKE · NULL · ORDER BY · 집계함수 · GROUP BY · HAVING · 실행 순서", 10: "🔥 관계대수 — 합집합(UNION)만 기말 · 실렉션 σ · 프로젝션 π · 조인 4가지 / 널 값과 집계함수", 11: "🔥 직원 집계 (3번부터 시험) · 🔥 NULL 과 SUM (기말) · 집합 연산 · 내부조인 / 외부조인", 12: "🔥 엑셀 실행결과 (Quiz 6 · 7 외부조인) · 🔥 합집합 UNION · 3테이블 조인 · 🔥 하위질의", 13: "🔥 조인 카디널리티 (R · S) · 🔥 하위질의 IN · ALL · SOME · ANY · 자체조인 · 🔥 기말 120점 구성", 14: "<12월 2일> 🔥 기말 SQL 작성 80점 = 과제2 · 자유과제1 · 2 · 🔥 =SOME 실행결과 · 🔥 9쪽 COUNT · 뷰 · NOT EXISTS · 상관중첩질의 · ALL · ANY", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영)" },
        "자바프로그래밍": { 1: "강의소개 / 첫 프로그램", 2: "1장 자바 개요", 3: "2장 자료형·연산자·조건문", 4: "2장 실습 + 3장 반복문·배열·예외처리", 5: "3장 반복문·배열 실습 (while · 중첩 for · continue · break · 배열)", 6: "3장 배열·예외 실습 + 4장 클래스와 객체", 7: "4장 클래스 실습 — 생성자 · this (🔥 시험범위 Car · Book 까지)", 8: "중간고사 시험문제 정리 (1~7주차 반영)", 9: "4장 클래스 — this() · 메소드 오버로딩 · 접근 지정자 · static · 객체 배열", 10: "5장 상속 — extends · 생성자 호출 순서 · super() · super.메소드 · toString", 11: "5장 상속 (2) — 메소드 오버라이딩 · 동적 바인딩 · 추상 클래스 · 인터페이스", 12: "6장 패키지 · Object(toString · equals) · Wrapper · String — ✍️ 43쪽 e == f 가 false 인 이유", 13: "<11월 24일> String · Math · Calendar (6장) · ArrayList (7장) + 과제 3문제", 14: "<12월 1일> 14주 예제(총연습) — 온라인 서점 장바구니 배송비 (상속 + 인터페이스 + ArrayList)", 15: "기말고사 시험문제 정리 (9 · 10 · 11 · 12 · 13 · 14주차 반영)" },
        "파이썬프로그래밍": { 1: "파이썬 개요 · 개발 환경 설치 · 첫 코딩 (Chapter 1)", 2: "변수 · 자료형 · 표준 입출력 (Chapter 2)", 3: "함수 · 조건문 if · 반복문 for · while (Chapter 3)", 4: "문자열 · 리스트 · 튜플 · 첨자와 슬라이싱 (Chapter 4)", 5: "시퀀스 연산 · 대입과 복사 · 딕셔너리 · 집합 (Chapter 4 ~ 5)", 6: "zip · enumerate · 지역 변수와 전역 변수 · 함수 인자 · *args · **kwargs (Chapter 5 ~ 6)", 7: "특수 매개변수 / · * · 모듈 · __name__ · 중간고사 맛보기 (Chapter 6 ~ 7)", 8: "중간고사 시험문제 정리 (2 ~ 7주차 반영)", 9: "모듈화 · 패키지 · collections.Counter · 터틀 그래픽 (Chapter 7)", 10: "서드 파티 패키지 numpy · matplotlib (Chapter 7-3)", 11: "컴프리헨션 · map · filter (Chapter 8)", 12: "이터레이터 · 제너레이터 · operator · defaultdict · random (Chapter 8-3 · 9-1)", 13: "numpy 난수 · 구조적 패턴 match · 예외 처리 try (Chapter 9-1 · 9-2 · 10-1)", 14: "파일 입출력 · 객체지향 프로그래밍 · 기말고사 맛보기 (Chapter 10-2 · 11-1)", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영)" },
        "프로그래밍방법론": { 1: "교과목 안내 · 4차 산업혁명과 컴퓨터공학 기술", 2: "소프트웨어 교육 · 컴퓨팅 사고 · 알고리즘 표현 · DAA Thinking", 3: "문제해결과정 — 문제 정의 · 대안 · 컴퓨팅 사고 9요소", 4: "문제해결절차와 표현 — 분석 도구 · Step by Step · 축소 표현 · 이진수 · 변수", 5: "Flowgorithm 실습 — 선택(if · 중첩 if) · 반복(Do · For) · 짝홀 · 0으로 나누기", 6: "프로그래밍의 원리 이해(1) — 문제해결과정 · 3가지 논리 · 예제 1 ~ 5 · 논리연습(승차권 · 비만도 · 구구단)", 7: "Flowgorithm 실습 — 비만도(중첩 if) · 교수님 버전과 비교 · 구구단 For ↔ While", 8: "중간고사 시험문제 정리 (1 ~ 7주차 반영)", 9: "텍스트 코딩 시작 — 순서도 → 파이썬 · 자료형 · 연산자 · 입출력 · 선택구조(if)", 10: "선택구조 실습 — 관계 · 논리 연산 · if~else · 중첩 if · 입장료 · 학점 · 계산기 · 합격 조건 · 가위바위보", 11: "반복구조 실습 — while · for · range · break · continue · 중첩 반복 · 구구단 · 별 찍기 · 이름 중복 검사", 12: "자료형 — 리스트 · 튜플 · 세트 · 딕셔너리 · 문자열 · 리스트 함수 · 세트 연산 · 문자열 함수 · 형 변환", 13: "함수 — def · 매개변수 · 인수 · return · 재귀 함수 · 피보나치 · 팩토리얼 · 최댓값 · 최솟값 · 성적 판정 · 윤년 · 순서도 함수", 14: "클래스 — 객체 · class · __init__ · self · 속성 · 메서드 · 자동차 Cars · 계산기 Calculate · 학생 성적 Student", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영)" },
        "컴퓨터공학기초": { 1: "인공지능과 함께하는 우리 사회 — 메타버스 · VR · AR · MR · XR · 인공지능 · 인터넷 콘텐츠 · 제4차 산업혁명", 2: "컴퓨터 개요 — 정의 · 하드웨어 · 소프트웨어 · 컴퓨터의 기원 · 세대별 발전 · 컴퓨터의 종류 + 1장 연습문제", 3: "컴퓨터 개요 주관식 과제 — 2장 주관식 10문제 · 과제 답 · 중간 공부 사진", 4: "정보의 표현 — 비트 · 바이트 · 저장 용량 · 2 · 8 · 16진수 변환 · 1 · 2의 보수 · 부동소수점 · 아스키 · 유니코드 · 논리회로", 5: "3장 정보의 표현 문제지 — 객관식 17문제 풀이 · 근거 쪽 · 답이 헷갈린 문제 4개", 6: "운영체제와 활용 — 정의 · CLI ↔ GUI · 관리자 4가지 · 프로세스 상태 · 시스템 7가지 · 세대 · DOS · 윈도우 · 맥 · 리눅스 · 유닉스 + 3장 문제지 뒷부분", 7: "컴퓨터 구조 — 프로그램 내장 방식 · 명령어 · 주소 · 버스 · RAM / ROM · 캐시 · 기억장치 계층 · CPU · 레지스터 · 기계주기 · 32 + (−18) · CISC ↔ RISC + 4장 · 운영체제 문제지", 8: "중간고사 시험문제 정리 (1 ~ 7주차 반영)", 9: "노동절 휴강 — 중간고사 뒤 기말 범위 지도 (6 · 7 · 9 · 10장)", 10: "인공지능과 딥러닝 — 인공지능 역사 · 퍼셉트론 · XOR 문제 · 머신러닝(회귀 · 분류 · 군집화 · 강화 학습) · 최소 제곱법 · KNN ↔ K-평균 · 활성화 함수 · 경사하강법 · 오차역전파 · 텐서플로 (6장)", 11: "컴퓨팅 사고력과 문제해결 — 컴퓨팅 사고력 정의 · 구성 요소 · 자료 표현(표 · 계층 · 트리 · 그래프) · 문제 분해 · 분할 정복(이진 검색) · 패턴 인식 · 추상화 · 알고리즘(의사코드 · 순서도) · 자동화 · 앱 인벤터 (7장)", 12: "데이터베이스 — 데이터 ↔ 정보 · DBMS · 필드 · 레코드 · 추상화 3단계(스키마) · 데이터 독립성 · 데이터 모델 3가지 · 관계형(속성 · 튜플 · 키) · 관계 연산 · MySQL · 오라클 · SQLite · ODBC · SQL 분류 · 데이터 마이닝 · NoSQL (9장)", 13: "컴퓨터 네트워크와 월드와이드웹 — OSI 7계층 · 전송매체 · 접속장치 · MAC ↔ IP · 회선 ↔ 패킷 교환 · LAN · MAN · WAN · 서브넷 · 인터넷 역사 · TCP/IP 4계층 · TCP ↔ UDP · IPv6 · DNS · URL · HTML · XML · 웹 3.0 (10장) + 9장 문제지 · MySQL 실습", 14: "10장 문제지 — 객관식 20 · 괄호 10 · 주관식 10 (네트워크 · 월드와이드웹) · IP 주소 클래스 보충", 15: "기말고사 시험문제 정리 (10 ~ 14주차 반영)" },
        "웹프로그래밍기초": { 1: "1장 기초사항 — 인터넷과 WWW · 하이퍼텍스트 · URL · HTTP · 웹 브라우저 · HTML5 · HTML · CSS · 자바스크립트 · VS Code", 2: "HTML 기본 다지기 — 텍스트 태그 · 목록 · 표 · 링크 · 그림 (실습 파일)", 3: "2장 HTML 기본 문서 — 특수문자 · 텍스트 꾸미기 · 블록/인라인 · 앵커 · 다운로드 · target · 표 구조 · iframe", 4: "3장 입력양식과 시맨틱 태그 (1) — 시맨틱 레이아웃 · details · meter · progress · video · form · input 종류 · 과제 Programming", 5: "3장 입력양식과 시맨틱 태그 (2) — iframe · div · 시맨틱 태그 · form · GET / POST · 입력 요소 · HTML5 입력 · 과제 쇼핑몰 #2 · 패키지 여행 신청서", 6: "4장 CSS3 스타일 시트 기초 (1) — CSS 넣는 법 · 우선순위 · 선택자 · 색 이름 · 텍스트 꾸미기 · 과제 스마트폰 페이지 · 설문지", 7: "4장 CSS3 스타일 시트 기초 (2) — 박스 모델 · 테두리 · 둥근 모서리 · 글꼴 · 그림자 · 커서 · 다단 · 배경 · 과제 3개", 8: "중간고사 시험문제 정리 (1 ~ 7주차 반영)", 9: "CSS 실습 (4장 이어서) — 상자 보기 · 링크 상태 · 가로 메뉴 · float 레이아웃 · 표 테두리 · 입력 칸 꾸미기 · 숨기기", 10: "5장 CSS3 고급 활용 (1) — display · position · float · z-index · visibility · overflow · 리스트 · 표 · 폼 꾸미기 · 과제 3개", 11: "5장 CSS3 고급 활용 (2) — 애니메이션 · 전환 · 변환 + 과제 4개 (display · fixed · 위치 그림자 · 움직이는 상자)", 12: "6장 자바스크립트 언어 (1) — 코드 위치 · document.write · 다이얼로그 · if · switch · for · while + 과제 3개", 13: "반응형 웹 — 고정 폭 vs % 폭 · @media · grid · 반응형 이미지", 14: "팀 과제 「Windows XP」 — 내 담당 4개(곰플레이어 · 곰오디오 · 그림판 · 사용자 계정) + 6장 뒤쪽(do-while · break · continue · 함수)", 15: "기말고사 시험문제 정리 (9 ~ 14주차 반영)" },
        "SW개발도구활용": { 1: "오리엔테이션 — 개발자 대화 · 로컬 vs 클라우드 · 서버와 클라이언트 · 협업 도구 5종류 · 평가 방법", 2: "생성형 AI — SDLC 5단계 · AI ⊃ 머신러닝 ⊃ 딥러닝 · Transformer 와 LLM · 토큰 뽑기 · 환각 · 파이썬으로 Gemini API", 3: "Discord — 파이썬 실행 · 라이브러리 · API · 객체 다시 보기 → 디스코드 서버 · 채널 · 봇 만들기", 4: "기술 세미나 — 개인 발표 “AI, AX 활용” (AX 최신 동향 6주제)", 5: "Notion — 페이지 · 데이터베이스 · 수식 · 팀스페이스 + Discord 봇 기능 추가 (!roll · !pick · !fighting)", 6: "Google Workspace + Notion API — !write 로 노션에 할 일 추가 · 드라이브 · 시트 · 설문 · Apps Script 메일 알림", 7: "버전 관리가 왜 필요할까 — 형상관리(SCM) 4활동 · 충돌 · Major.Minor.Patch · Git 저장소 · 태그 · 브랜치 + 봇 팀 실습", 8: "중간고사 실습시험 정리 (1 ~ 7주차 반영)", 9: "Git 첫걸음 — init · add · commit · log · checkout → GitHub 에 push · clone · pull", 10: "상태 보기와 되돌리기 — 파일의 네 가지 상태 · .gitignore · git status · diff · log · amend · reset + 협업 시작", 11: "브랜치와 통합 — branch · switch · HEAD → merge (Fast-forward · Three-way) + 원격 브랜치 올리고 지우기", 12: "충돌 해결과 깔끔한 이력 — conflict · rebase · squash + Pull Request 로 협업하기", 13: "Git 종합 실습 — 팀 PR · 내 폴더 올리기 · rebase 로 한 줄 만들기 · squash", 14: "AI 로 포트폴리오 만들고 GitHub Pages 로 배포하기", 15: "기말고사 정리 — 실습 2 ~ 4 · 로그 보고 명령 쓰기 (9 ~ 14주차 반영)" }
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
