# Git 첫걸음 — init · add · commit · log · checkout → GitHub 에 push · clone · pull

> 자료: 9주차 폴더 `lecture09.pdf`(49쪽 · 표지에는 Lecture 07 이라고 적힘 · 펜 필기 없음) · 실습 3 화면 캡처(내가 5월 4일에 실제로 한 것) · 명령 결과는 Git 2.54 로 직접 돌려 봄

## 🎨 9주차 그림으로 보기
🎬 [9주차 그림](anim/SW개발도구활용-그림정리.html?week=9)

## 🧪 Git 실험실 — 버튼으로 눌러 보기
🎬 [🧪 Git 실험실 — init · add · commit 눌러 보기](anim/SW개발도구활용-Git실험실.html?tab=basic&start=two)

- `init` → `add` → `commit` 을 누르면 파일이 **작업 폴더 → 스테이징 → 로컬 저장소**로 옮겨 가는 게 보임 · 검은 칸에 명령을 직접 쳐도 됨

## 1. Git 과 GitHub 의 차이 (3쪽)

| | **Git** | **GitHub** |
|---|---|---|
| 무엇 | 버전을 관리하는 **프로그램** | Git 저장소를 올려 두고 나누는 **서비스** |
| 어디서 | 내 PC (로컬) | 인터넷 (원격) |
| 하는 일 | 바뀐 기록 남기기 · 브랜치 · 커밋 | 저장소 보관 · 코드 공유 · 협업 |
| 대표 | `git add` `git commit` `git branch` `git log` | 저장소 만들기 · Pull Request · 이슈 · 리뷰 |

- 흐름: 코드 쓰기 → `git add` · `git commit` → `git push` 로 GitHub 에 올리기 → 다른 사람과 리뷰 · 병합
- 가입 · 학생 인증 · Copilot(4 ~ 6쪽) = 7주차와 같음 → [7주차 14번](SW개발도구활용-7주차.html)
- 윈도우 설치(7쪽) = [git-scm.com/downloads](https://git-scm.com/downloads) → 설치하면 **Git Bash** 가 같이 깔림

## 2. 파일이 지나가는 네 구역 (8 · 9쪽)

| 구역 | 뜻 | 들어가는 방법 |
|---|---|---|
| **작업 폴더** Working Directory | 실제 파일이 있는 곳 | 파일을 고치고 저장 |
| **스테이징 영역** Staging Area (= Index) | **다음 커밋에 넣을 것만** 골라 두는 곳 | `git add` |
| **로컬 저장소** Local Repository | 커밋(버전) 기록이 쌓이는 곳 = `.git` 폴더 안 | `git commit` |
| **원격 저장소** Remote Repository | 서버에 있는 저장소 (GitHub · GitLab) | `git push` |

- 저장소(Repository · Repo) = 파일 + 바뀐 기록을 **프로젝트 하나 단위**로 묶은 것
- 왜 두 번(add → commit)에 나눌까? → 고친 파일이 여러 개여도 **이번 버전에 넣을 것만** 고를 수 있게

## 3. 기본 명령 7개 (10 · 13쪽)

| 명령 | 하는 일 | 이동 |
|---|---|---|
| `git init` | 이 폴더를 저장소로 만들기 (`.git` 생김) | 시작 |
| `git clone 주소` | 원격 저장소를 통째로 받기 (처음 **한 번**) | 원격 → 로컬 |
| `git add 파일` | 커밋할 것 고르기 | 작업 폴더 → 스테이징 |
| `git commit -m "메시지"` | 버전 하나로 저장 | 스테이징 → 로컬 저장소 |
| `git push 원격 브랜치` | 커밋을 서버에 올리기 | 로컬 → 원격 |
| `git pull 원격 브랜치` | 서버의 새 커밋 받기 (= **fetch + merge**) | 원격 → 로컬 |
| `git log` | 커밋 기록 보기 | — |

## 4. 폴더 · 파일을 다루는 기본 명령 (14 · 15쪽)
- `git` 으로 시작하지 않음 = Git 명령이 아니라 **Git Bash(리눅스식 창)의 명령**

| 명령 | 하는 일 | 명령 | 하는 일 |
|---|---|---|---|
| `pwd` | 지금 폴더 위치 보기 | `mkdir 폴더` | 폴더 만들기 |
| `ls` | 파일 목록 | `echo "글" > 파일` | 새로 쓰기 (**있던 내용은 지워짐**) |
| `ls -a` | **숨김 파일까지** (`.git` `.env`) | `echo "글" >> 파일` | 뒤에 **이어** 쓰기 |
| `cd 폴더` | 그 폴더로 들어가기 | `cat 파일` | 내용 보기 |
| `cd ..` | 한 단계 위로 | `rm 파일` | 파일 지우기 |
| `cd ~` | 홈 폴더로 | `rm -r 폴더` | 폴더를 안에 든 것까지 지우기 |

```bash
mkdir test              # test 폴더 만들기
cd test                 # test 안으로 들어가기
echo "dd" > a.txt       # a.txt 를 새로 만들고 dd 쓰기
echo "hi" >> a.txt      # 뒤에 이어 쓰기 → dd, hi 두 줄
cat a.txt               # 내용 보기
echo "new" > a.txt      # > 하나 = 덮어쓰기 → 앞의 두 줄이 사라짐
cat a.txt               # 내용 보기 → new 만 남음
cd ..                   # 한 단계 위로 나오기
rm -r test              # 폴더를 안에 든 것까지 지우기
```

```output
dd
hi
new
```

- ⚠️ `rm -rf 폴더` = 묻지 않고 바로 지움 — 휴지통에도 안 감 → 폴더 이름을 두 번 확인하고 치기

## 5. 로컬 저장소 만들기 — git init (16 ~ 19쪽)
- **① 폴더 만들기** — `myproject` 폴더 → 그 안에 `README.txt` 만들고 소개 글 쓰기
- **② Git Bash 열기** — 폴더에서 **Shift + 우클릭 → Open Git Bash here**
- **③ `git init`** — `Initialized empty Git repository in …/myproject/.git/` 이 나오면 성공
- `.git` = **숨김 폴더** · 버전 기록과 원격 주소가 모두 이 안에 있음 = 로컬 저장소
- 명령 줄 끝의 **`(main)`** = 지금 브랜치 이름 → `(master)` 로 보이면 10번처럼 바꾸기
- 이미 만든 폴더에서 또 치면 `Reinitialized existing Git repository` → 기록은 그대로 (직접 확인)

## 6. 사용자 정보 등록 — git config (20 · 21쪽)
- 커밋마다 **누가** 했는지 남기려고 이름과 메일을 적어 둠 (GitHub 계정과 같게)

| | 이 저장소에만 (local) | 이 컴퓨터 전부 (global) |
|---|---|---|
| 이름 | `git config user.name "이름"` | `git config --global user.name "이름"` |
| 메일 | `git config user.email "메일"` | `git config --global user.email "메일"` |
| 적히는 곳 | `.git/config` | 홈 폴더의 `.gitconfig` |
| 확인 | `cat .git/config` | `git config --list` |

- 둘 다 적혀 있으면 → **저장소에 적은 것(local)이 이김** (직접 확인)
- 안 적고 커밋하면 → `*** Please tell me who you are.` 라고 하고 멈춤 (Git 이 스스로 못 알아낼 때)
- 🤖 학교처럼 같이 쓰는 PC 는 다 쓰고 `git config --global --unset user.name` (메일도) 으로 지우기

## 7. 커밋 두 번 하기 — git add · git commit · git log (22 ~ 25쪽)

```bash
git add README.txt                  # README.txt 를 다음 커밋에 넣겠다고 고르기
git commit -m "프로젝트 설명 추가"    # 고른 것을 버전 하나로 저장 · -m 뒤는 설명 글
# → README.txt 맨 앞에 "동양미래대학교" 를 더 쓰고 저장
git add README.txt                  # 고칠 때마다 다시 고르기
git commit -m "학교정보 추가"        # 두 번째 버전으로 저장
git log                             # 커밋 기록을 새것부터 보기
```

```text
[main (root-commit) 75c2e2d] 프로젝트 설명 추가
 1 file changed, 1 insertion(+)
 create mode 100644 README.txt

[main 615a49c] 학교정보 추가
 1 file changed, 1 insertion(+), 1 deletion(-)

commit 615a49c7e26a9eccefc422f3c546b7fcbf23e23b (HEAD -> main)
Author: 홍길동 <hong@example.com>
Date:   Mon May 4 14:15:00 2026 +0900

    학교정보 추가

commit 75c2e2dc8c7065c9cb93cdf5e99ead4a6a609b97
Author: 홍길동 <hong@example.com>
Date:   Mon May 4 14:10:00 2026 +0900

    프로젝트 설명 추가
```

- 읽는 법
  - `[main (root-commit) 75c2e2d]` = 브랜치 이름 · **첫 커밋** 표시 · **커밋 번호 앞 7자리**
  - `1 insertion(+), 1 deletion(-)` = 한 줄을 고침 (Git 은 줄 단위로 세서 옛 줄 빼기 + 새 줄 넣기)
  - `HEAD -> main` = 지금 내가 서 있는 곳
- 한 줄씩 짧게 = `git log --oneline` · 고친 파일을 전부 고르기 = `git add .`
- `add` 를 빼먹고 커밋하면 → 커밋이 안 되고 `(use "git add" to track)` 이라고 알려 줌 (직접 확인)

## 8. 예전 버전으로 갔다가 돌아오기 — git checkout (26 ~ 28쪽)

```bash
git checkout 75c2e2d    # 첫 번째 커밋 때로 가기 (번호 앞 7자리)
cat README.txt          # 파일 내용이 그때 글로 바뀜 → “동양미래대학교” 가 없음
git checkout -          # 바로 전에 있던 곳(main)으로 돌아오기
cat README.txt          # 다시 최신 글 → “동양미래대학교” 가 있음
```

- `You are in 'detached HEAD' state` 는 **오류가 아님** — 브랜치가 아니라 커밋 하나를 **구경하는 중**이라는 안내
- 28쪽은 “두 번째 커밋 번호 **또는** `-`” → 번호로 가면 내용은 최신이지만 **아직 구경하는 상태** (직접 확인) → `git checkout -` 이나 `git checkout main` 을 쓰기
- ⚠️ 옛 커밋을 구경하다가 거기서 커밋하면 → main 으로 돌아왔을 때 **그 커밋은 main 에 없음** (직접 확인 · Git 이 `you are leaving 1 commit behind` 라고 알려 줌)
- ⚠️ 고치고 커밋 안 한 채 옮기려 하면 → `Your local changes … would be overwritten by checkout` 이라며 멈춤 → **커밋부터**

## 9. GitHub 에 올리기 — git push (11 · 29 ~ 33쪽)
- **① 원격 저장소 만들기** — GitHub `+` → **New repository** → 이름 · 설명 · Public / Private → Create repository
  - 내 PC 에 이미 커밋이 있으면 **Add a README file 은 체크하지 않기** → 체크하고 만들면 push 가 `! [rejected] main -> main (fetch first)` 로 막힘 (직접 확인)
- **② 연결하고 올리기** — 화면 아래쪽 “push an existing repository” 세 줄 (31 · 32쪽)

```bash
git remote add origin 주소     # 원격 저장소 주소를 origin 이라는 별명으로 등록
git branch -M main            # 지금 브랜치 이름을 main 으로 바꾸기
git push -u origin main       # 내 커밋을 origin 의 main 으로 올리기 (처음엔 로그인 창)
```

```text
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

- **③ 확인** — GitHub 페이지 새로고침 → 파일과 “2 Commits” 가 보임
- **Remote Name** = 원격 저장소에 붙인 **별명** (11쪽)
  - `git push origin main` → **origin** = 어느 저장소로 · **main** = 어느 브랜치를
  - `git clone` 으로 받으면 `origin` 이 자동으로 붙음 · 다른 저장소를 더 넣을 땐 `upstream` `backup` 같은 이름
  - 등록한 주소 보기 = `git remote -v` · 주소 고치기 = `git remote set-url origin 새주소`
- `-u` = 올리면서 **짝을 기억** → 다음부터 `git push` 만 쳐도 됨
  - `-u` 없이 올린 뒤 `git push` 만 치면 → `fatal: The current branch main has no upstream branch.` (직접 확인)

## 10. 기본 브랜치 — main 과 master (12 · 34 ~ 36 · 47쪽)
- **브랜치** = 독립된 작업 공간
  - **main** = 다 만든 안정된 코드 (사용자에게 나가는 버전) · 수정은 최소로
  - **개발용 브랜치** (예: `feature/login`) = 새 기능을 만들고 시험하는 곳 → 검토한 뒤 main 에 **병합(merge)**
- GitHub 새 저장소의 기본 이름: 2020년 9월까지 **master** → 10월부터 **main** (35쪽) · 그 전에 만든 저장소 이름은 안 바뀜
- 내 PC 의 `git init` 은 설정이 없으면 **아직 master** 로 만듦 (직접 확인 · [공식 문서](https://git-scm.com/docs/git-init)에 Git 3.0 부터 main 예정)

```bash
git branch -m master main                    # master 를 main 으로 이름 바꾸기 (47쪽)
git branch -M main                           # 지금 브랜치를 main 으로 · -M = 강제로 (36쪽)
git config --global init.defaultBranch main  # 앞으로 만드는 저장소는 처음부터 main
```

- `-m` 과 `-M` 차이: 이미 `main` 이 있으면 `-m` 은 `a branch named 'main' already exists` 로 멈추고 `-M` 은 덮어씀 (직접 확인)
- 이 이름 바꾸기는 **내 PC 에만** 적용 → 원격에는 push 해야 반영

## 11. 저장소 내려받기 — git clone (37 ~ 42쪽)
- 실습: 내 폴더를 통째로 지우고 GitHub 에서 다시 받기 → 지우기 전에 **Git Bash · 메모장 창을 모두 닫기**
- 주소 = 저장소 페이지의 **Code** 버튼 → HTTPS → 복사

```bash
git clone 주소       # 원격 저장소를 통째로 받기 → 저장소 이름의 폴더가 생김
cd myproject        # 받은 폴더 안으로 들어가기 (안 들어가면 git 명령이 안 됨)
ls                  # 파일이 잘 왔는지 보기
```

- 들어간 뒤 명령 줄 끝에 **`(main)`** 이 보이면 성공 · 위로 나오기 = `cd ..`
- clone 은 **처음 한 번만** → 그 뒤에 바뀐 것은 `git pull`
- 같은 폴더에서 또 clone 하면 → `destination path 'myproject' already exists and is not an empty directory.`
- **Download ZIP** 으로 받으면 `.git` 이 없어서 원격과 연결이 안 됨 → `git pull` 이 `not a git repository` 로 실패 → 꼭 clone

## 12. GitHub 에서 고친 것 받기 — git pull (43 ~ 45쪽)
- **GitHub 에서 고치기** — 파일 이름 클릭 → 연필(Edit) → 내용 고치기 → **Commit changes…** → 메시지 → Commit changes (원격에서 바로 커밋)
- 원격이 바뀌어도 **내 PC 는 그대로** (자동 동기화 X) → `git pull origin main` 을 쳐야 바뀜

```text
Updating 615a49c..d403376
Fast-forward
 README.txt | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

- 읽는 법: `615a49c..d403376` = 이 커밋에서 저 커밋까지 받음 · `Fast-forward` = 내 쪽에 새 커밋이 없어서 **앞으로 감기만** 함 (11주차)
- 받을 게 없으면 `Already up to date.`

## 13. 실습 1 · 2 — 초기화 · 삭제 · 환경설정 (46 ~ 48쪽)

```bash
git init                             # 빈 폴더 lec8 을 저장소로 만들기
ls -a                                # 숨김 폴더까지 보기 → .  ..  .git
rm -rf .git                          # 저장소 지우기 (기록이 모두 사라짐)
ls -a                                # 다시 보기 → .  .. 만 남음 = 그냥 폴더
```

- `.git` 을 지운 뒤 `git status` 를 치면 → `fatal: not a git repository` (직접 확인)

```bash
git init                             # 다시 저장소로 만들기
git config user.name "홍길동"         # 이 저장소에서 쓸 이름
git config user.email "hong@example.com"  # 이 저장소에서 쓸 메일
cat .git/config                      # 설정 파일 열어 보기
```

```text
[core]
	repositoryformatversion = 0
	filemode = true
	bare = false
	logallrefupdates = true
[user]
	name = 홍길동
	email = hong@example.com
```

- `[user]` 아래에 이름 · 메일이 보이면 성공 (`[core]` 줄 몇 개는 윈도우와 맥이 조금 다름)

## 14. 실습 3 — 개발자 두 명이 한 저장소로 (49쪽)
- 폴더 두 개 `userA` · `userB` 를 만들고 Git Bash 도 두 개 → 진짜 두 사람처럼 하기

| 차례 | userA (개발자 1) | userB (개발자 2) |
|---|---|---|
| 1 | `git clone 주소` → `cd myproject` | `git clone 주소` → `cd myproject` |
| 2 | README.txt 고치고 저장 | (아직 옛 내용) |
| 3 | `git add README.txt` | |
| 4 | `git commit -m "과제하는중..."` | |
| 5 | `git push origin main` | (여전히 옛 내용) |
| 6 | | `git pull origin main` → **같아짐** |

- 📝 내가 한 화면(5월 4일): A 에서 `187c015..c3ad58a  main -> main` 으로 올라감 → B 에서 `git pull` 하니 똑같이 `187c015..c3ad58a` · `Fast-forward` · `README.txt | 2 +-`
- 같은 번호(`c3ad58a`)가 양쪽에 나오면 = 두 사람이 **같은 버전**

## 15. 막히면 — 오류 글자로 찾기

| 화면에 나온 글 | 왜 | 이렇게 |
|---|---|---|
| `not a git repository` | 저장소 폴더가 아님 | `cd 폴더` 로 들어가기 · 처음이면 `git init` |
| `nothing added to commit` | `git add` 를 안 함 | `git add 파일` → 다시 commit |
| `Please tell me who you are` | 이름 · 메일이 없음 | 6번처럼 `git config` |
| `remote origin already exists` | origin 을 두 번 등록 | `git remote -v` 로 보고 `set-url` 로 고치기 |
| `'origin' does not appear to be a git repository` | 원격을 등록 안 함 | `git remote add origin 주소` |
| `rejected … (fetch first)` | 원격에 내게 없는 커밋이 있음 | `git pull` 먼저 (10주차) |
| `has no upstream branch` | 짝을 안 정함 | `git push -u origin main` |

## 16. 핵심 요약
- **작업 폴더 → (add) → 스테이징 → (commit) → 로컬 저장소 → (push) → 원격 저장소**
- 원격 → 로컬: 처음 = **clone** · 그다음 = **pull**(= fetch + merge)
- `git init` = `.git` 만들기 · `git log` = 기록 보기 · `git checkout 번호` = 그때로 가 보기 · `git checkout -` = 돌아오기
- `git remote add origin 주소` → `git branch -M main` → `git push -u origin main`
- origin = 원격 저장소의 **별명** · main = 기본 **브랜치** 이름
