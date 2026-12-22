# SW개발도구활용 · 완전 정리 (과목 페이지 `SW개발도구활용.html` 원고)

<!-- build_weeks.py 가 읽음 — @pick 주차 절번호 칩이름 = 그 주차 원고의 「## 절번호.」 절을 과목 페이지에 그대로 · ~제목조각 = 번호 없는 절(중간 · 기말 정리) · 칩 = 목차 글자 -->
<!-- 고르는 기준 = 주차마다 개념 절 + 그 주차 그림 · 손으로 쓴 「Git 집중 정리」(#flow · #cmd 명령 팝업 · #scn 실습 1 ~ 4 답지 로그 · #concept) 와 로그 보고 명령 쓰기 72문제(#cmdwrite)는 과목 페이지에 그대로 -->

@pick 1 2 평가방법 | 그림 sw1grade
@pick 1 3 개발자대화4가지
@pick 1 4 로컬·클라우드 | 그림 sw1cloud
@pick 1 5 프론트·백엔드
@pick 1 7 개발도구5종류 | 그림 sw1tools
@pick 2 1 SDLC | 그림 sw2sdlc
@pick 2 4 생성형AI
@pick 2 6 Transformer·LLM | 그림 sw2models
@pick 2 8 Greedy·Sampling | 그림 sw2token
@pick 2 9 환각
@pick 2 11 파이썬으로Gemini | 그림 sw2api
@pick 3 1 인터프리터·컴파일러
@pick 3 3 API·API키
@pick 3 4 객체 | 그림 sw3obj
@pick 3 8 디스코드서버·채널 | 그림 sw3bot
@pick 3 9 봇만드는순서 | 그림 sw3steps
@pick 3 10 봇코드한줄씩
@pick 4 3 발표6주제 | 그림 sw4ax
@pick 5 2 봇기능3개
@pick 5 4 노션슬래시 | 그림 sw5notion
@pick 5 5 노션수식 | 그림 sw5formula
@pick 5 7 ProgressBar | 그림 sw5progress
@pick 6 2 NotionAPI준비
@pick 6 3 notion.py | 그림 sw6notion
@pick 6 6 구글도구 | 그림 sw6google
@pick 6 7 시트→메일 | 그림 sw6mail
@pick 7 2 형상관리SCM | 그림 sw7why
@pick 7 4 충돌이란
@pick 7 5 버전번호 | 그림 sw7ver
@pick 7 7 봇합치기 | 그림 sw7bot
@pick 7 9 저장소만들기 | 그림 sw7repo
@pick 8 ~봇_코드_한_장 🤖봇코드한장 | 그림 sw8exam
@pick 15 ~Git_실험실 🧪Git실험실
@pick 9 2 네구역 | 그림 sw9area
@pick 9 7 add·commit·log | 그림 sw9commit
@pick 9 9 push | 그림 sw9push
@pick 9 10 main·master
@pick 9 12 pull | 그림 sw9pull
@pick 10 1 init·clone | 그림 sw10start
@pick 10 5 파일네상태 | 그림 sw10state
@pick 10 6 .gitignore
@pick 10 8 diff·status | 그림 sw10diff
@pick 10 10 log·HEAD | 그림 sw10log
@pick 10 11 reset | 그림 sw10reset
@pick 11 2 브랜치=이름표 | 그림 sw11branch
@pick 11 3 브랜치명령 | 그림 sw11del
@pick 11 8 Fast-forward | 그림 sw11ff
@pick 11 9 Three-way | 그림 sw11three
@pick 11 10 로그읽기 | 그림 sw11log
@pick 12 2 충돌표시 | 그림 sw12conf
@pick 12 4 rebase | 그림 sw12rebase
@pick 12 6 squash | 그림 sw12squash
@pick 12 8 merge·rebase·squash | 그림 sw12three
@pick 12 10 PR | 그림 sw12pr
@pick 13 3 실습1팀PR | 그림 sw13team
@pick 13 4 🔥실습2 | 그림 sw13push
@pick 13 5 🔥실습3갈래 | 그림 sw13split
@pick 13 6 🔥실습3한줄로 | 그림 sw13line
@pick 13 7 🔥로그→명령 | 그림 sw13read
@pick 13 9 🔥실습4squash | 그림 sw13apple
@pick 14 1 포트폴리오순서 | 그림 sw14flow
@pick 14 5 Pages저장소 | 그림 sw14repo
@pick 14 6 파일올리기 | 그림 sw14up
@pick 14 7 사이트주소 | 그림 sw14url
@pick 15 ~외울_순서_한_장 📝답안한장 | 그림 sw15plan sw15cmd
@pick 15 ~엉뚱한_브랜치에 🧭엉뚱한브랜치 | 그림 sw15oops

@chip #flow 📦Git4영역
@chip #cmd ⌨️주차별명령어
@chip #scn 🧪실습1~4답지
@chip #concept 🔑merge·rebase비교

:::mcq 1
Q: 이 과목 성적에서 **가장 큰 비율** 을 차지하는 것은?
A: 중간고사(실습시험)
B: 기말고사(필기시험)
C: 출석
D: 발표
정답: B
해설: 기말 40% · 출석 30% · 중간 15% · 발표 10% · 팀워크 5% (1주차 2절)
:::

:::mcq 1
Q: **Git** 과 **GitHub** 의 설명이 바르게 짝지어진 것은?
A: Git = 저장소를 올려 두는 웹 서비스 · GitHub = 버전 관리 프로그램
B: Git = 버전 관리 프로그램 · GitHub = 저장소를 올려 두는 웹 서비스
C: 둘은 이름만 다르고 같은 프로그램
D: Git = 문서 도구 · GitHub = 채팅 도구
정답: B
해설: Git 은 내 PC 에서 버전을 기록하는 도구 · GitHub 는 그 저장소를 인터넷에 올려 함께 쓰는 곳 (1주차 7절 · 9주차 1절)
:::

:::mcq 2
Q: 포함 관계(큰 것 ⊃ 작은 것)로 옳은 것은?
A: 생성형 AI ⊃ 딥러닝 ⊃ 머신러닝 ⊃ AI
B: 머신러닝 ⊃ AI ⊃ 딥러닝 ⊃ 생성형 AI
C: 딥러닝 ⊃ 머신러닝 ⊃ AI ⊃ 생성형 AI
D: AI ⊃ 머신러닝 ⊃ 딥러닝 ⊃ 생성형 AI
정답: D
해설: 가장 큰 것이 AI · 그 안에 머신러닝(ML) → 딥러닝(DL) → 생성형 AI (2주차 4절)
:::

:::mcq 2
Q: 다음 토큰을 고를 때 **확률이 가장 높은 것만** 고르는 방법은?
A: Greedy
B: Sampling
C: Transformer
D: Prompt
정답: A
해설: Greedy = 늘 가장 높은 것 → 답이 거의 같음 · Sampling = 확률대로 뽑기 → 답이 조금씩 달라짐 (2주차 8절)
:::

:::mcq 3
Q: 파이썬처럼 코드를 **한 줄씩** 번역하며 바로 실행하는 것은?
A: 컴파일러
B: 라이브러리
C: 인터프리터
D: API
정답: C
해설: 인터프리터 = 한 줄씩 · 컴파일러 = 전체를 먼저 번역한 뒤 실행 (3주차 1절)
:::

:::mcq 3
Q: 디스코드 봇이 로그인할 때 쓰고 **남에게 보이면 안 되는** 값은?
A: Intents
B: 토큰(Token)
C: command_prefix
D: 채널 이름
정답: B
해설: 토큰 = 봇의 비밀번호 · 새면 남이 내 봇을 움직일 수 있어 다시 발급(Reset) · Intents = 봇이 받을 소식의 종류 (3주차 9절)
:::

:::mcq 4
Q: 생성형 AI 가 써 준 발표 초안에 **통계 숫자** 가 있을 때 먼저 할 일은?
A: 그대로 발표 자료에 넣기
B: 숫자를 보기 좋게 반올림하기
C: 그 숫자의 **출처부터** 확인하기
D: 다른 AI 에게 디자인을 맡기기
정답: C
해설: AI 는 그럴듯한 틀린 답(환각)을 만들 수 있음 → 숫자 · 출처는 사람이 확인 (2주차 9절 · 4주차)
:::

:::mcq 5
Q: `random.randint(1, 6)` 에서 나올 수 있는 값은?
A: 1 ~ 6 (양 끝 포함)
B: 1 ~ 5
C: 0 ~ 6
D: 0 ~ 5
정답: A
해설: `randint(a, b)` 는 a 와 b 를 **둘 다 포함** — 주사위 1 ~ 6 그대로 (5주차 2절)
:::

:::mcq 5
Q: 노션 수식에서 두 값이 **같은지** 비교하는 기호는?
A: `=`
B: `:=`
C: `=>`
D: `==`
정답: D
해설: 같다 = `==` · 다르다 = `!=` · 비교 결과는 체크박스(참 · 거짓)로 보임 (5주차 5절)
:::

:::mcq 6
Q: 노션 통합(API 키)을 만든 뒤, 코드로 **그 페이지에 글을 쓰려면** 꼭 해야 하는 것은?
A: 페이지를 웹에 게시하기
B: 그 페이지에 통합(연결) 권한 주기
C: 페이지를 새로 복제하기
D: 팀스페이스 만들기
정답: B
해설: 키 만들기 → **페이지에 연결 추가(권한)** → Page ID → 코드 · 권한이 없으면 키가 맞아도 못 씀 (6주차 2절)
:::

:::mcq 6
Q: 구글 시트를 자동화한 **Apps Script** 는 어떤 언어로 쓰나?
A: 파이썬
B: C
C: 자바스크립트
D: SQL
정답: C
해설: Apps Script = 구글 도구를 움직이는 **자바스크립트** · `onEdit(e)` · `GmailApp.sendEmail(…)` (6주차 7절)
:::

:::mcq 7
Q: 소프트웨어 형상관리(SCM)의 활동 4가지가 **아닌** 것은?
A: 화면 디자인
B: 버전 관리
C: 변경 관리
D: 시스템 빌딩
정답: A
해설: 버전 관리 · 시스템 빌딩 · 변경 관리 · 출시(배포) 관리 (7주차 2절)
:::

:::mcq 7
Q: 지금 버전이 `2.3.1` 일 때 **버그만 고쳐** 내면 다음 번호는?
A: `3.0.0`
B: `2.4.0`
C: `2.3.2`
D: `2.3.1`
정답: C
해설: `Major.Minor.Patch` — 버그 수정 = 맨 끝(Patch) +1 · 기능 추가 = Minor +1 · 안 맞게 바뀜 = Major +1 (7주차 5절)
:::

:::mcq 9
Q: 고친 파일이 GitHub 까지 가는 명령 순서는?
A: `git commit` → `git add .` → `git push`
B: `git add .` → `git push` → `git commit`
C: `git push` → `git add .` → `git commit`
D: `git add .` → `git commit` → `git push`
정답: D
해설: 작업 폴더 → (add) → 스테이징 → (commit) → 로컬 저장소 → (push) → 원격 저장소 (9주차 2절)
:::

:::mcq 9
Q: `git pull` 이 하는 일은?
A: fetch + merge
B: add + commit
C: init + clone
D: commit + push
정답: A
해설: 원격의 새 커밋을 가져와(fetch) 내 브랜치에 합침(merge) (9주차 12절 · 10주차 2절)
:::

:::mcq 10
Q: `git reset --soft HEAD^` 를 한 뒤의 모습은?
A: 파일 내용까지 하나 전으로 돌아감
B: 커밋만 취소되고 고친 것은 스테이징에 그대로
C: 커밋과 스테이징이 모두 취소됨
D: 원격 저장소의 커밋도 지워짐
정답: B
해설: soft = 커밋만 · mixed(기본) = 커밋 + 스테이징 · hard = 파일까지 · 원격은 안 바뀜 (10주차 11절)
:::

:::mcq 10
Q: **add 하기 전**, 파일의 어느 **줄** 이 바뀌었는지 보는 명령은?
A: `git status`
B: `git log`
C: `git diff`
D: `git init`
정답: C
해설: status = 어떤 파일 · diff = 어떤 줄 · log = 어떤 커밋 (10주차 7 ~ 10절)
:::

:::mcq 11
Q: **Fast-forward** 병합의 설명으로 옳은 것은?
A: 갈라지지 않아서 이름표만 앞으로 옮기고 새 커밋이 없다
B: 두 갈래를 잇는 병합 커밋이 늘 새로 생긴다
C: 반드시 충돌이 난다
D: 합친 브랜치가 자동으로 지워진다
정답: A
해설: 갈라졌으면 Three-way → `Merge branch …` 커밋이 생김 · 브랜치는 `git branch -d` 로 따로 지움 (11주차 8 · 9절)
:::

:::mcq 11
Q: `test` 의 작업을 `main` 에 합치려고 한다. `git merge test` 를 치기 **전에** 있어야 할 브랜치는?
A: `test`
B: `main`
C: 어느 브랜치든 상관없음
D: `origin`
정답: B
해설: 받을 쪽으로 이동한 뒤 가져올 것을 적음 → `git switch main` → `git merge test` (11주차 7절)
:::

:::mcq 12
Q: 충돌이 난 파일에서 `<<<<<<< HEAD` 와 `=======` 사이에 있는 것은?
A: 가져오는 브랜치의 내용
B: 두 브랜치가 갈라지기 전 내용
C: 원격 저장소의 내용
D: 지금 내가 있는 브랜치의 내용
정답: D
해설: 위 = HEAD(지금 브랜치) · 아래 = 가져오는 브랜치 — merge 할 때 기준 · rebase 할 때는 HEAD 쪽이 옮겨 갈 자리(main)의 내용 (12주차 2절 · 13주차 8절)
:::

:::mcq 12
Q: 이미 push 해서 **여러 명이 함께 쓰는 브랜치** 에는 하지 않는 것이 좋은 것은?
A: `git pull`
B: `git log`
C: `git rebase`
D: `git status`
정답: C
해설: rebase 는 커밋 번호를 새로 만듦 → 다른 사람의 기록과 어긋남 (권장 규칙 · 12주차 4절)
:::

:::mcq 13
Q: 작업 디렉토리의 변경 파일을 **스테이징 영역** 에 올리는 명령어는?
A: `git commit`
B: `git add .`
C: `git push`
D: `git status`
정답: B
해설: 작업 → 스테이징은 `git add .` · 스테이징 → 지역은 `git commit`
:::

:::mcq 13
Q: 원격 저장소를 복제해 **새 로컬 저장소** 를 만드는 명령어는?
A: `git pull`
B: `git init`
C: `git clone`
D: `git remote add`
정답: C
해설: `git clone 주소` · `git pull` 은 이미 있는 저장소에 변경을 가져와 병합
:::

:::mcq 13
Q: 여러 커밋을 **하나의 커밋으로 압축** 해 병합하는 것은?
A: `git merge --squash`
B: `git rebase`
C: fast-forward merge
D: `git pull`
정답: A
해설: `merge --squash` 후 `git commit` 으로 하나의 커밋이 됨
:::

:::mcq 13
Q: 브랜치의 **기반(base)을 옮겨 선형 이력** 을 만드는 명령어는?
A: `git merge`
B: `git switch`
C: `git squash`
D: `git rebase`
정답: D
해설: `git rebase` 는 이력을 한 줄로 펴 줌(커밋을 새로 씀) · `git squash` 라는 명령은 없음 (`git merge --squash`)
:::

:::mcq 13
Q: 새 브랜치를 **만들면서 동시에 전환** 하는 명령어는?
A: `git branch bug`
B: `git switch -c bug`
C: `git merge bug`
D: `git switch bug`
정답: B
해설: switch 의 `-c` 가 “생성 + 전환” · `git switch bug` 는 이미 있는 브랜치로만 전환
:::

:::mcq 13
Q: 로컬 main 을 원격에 **처음 올리며 추적관계를 설정** 하는 명령은?
A: `git push origin main`
B: `git pull origin main`
C: `git push -u origin main`
D: `git remote -v`
정답: C
해설: `-u`(= `--set-upstream`)로 이후엔 `git push` 만 쳐도 됨
:::

:::mcq 14
Q: GitHub Pages 로 **내 첫 사이트** 를 만들 때 저장소 이름은?
A: `index.html`
B: `portfolio.com`
C: `github.io`
D: `내아이디.github.io`
정답: D
해설: 이름이 내 아이디와 같아야 `https://내아이디.github.io` 로 열림 · Public · 첫 화면 파일 = `index.html` (14주차 5절)
:::

:::sa 1
Q: 인터넷 서버로 보내지 않고 **내 기기 안에서** 처리하는 AI 는?
답: 온디바이스 AI|온디바이스|On-Device AI|on device ai|on-device|온 디바이스
해설: 개인정보가 밖으로 안 나가고 인터넷이 없어도 됨 · 반대 = 클라우드 AI (1주차 4절)
:::

:::sa 2
Q: AI 가 **그럴듯하지만 틀린 답** 을 만드는 현상은?
답: 환각|할루시네이션|Hallucination|헐루시네이션|환각 현상
해설: 확률로 다음 말을 고르기 때문에 생김 → 숫자 · 출처는 직접 확인 (2주차 9절)
:::

:::sa 2
Q: RNN 이 먼 단어를 잊는 문제를 해결해서 LLM 의 바탕이 된 모델 구조는?
답: 트랜스포머|Transformer
해설: 문장 전체를 한꺼번에 보고 단어 사이 관계를 계산 (2주차 6절)
:::

:::sa 3
Q: 미리 만들어 둔 **코드 모음** 을 부르는 말은? (`pip install` 로 설치 → `import`)
답: 라이브러리|library|패키지|package
해설: 예 `discord.py` · `google-genai` (3주차 2절)
:::

:::sa 3
Q: 봇이 채팅 **내용을 읽으려면** 개발자 화면과 코드에서 켜야 하는 권한 이름은? (영어)
답: Intents|인텐트|인텐츠|Message Content Intent|메시지 콘텐츠 인텐트|Intent
해설: 개발자 사이트에서 Message Content Intent 켜기 + 코드 `intents.message_content = True` (3주차 9 · 10절)
:::

:::sa 5
Q: 노션에서 새 **블록** 을 만들려고 맨 먼저 치는 글자는?
답: /|슬래시|슬래쉬|slash
해설: `/표` `/할 일` 처럼 치면 목록이 나옴 (5주차 4절)
:::

:::sa 5
Q: 노션 수식에서 **열(속성)의 값** 을 불러오는 함수는?
답: prop|prop()|prop("이름")
해설: `prop("단가") * prop("수량")` 처럼 씀 (5주차 5절)
:::

:::sa 6
Q: 구글 시트에서 **칸을 고칠 때마다** 저절로 실행되는 Apps Script 함수 이름은?
답: onEdit|onEdit(e)|onEdit()
해설: `e` 에 고친 시트 · 행 · 열 정보가 들어 있음 (6주차 7절)
:::

:::sa 6
Q: Notion API 에서 **체크박스 할 일** 블록의 `type` 값은?
답: to_do|"to_do"
해설: `"checked": False` = 아직 안 한 일 (6주차 3절)
:::

:::sa 7
Q: 출시한 버전(커밋)에 `v1.0.0` 처럼 붙여 두는 **이름표** 는?
답: 태그|tag|git tag
해설: 브랜치는 커밋할 때마다 앞으로 움직이지만 태그는 그 커밋에 고정 (7주차 12절)
:::

:::sa 7
Q: Git 이 **관리하지 않을 파일** 이름을 적어 두는 파일의 이름은?
답: .gitignore|gitignore
해설: 비밀 키(`.env`) · 로그 · 빌드 결과 등 · 이미 올린 파일은 적어도 계속 관리됨 (7주차 11절 · 10주차 6절)
:::

:::sa 9
Q: `git remote add origin 주소` 에서 `origin` 은 원격 저장소의 무엇?
답: 별명|이름|별칭|alias|닉네임|별명(이름)
해설: 긴 주소 대신 부르는 이름 — 다른 이름을 써도 되지만 origin 이 관례 (9주차 9절 · 10주차 2절)
:::

:::sa 9
Q: `git init` 을 하면 폴더 안에 생기는 **숨김 폴더** 이름은?
답: .git
해설: 모든 커밋 기록이 이 안에 · 지우면 저장소가 아닌 보통 폴더가 됨 (9주차 5절)
:::

:::sa 10
Q: 막 만든 새 파일처럼 Git 이 **아직 관리하지 않는** 상태는?
답: 추적 안 됨|Untracked|추적되지 않음|추적 안함|언트랙|추적하지 않음|untracked files
해설: `git status` 에 `Untracked files` · `git status -s` 에 `??` → `git add` 하면 스테이지됨 (10주차 5절)
:::

:::sa 10
Q: **마지막 커밋의 메시지** 를 고치는 옵션은? (`git commit ____ -m "새 메시지"`)
답: --amend|amend
해설: 커밋 번호가 바뀜 → push 하기 전에만 (10주차 4절)
:::

:::sa 11
Q: 지금 내가 있는 브랜치(커밋)를 가리키는 **포인터** 의 이름은?
답: HEAD|헤드
해설: 로그의 `(HEAD -> main)` = 지금 main 에 있음 (11주차 2절)
:::

:::sa 11
Q: **원격** 저장소의 `test` 브랜치를 지우는 명령은?
답: git push origin -d test|git push origin --delete test|git push -d origin test|git push origin :test|git push --delete origin test
해설: 내 PC 쪽은 `git branch -d test` — 따로 지워야 함 (11주차 3 · 6절)
:::

:::sa 12
Q: **rebase** 를 하다 난 충돌을 고치고 `git add .` 까지 했다. 이어서 진행하는 명령은?
답: git rebase --continue
해설: 그만두고 처음으로 = `git rebase --abort` · merge 충돌은 `git commit` 으로 마무리 (12주차 4절 · 13주차 8절)
:::

:::sa 12
Q: GitHub 에서 PR 을 Merge 한 뒤 **내 PC 의 main** 을 최신으로 만드는 명령은?
답: git pull origin main|git pull
해설: 먼저 `git switch main` · 원격에서 합친 커밋이 내 PC 로 내려옴 (12주차 10절)
:::

:::sa 13
Q: 현재 폴더를 새 Git 로컬 저장소로 초기화하는 명령어는? (`.git` 생성)
답: git init
해설: 실습 2 의 첫 명령 · 이걸 안 하면 `not a git repository`
:::

:::sa 13
Q: 수정 / 추가 / 삭제된 파일 등 현재 **변경 상태** 를 확인하는 명령어는?
답: git status|git status -s
해설: `-s` = 짧게 보기
:::

:::sa 13
Q: 커밋 이력을 **그래프** 로 보려면? `git log --all --oneline ____`
답: --graph|graph
해설: `--all` = 모든 브랜치 · `--oneline` = 한 줄씩 · `--graph` = 갈래 그림
:::

:::sa 13
Q: 원격 저장소를 origin 이름으로 연결: `git remote ____ origin 주소`
답: add
해설: 확인 = `git remote -v` · 주소 바꾸기 = `git remote set-url origin 새주소`
:::

:::sa 13
Q: 원격 저장소의 변경사항을 가져와 로컬에 **병합** 하는 명령어는?
답: git pull|git pull origin main
해설: 가져오기만 = `git fetch`
:::

:::sa 13
Q: Git 4영역 중 `add` 와 `commit` 사이, **커밋 후보** 를 모아 두는 영역은? (= Index)
답: 스테이징 영역|스테이징|index|인덱스|staging area|staging|스테이지|스테이징 에어리어
해설: 여기 올라간 것만 다음 커밋에 들어감
:::

:::sa 13
Q: 원격에서 브랜치 병합을 **요청** 하고 코드 리뷰를 진행하는 GitHub 기능은?
답: Pull Request|풀리퀘스트|풀 리퀘스트|PR|피알
해설: base(받을 쪽) ← compare(가져올 쪽)
:::

:::sa 14
Q: 사이트 주소를 열었을 때 **첫 화면** 이 되는 파일 이름은?
답: index.html
해설: 저장소 맨 위 폴더에 · 모두 소문자(대문자면 404) (14주차 5 · 8절)
:::

:::oq 3 객체 — 데이터와 함수
```python
class Car:
    def __init__(self):
        self.engine = "V6"

    def start(self):
        return "출발"

car = Car()
print(car.engine)
print(car.start())
car.engine = "전기"
print(car.engine)
```
```output
V6
출발
전기
```
해설: `car.engine` 은 데이터라 괄호 없이, `car.start()` 는 함수라 괄호로 실행 → 돌려준 값 "출발" · 데이터는 나중에 바꿀 수 있어서 마지막은 **전기**
:::

:::oq 3 글 자르기 — 앞 5자만
```python
answer = "가나다라마바사"
if len(answer) > 5:
    answer = answer[:5]
print(answer)
print(len(answer))
```
```output
가나다라마
5
```
해설: 글자 수 7 > 5 는 참 → `answer[:5]` = 앞에서 5글자(0 ~ 4번) → 길이도 5 · 봇이 답을 1900자로 자르는 것과 같은 방법
:::

:::oq 3 break — exit 를 만나면 끝
```python
history = []
for question in ["안녕", "날씨 어때", "exit", "고마워"]:
    if question == "exit":
        break
    history.append(question)
print(history)
print(len(history))
```
```output
['안녕', '날씨 어때']
2
```
해설: 두 개를 담고 세 번째가 `exit` → `break` 로 반복이 끝남 → 네 번째 "고마워" 는 보지도 않음 → 목록에 2개
:::

:::oq 5 split — 띄어쓰기로 나누기
```python
choices = "짜장면 짬뽕 볶음밥"
options = choices.split()
print(options)
print(len(options))
print(options[0])
```
```output
['짜장면', '짬뽕', '볶음밥']
3
짜장면
```
해설: `split()` = 띄어쓰기로 잘라 목록으로 → 3개 · 번호는 0부터라 `options[0]` 은 첫 번째 짜장면
:::

:::oq 5 기본값 — 숫자를 안 쓰면 6
```python
def roll(number=6):
    return f"1 ~ {number}"

print(roll())
print(roll(20))
```
```output
1 ~ 6
1 ~ 20
```
해설: 값을 안 넣으면 기본값 6 · 넣으면 그 값(20) · f 글자의 `{number}` 자리에 값이 들어감 (`!roll` 과 `!roll 20`)
:::

:::oq 6 join — 칸 사이에 넣어 잇기
```javascript
const rowData = ["홍길동", 20, "축구"];
console.log(rowData.join(" | "));
console.log(rowData.length);
console.log(rowData[1]);
```
```output
홍길동 | 20 | 축구
3
20
```
해설: `join(" | ")` = 값 사이사이에만 ` | ` 를 넣어 한 줄 글로 · 개수 3 · 번호는 0부터라 `[1]` = 20 (Apps Script 메일 본문을 만드는 방법)
:::

:::oq 6 return — A열이 아니면 여기서 끝
```javascript
function onEdit(row, col) {
  if (col !== 1) return "메일 안 보냄";
  return row + "행 메일 보냄";
}
console.log(onEdit(2, 1));
console.log(onEdit(5, 3));
```
```output
2행 메일 보냄
메일 안 보냄
```
해설: 열 번호 1 = A열 → `col !== 1` 이 거짓이라 아래로 → 2행 메일 보냄 · C열(3)은 참이라 그 자리에서 `return` 하고 끝
:::

:::oq 9 > 와 >> — 덮어쓰기와 이어 쓰기
```bash
echo "one" > a.txt
echo "two" > a.txt
echo "three" >> a.txt
cat a.txt
```
```output
two
three
```
해설: 두 번째 `>` 가 one 을 지우고 two 로 새로 씀 → `>>` 는 뒤에 이어 씀 → two, three
:::

:::oq 9 checkout — 옛 버전으로 갔다가 돌아오기
```bash
git init -q -b main
echo "v1" > note.txt
git add .
git commit -q -m "first"
echo "v2" > note.txt
git add .
git commit -q -m "second"
git checkout -q HEAD~1
cat note.txt
git checkout -q -
cat note.txt
```
```output
v1
v2
```
해설: `HEAD~1` = 커밋 하나 전 → 폴더의 파일도 그때 내용 v1 · `git checkout -` = 바로 전에 있던 main 으로 돌아옴 → v2 (`-q` = 진행 글 안 보기)
:::

:::oq 10 status -s — 파일 상태 두 글자
```bash
git init -q -b main
echo "a" > a.txt
echo "b" > b.txt
git add a.txt
git status -s
```
```output
A  a.txt
?? b.txt
```
해설: `A` = 새 파일을 add 함(스테이지됨) · `??` = 추적 안 됨 — b.txt 는 add 를 안 해서
:::

:::oq 10 reset — soft 는 파일 그대로, hard 는 파일까지
```bash
git init -q -b main
echo "v1" > note.txt
git add .
git commit -q -m "first"
echo "v2" > note.txt
git add .
git commit -q -m "second"
git reset --soft HEAD^
cat note.txt
git commit -q -m "second again"
git reset -q --hard HEAD^
cat note.txt
```
```output
v2
v1
```
해설: `--soft` = 커밋만 취소 → 파일은 v2 그대로(스테이징에 남아 있어 바로 다시 커밋됨) · `--hard` = 파일까지 하나 전으로 → v1
:::

:::oq 11 git branch — 목록과 별표
```bash
git init -q -b main
echo "a" > a.txt
git add .
git commit -q -m "first"
git branch test
git switch -q -c func
git branch
```
```output
* func
  main
  test
```
해설: `*` = 지금 있는 브랜치 — `branch test` 는 만들기만, `switch -c func` 는 만들고 이동까지 → 별은 func · 순서는 가나다(abc) 순
:::

:::oq 11 브랜치마다 파일 내용이 다름 → merge
```bash
git init -q -b main
echo "first" > a.txt
git add .
git commit -q -m "first"
git switch -q -c test
echo "test" >> a.txt
git add .
git commit -q -m "test"
git switch -q main
cat a.txt
echo "---"
git merge -q test
cat a.txt
```
```output
first
---
first
test
```
해설: main 으로 돌아오면 test 에서 더한 줄이 안 보임(first 만) → 합친 뒤에는 두 줄 — 안 갈라졌으니 Fast-forward
:::

:::oq 12 충돌 표시 읽기
```bash
git init -q -b main
echo "base" > a.txt
git add .
git commit -q -m "base"
git switch -q -c test
echo "BBB" > a.txt
git add .
git commit -q -m "test"
git switch -q main
echo "AAA" > a.txt
git add .
git commit -q -m "main"
git merge test > log.txt
cat a.txt
```
```output
<<<<<<< HEAD
AAA
=======
BBB
>>>>>>> test
```
해설: 두 브랜치가 같은 줄을 다르게 고침 → 충돌 · `<<<<<<< HEAD` 아래 = 지금 브랜치(main)의 AAA · `=======` 아래 = 가져오는 test 의 BBB (`> log.txt` = merge 가 찍는 글은 파일로)
:::

:::oq 12 squash — 커밋 세 개를 하나로
```bash
git init -q -b main
echo "0" > a.txt
git add .
git commit -q -m "first"
git switch -q -c apple
echo "1" >> a.txt
git add .
git commit -q -m "apple 1"
echo "2" >> a.txt
git add .
git commit -q -m "apple 2"
git switch -q main
git merge --squash apple > log.txt
git log --format=%s
echo "---"
git commit -q -m "apples"
git log --format=%s
```
```output
first
---
apples
first
```
해설: `--squash` 만 하면 커밋이 아직 없음(first 하나) → `commit` 을 따로 해야 새 커밋 하나가 생김 · apple 1 · 2 는 main 로그에 안 보임 (`--format=%s` = 메시지만, 위가 최신 · `> log.txt` = merge 가 찍는 글은 파일로)
:::

:::oq 13 실습 3 — rebase 두 번 뒤의 순서
```bash
git init -q -b main
echo "0" > code.txt
git add .
git commit -q -m "first"
git branch function
git branch bugfix
echo "m" > main.txt
git add .
git commit -q -m "main"
git switch -q function
echo "f" > function.txt
git add .
git commit -q -m "function"
git switch -q bugfix
echo "b" > bugfix.txt
git add .
git commit -q -m "bugfix"
git switch -q main
git rebase -q bugfix
git switch -q function
git rebase -q main
git log --format=%s
```
```output
function
main
bugfix
first
```
해설: main 을 bugfix 위로 → function 을 main 위로 → 한 줄이 됨 · 위가 최신이라 function → main → bugfix → first
:::

:::oq 13 branch 만 하고 커밋하면 어디에?
```bash
git init -q -b main
echo "0" > a.txt
git add .
git commit -q -m "first"
git branch apple
echo "1" >> a.txt
git add .
git commit -q -m "apple"
git log --format=%s main
echo "---"
git log --format=%s apple
```
```output
apple
first
---
first
```
해설: `git branch apple` 은 만들기만 — 아직 main 에 있어서 커밋이 main 에 들어감 · apple 은 first 에 그대로 → 이동은 `git switch apple`
:::
