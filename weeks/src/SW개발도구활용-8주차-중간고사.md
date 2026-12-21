# 중간고사 실습시험 정리 (1 ~ 7주차 반영)

> 자료: 8주차 폴더 `실습시험 시 파일제출 안내`(공지 화면 · `동영상녹화가이드.pdf` 4쪽 · 약 7초짜리 녹화 예시 영상 — 영상은 못 열어 봄) · 7주차 `lecture07.pdf` 2쪽 시험 안내

:::exam
일시 :: 4월 27일(월) 14:00 ~ 16:50 · 3-210 (평소 수업 시간)
🗂 시험 범위 :: lec01 ~ lec07 (사이트 1 ~ 7주차)
💻 시험 방식 :: **오픈북 실습시험** — 인터넷 / AI 사용 가능 · 문제와 자리 배치는 시험 날 공개
⏰ 진행 :: 준비 60분 (Notion / Google / Discord 로그인) → 시험 50분 → 실습 내역 확인
🎥 제출 :: **동영상 파일로 내는 문항이 있음** — 문제마다 장치 이름이 보이게 찍고 시작
📊 성적 비율 :: **중간고사 15% (실습시험)** · 기말고사 40% (필기시험) · 출석 30% · 발표 10% · 팀워크 5%
📌 :: 실제 시험 문제 · 내가 낸 답 · “여기서 나온다” 고 찍어 준 말은 폴더에 없음 → 확인 못 함 · 아래는 1 ~ 7주차 실습을 한곳에 모은 것
:::

:::toc

## 📋 1 ~ 7주차 핵심 한눈에

| 주차 | 주제 | 꼭 알 것 |
|---|---|---|
| [1](SW개발도구활용-1주차.html) | 오리엔테이션 | 로컬 ↔ 클라우드 · 클라이언트(요청) ↔ 서버(응답) · 협업 도구 5종류 |
| [2](SW개발도구활용-2주차.html) | 생성형 AI | SDLC 5단계 · AI ⊃ ML ⊃ DL · Greedy ↔ Sampling · 환각 · Gemini API |
| [3](SW개발도구활용-3주차.html) | Discord 봇 | API 키 · 토큰 · Intents · OAuth2 초대 · `!hello` · `!ask` |
| [4](SW개발도구활용-4주차.html) | 기술 세미나 | AX 최신 동향 개인 발표 |
| [5](SW개발도구활용-5주차.html) | Notion | `/` 블록 · 데이터베이스 보기 5가지 · 수식 · 팀스페이스 · `!roll` · `!pick` |
| [6](SW개발도구활용-6주차.html) | Google Workspace | Notion API `!write` · 드라이브 공유 · 설문 → 시트 · Apps Script 메일 |
| [7](SW개발도구활용-7주차.html) | 버전 관리 · Git | SCM 4활동 · 충돌 · Major.Minor.Patch · 저장소 · 봇 팀 실습 |

## 🎥 시험 녹화 순서 (동영상 녹화 가이드)
1. Windows 검색 → **PC 이름 보기** → 장치 이름(`210-NN` 모양) 창을 **켜 두기**
2. Windows 검색 → **캡처 도구**(cap) → 위쪽 **동영상 버튼**
3. **Windows + Shift + R** → 녹화할 곳 고르기 → **녹화 시작** → **3초 뒤**에 시작됨
4. 녹화가 시작되면 **장치 이름 창이 보이게 먼저 찍고** → 이어서 실습 — **모든 실습 문제마다 똑같이**
5. 끝나면 완료 창 → 오른쪽 위 메뉴 → **녹화 폴더 열기** 로 파일 확인

- 공지 화면의 빨간 글씨 = “동영상 녹화 시, 장치 이름(MMM-NN)을 영상에 기록한 후, 실습 진행”

## 🧪 그동안 한 실습 한눈에

| 주차 | 실습 | 핵심 |
|---|---|---|
| 2 | 서비스 제안서 | 이름 → 문제 → 사용자 → 핵심 기능 3개 → 화면 → 기대 효과 |
| 2 | AI 로 제안서 · 앱 만들기 | 화면 `fetch` → Flask → Gemini API → JSON |
| 3 | 문장으로 쓰는 가계부 | “커피 4500원 썼어” → AI 가 분석 → 표 · 차트 |
| 3 | 봇 만들기 | `!hello` · `!ask 질문` |
| 5 | 봇 기능 3개 | `!roll` · `!pick` · `!fighting` |
| 5 | 구매 목록 수식 | `substring` · `*` · `toNumber` · `if` |
| 5 | Progress Bar | 체크수 → `substring` 으로 막대 |
| 6 | `!write` 할 일 | 디스코드 → 봇 → Notion API → 체크박스 |
| 6 | 설문 → 메일 | Forms → Sheets → Apps Script 트리거 → 메일 |
| 7 | 봇 팀 실습 | `!cat` · `!fun` · `!today` · `!coffee` 합치기 |

## 🤖 봇 코드 한 장 — 명령 10개 모두
- 설치: `pip install discord.py google-generativeai notion_client`
- 맨 위 4칸만 내 것으로 바꾸고 `python bot.py` — 안 쓰는 명령은 지워도 됨

```python
import random                                                     # 무작위 뽑기
import datetime                                                   # 오늘 날짜
import discord                                                    # 디스코드 라이브러리
from discord.ext import commands                                  # !명령어 도구
import google.generativeai as genai                               # Gemini (수업에서 쓴 예전 라이브러리)
from notion_client import Client                                  # 노션 API

DISCORD_TOKEN = "본인의 Discord Token"                             # 디스코드 개발자 포털 → 봇 → 토큰
GEMINI_API_KEY = "본인의 API KEY"                                  # Google AI Studio 에서 발급
NOTION_KEY = "my-notion-key"                                      # 노션 통합의 시크릿 (한글이 남아 있으면 바로 오류)
PAGE_ID = "본인의 PAGE ID"                                         # 노션 페이지 주소 끝 32글자

genai.configure(api_key=GEMINI_API_KEY)                           # Gemini 에 키 등록
model = genai.GenerativeModel("gemini-3-flash-preview")           # 쓸 모델
notion = Client(auth=NOTION_KEY)                                  # 노션에 연결

intents = discord.Intents.default()                               # 봇이 받을 소식의 기본값
intents.message_content = True                                    # 채팅 내용 읽기 켜기 (꼭)
bot = commands.Bot(command_prefix="!", intents=intents)           # ! 로 시작하면 명령

@bot.event
async def on_ready():                                             # 로그인되면 한 번
    print(f"봇 로그인됨: {bot.user}")                               # 터미널에 표시

@bot.command()                                                    # !hello
async def hello(ctx):
    await ctx.send("안녕하세요!")                                   # 같은 채널에 답하기

@bot.command()                                                    # !ask 질문
async def ask(ctx, *, question):                                  # * 뒤 = 띄어쓰기까지 나머지 글 전부
    await ctx.send("생각 중...")
    try:
        answer = model.generate_content(question).text            # Gemini 에게 물어서 글만
        await ctx.send(answer[:1900])                             # 1900자까지만 (한도 2000자)
    except Exception as e:                                        # 오류가 나도 봇은 안 꺼짐
        await ctx.send(f"오류 발생: {e}")

@bot.command()                                                    # !roll 또는 !roll 20
async def roll(ctx, number: int = 6):                             # 숫자를 안 쓰면 6
    await ctx.send(f"🎲 주사위 결과: {random.randint(1, number)}")   # 1 ~ number (양 끝 포함)

@bot.command()                                                    # !pick 짜장면 짬뽕
async def pick(ctx, *, choices: str):
    options = choices.split()                                     # "짜장면 짬뽕" → ['짜장면', '짬뽕']
    if len(options) < 2:                                          # 하나뿐이면 고를 게 없음
        return await ctx.send("🤔 최소 2개 이상 입력해 주세요!")
    await ctx.send(f"✅ 제 선택은... {random.choice(options)}입니다!")

@bot.command()                                                    # !fighting
async def fighting(ctx):
    messages = ["오늘 하루도 고생 많았어요! 🌈", "지금 잘하고 있어요. ✨"]
    await ctx.send(f"📢 {ctx.author.name}님! {random.choice(messages)}")   # 부른 사람 이름 + 문구

@bot.command()                                                    # !cat
async def cat(ctx):
    await ctx.send("멍멍")

@bot.command()                                                    # !fun
async def fun(ctx):
    jokes = ["우유가 아프면? 앙팡", "세상에서 가장 가난한 왕은? 최저임금"]
    await ctx.send(random.choice(jokes))                          # 하나 뽑기

@bot.command()                                                    # !today
async def today(ctx):
    now = datetime.datetime.now()                                 # 지금 날짜 · 시각
    await ctx.send(now.strftime("📅 오늘은 %Y년 %m월 %d일입니다."))

@bot.command()                                                    # !coffee
async def coffee(ctx):
    menus = ["아메리카노", "카페라떼", "바닐라라떼", "콜드브루"]
    await ctx.send(f"☕ 오늘의 추천: {random.choice(menus)}")

@bot.command()                                                    # !write 할 일
async def write(ctx, *, content: str):
    try:
        notion.blocks.children.append(                            # 노션 페이지 맨 아래에 추가
            block_id=PAGE_ID,
            children=[{
                "object": "block", "type": "to_do",               # 체크박스 한 줄
                "to_do": {
                    "rich_text": [{"type": "text", "text": {"content": content}}],
                    "checked": False,                             # 체크 안 된 상태
                },
            }],
        )
        await ctx.send(f"📝 Notion에 추가됨: {content}")
    except Exception as e:
        await ctx.send(f"❌ Notion 추가 중 오류 발생: {e}")

bot.run(DISCORD_TOKEN)                                            # 맨 마지막에 한 번 → 계속 켜져 있음
```

- 위 코드를 그대로 읽어 명령만 돌려 본 결과 (discord.py 2.7.1 · 서버 · Gemini · 노션 접속은 가짜로 대신함)

| 채팅 | 봇 |
|---|---|
| `!roll` / `!roll 20` | `🎲 주사위 결과: 2` / `19` (칠 때마다 다름) |
| `!pick 짜장면 짬뽕` | `✅ 제 선택은... 짜장면입니다!` |
| `!pick 짜장면` | `🤔 최소 2개 이상 입력해 주세요!` |
| `!today` | `📅 오늘은 2026년 12월 21일입니다.` |
| `!write 과제하기` | `📝 Notion에 추가됨: 과제하기` |
| `!Hello` | 답 없음 (대문자 → 다른 이름) |

- `!help` 는 안 만들어도 됨 — discord.py 가 기본으로 넣어 주는 **명령 목록 보기**

## 🆘 막히면 — 오류 글자로 찾기

| 터미널 · 채널에 뜨는 말 | 뜻 | 할 일 |
|---|---|---|
| `ModuleNotFoundError: No module named 'discord'` | 라이브러리가 없음 | `pip install discord.py` |
| `LoginFailure: Improper token has been passed.` | 토큰이 틀림 | 포털 → 봇 → **토큰 초기화** → 다시 복사 |
| `PrivilegedIntentsRequired: … requesting privileged intents …` | 포털에서 Intents 를 안 켬 | 봇 화면 → **Message Content** 켜기 → 저장 |
| `Privileged message content intent is missing …` | 코드에서 안 켬 | `intents.message_content = True` |
| `CommandRegistrationError … already an existing command` | 명령 이름이 겹침 | 함수 이름 하나 바꾸기 |
| `UnicodeEncodeError: 'ascii' codec can't encode …` | 노션 키 칸에 “본인의 키” 같은 **한글 안내 글**이 남아 있음 | 진짜 키로 바꾸기 (`!write` 를 안 쓰면 노션 줄 지우기) |
| 봇은 켜졌는데 답이 없음 | 이름이 틀리거나 대문자 | `!hello` 처럼 소문자 · `!` 붙이기 |

- 오류 문장은 discord.py 2.7.1 안에 적힌 것과 직접 띄워 본 것

## 📐 노션 수식 한 장 (5주차)

| 하고 싶은 것 | 수식 |
|---|---|
| 앞 3글자 | `substring(prop("항목"), 0, 3)` |
| 곱하기 | `prop("가격") * prop("수량")` |
| 체크 → 100% / 0% | `toNumber(prop("구매여부")) * 100 + "%"` |
| 체크 → done / todo | `if(toNumber(prop("구매여부")) >= 1, "done", "todo")` |
| 체크 수만큼 ● | `substring("●●●●●●●●●●", 0, prop("체크수") * 2)` |

- 글자끼리는 `+` 만 · 같은지 비교는 `==` · 끝 번호는 빼고 자름

## 📧 시트 → 메일 한 장 (6주차)

```javascript
function onEdit(e) {                                              // e = 방금 고친 일의 정보
  const sheet = e.source.getActiveSheet();                        // 고친 시트
  const row = e.range.getRow();                                   // 행 번호
  if (e.range.getColumn() !== 1) return;                          // A열(1)이 아니면 끝
  const rowData = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0]; // 그 줄 전체
  GmailApp.sendEmail("본인메일주소", "[알림] 새 응답 추가됨", rowData.join(" | ")); // 칸 사이에 " | "
}
```

- 확장 프로그램 → Apps Script → 붙여넣기 → 저장 → **트리거**(onEdit · 수정 시) → 권한 허용 — 메일은 권한이 필요해서 트리거 메뉴에서 만들어야 함
- 설문이면 → 응답을 **Sheets 에 연결** → 트리거 이벤트 유형을 **양식 제출 시** 로

## 🎨 1 ~ 7주차 그림 모아 보기
🎬 [시험 진행 그림](anim/SW개발도구활용-그림정리.html?week=8)

🎬 [1 ~ 7주차 그림](anim/SW개발도구활용-그림정리.html?weeks=1-7)
