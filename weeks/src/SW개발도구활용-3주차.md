# Discord — 파이썬 실행 · 라이브러리 · API · 객체 다시 보기 → 디스코드 서버 · 채널 · 봇 만들기

> 자료: 3주차 폴더 `lecture03.pdf`(38쪽 · 펜 필기 없음) · 봇 전체 코드는 5 ~ 7주차 폴더의 `test_discord.py` · `discord_bot.py` 참고

> 📅 다음 주(4주차) = **개인 발표 5분** · 슬라이드는 수업 시작 전까지 제출 · 평가 = 준비 5 + 시간 2 + 동료 3 (4쪽)

## 🎨 3주차 그림으로 보기
🎬 [3주차 그림](anim/SW개발도구활용-그림정리.html?week=3)

## 1. 파이썬 코드 실행 — 인터프리터 vs 컴파일러 (7쪽)

| 방법 | 설명 |
|---|---|
| **인터프리터** | 코드를 **한 줄씩** 실행 (**Python**) — 파일을 위에서 아래로 읽음 |
| **컴파일러** | 프로그램 **전체**를 먼저 기계어로 번역 (C 등) |

- 실행 = 터미널에서 `python 파일이름.py`
- ⚠️ 팩트체크 — “한 줄씩” 은 단순하게 쓴 말 · 파이썬도 실행 전에 파일 전체를 **바이트코드**로 바꿈 ([파이썬 용어집](https://docs.python.org/3/glossary.html)) → 직접 돌려 보니
  - 셋째 줄에 **문법 오류**(괄호 안 닫음) → 첫 줄 · 둘째 줄도 **아예 출력 안 됨** (`SyntaxError`)
  - 셋째 줄에 **실행 오류**(없는 변수) → 첫 줄 · 둘째 줄은 출력되고 셋째 줄에서 멈춤 (`NameError`)

## 2. 라이브러리 (9쪽)
- **라이브러리** = 쓸모 있는 기능을 **미리 만들어 둔 코드 모음** → `import` 로 불러와서 씀
- 설치 = 터미널에서 `pip install 이름`

| 라이브러리 | 설치 | 하는 일 |
|---|---|---|
| Google Gen AI | `pip install google-genai` | 파이썬 ↔ Gemini 연결 · 프롬프트 보내기 · 답 받기 |
| discord.py | `pip install discord.py` | 디스코드 봇 만들기 (23쪽) |
| Flask | `pip install flask` | 웹 서버(백엔드) (18쪽) |

## 3. API 와 API 키 (10쪽)
- **API (Application Programming Interface)** = 다른 프로그램의 기능을 불러 쓰는 **약속된 창구**
- 예제에서 AI 모델은 **내 파이썬 안에서 도는 게 아니라 구글 서버**에서 돎
  - 파이썬 프로그램 → **API 요청** → 구글 Gemini 서버 → 모델이 처리 → **응답** → 파이썬
- **API 키가 필요한 이유 3가지** — **인증**(누구인지) · **사용량 추적** · **요금 관리**

## 4. 객체 — 데이터 + 함수 묶음 (11 · 12쪽)
- **객체(object)** = **데이터와 함수를 함께 담은** 것 · 점(`.`)으로 꺼내 씀
- `car.engine` = 데이터(괄호 없음) · `car.start()` = 그 객체의 함수 실행(괄호 있음)

```python
class Car:                                                        # 자동차 설계도(클래스)
    def __init__(self):                                           # 자동차를 만들 때 자동으로 실행
        self.engine = "V6"                                        # 데이터: engine = "V6"

    def start(self):                                              # 함수(메서드) start
        return "출발"                                              # 부르면 "출발" 을 돌려줌

    def brake(self):                                              # 함수(메서드) brake
        return "멈춤"                                              # 부르면 "멈춤" 을 돌려줌

car = Car()                                                       # 설계도로 자동차 객체 하나 만들기
print(car.engine)                                                 # 데이터 꺼내기 (괄호 X) → V6
print(car.start())                                                # 함수 실행 (괄호 O) → 출발
print(car.brake())                                                # 함수 실행 → 멈춤
```

```output
V6
출발
멈춤
```

- 괄호를 틀리면 (직접 확인) — `print(car.start)` 는 실행이 아니라 `<bound method …>` 가 찍힘 · `car.engine()` 은 `TypeError: 'str' object is not callable`

| 말 | 뜻 | Gemini 코드에서 |
|---|---|---|
| Import | 바깥 라이브러리 불러오기 | `from google import genai` |
| Variable (변수) | 데이터 저장 | `client` · `response` |
| Function call (함수 호출) | 함수 실행 | `generate_content()` |
| Object (객체) | 데이터 + 함수를 담은 구조 | `client` · `response` |
| Attribute access (속성 접근) | 객체 안의 값 꺼내기 | `response.text` |

## 5. 입력과 반복 — 이어서 대화하기 (13 ~ 15쪽)
- `input()` = 키보드로 친 글을 읽어 **문자열로** 돌려주는 함수
- `while True:` = 계속 반복 · 사용자가 `exit` · `quit` 을 치면 `break` 로 끝 — `.lower()` 덕분에 `EXIT` 도 됨

| | 한 번 묻기 | 이어서 대화 |
|---|---|---|
| 함수 | `client.models.generate_content(model=…, contents=…)` | `chat = client.chats.create(model=…)` → `chat.send_message(질문)` |
| 앞 대화 | 기억 안 함 | **기억함** |
| 답 | `response.text` | `response.text` |

- 전체 코드 · 실행 흐름은 [2주차 11절](SW개발도구활용-2주차.html)

## 6. 꼭 알 용어 (16쪽)

| 용어 | 뜻 |
|---|---|
| **GPT** | **G**enerative(만들어 냄) **P**re-trained(미리 학습함) **T**ransformer(self-attention 구조) |
| **Prompt (프롬프트)** | AI 에게 주는 질문 · 지시 |
| **LLM** | 많은 글로 학습해 말을 이해하고 만드는 큰 언어 모델 |
| **Token (토큰)** | 언어 모델이 글을 다루는 가장 작은 조각 |
| **Hallucination (환각)** | 그럴듯하지만 틀리거나 지어낸 답 |
| **Multimodal (멀티모달)** | 글 · 그림 · 소리 등 여러 종류를 다루는 AI |
| **Transformer** | GPT 같은 요즘 언어 모델의 신경망 구조 |

## 7. 실습 1 — 문장으로 쓰는 가계부 (17 · 18쪽)
- “오늘 커피 4500원 썼어” · “점심에 라면 6000원 결제했어” · “마트에서 장보기 35000원 사용” 같은 **보통 문장**을 AI 가 분석 → 가계부 데이터 + 차트
- 조건: 프론트엔드 = HTML · CSS · JavaScript / 백엔드 = Python · **Flask** · Google GenAI (`pip install flask`)
- 구조는 2주차 CampusFit 과 같음 — 화면에서 [기록하기] → 백엔드의 `chat.send_message(user_input)` → 결과를 화면에

## 8. Discord — 서버와 채널 (19 ~ 21 · 37쪽)
- **Discord** = **서버**라는 공동체 안에서 **텍스트 · 음성 · 영상 채널**로 소통하는 온라인 플랫폼
- 개발자가 쓰는 이유 5가지: **실시간 소통** · **커뮤니티 협업**(오픈 소스) · **지식 공유**(코드 · 문서) · **프로젝트 정리**(채널별) · **봇 연동**(자동화 · AI)

| 하고 싶은 것 | 누르는 순서 |
|---|---|
| 서버 만들기 | 왼쪽 **＋(서버 추가하기)** → 직접 만들기 → “나와 친구들을 위한 서버” 등 고르기 → 서버 이름 → 만들기 |
| 채널 만들기 | 채팅 채널 옆 **＋** → 채널 유형 → 이름 → (비공개면 스위치 켜기) → 채널 만들기 |
| 멤버에게 운영자 권한 | 서버 이름 ▾ → **서버 설정** → **멤버** → 그 사람 줄의 **⋮** → **역할** → 역할 체크 |

- 채널 유형 3가지 (21쪽): **텍스트**(메시지 · 이미지 · 의견) · **음성**(음성 · 영상 · 화면 공유) · **포럼**(주제별 토론)

## 9. Discord 봇 만드는 순서 (22 ~ 36쪽)
- **봇** = 디스코드 서버에서 사용자와 주고받으며 **정해진 일을 자동으로** 하는 프로그램

| 순서 | 할 일 | 쪽 |
|---|---|---|
| 1 | `pip install discord.py` | 23 |
| 2 | 생성형 AI 에게 봇 코드를 시키기 (조건을 번호로 적은 프롬프트) → `app.py` 로 저장 | 24 · 26 |
| 3 | [Discord 개발자 포털](https://discord.com/developers/applications) → **신규 애플리케이션** → 이름 `mybot` → 약관 체크 → 만들기 | 27 |
| 4 | 왼쪽 **봇** → **토큰 초기화** → 복사 → 코드의 `DISCORD_TOKEN` 에 붙여 넣기 (토큰은 **그때 한 번만** 보임) | 28 · 29 |
| 5 | 봇 화면의 **Privileged Intents 3개** 켜기 (Presence · Server Members · **Message Content**) → **변경 사항 저장** | 31 · 32 |
| 6 | 왼쪽 **OAuth2** → URL 생성기에서 범위 **bot** 체크 → 봇 권한 **메시지 보내기** 체크 | 33 |
| 7 | 생성된 URL 복사 → 브라우저에서 열기 → 서버 고르기 → **계속하기 → 승인** | 34 · 35 |
| 8 | `python app.py` 실행 → 채널에서 `!hello` | 30 · 36 |

- **OAuth2** = 다른 서비스가 내 **비밀번호 없이도 정해진 권한**을 대신 쓰게 하는 인증 방식 — 디스코드에서는 **봇을 서버에 초대할 때** 씀 (33쪽 빨간 글씨)
- 프롬프트에 적은 조건 (24쪽): 답이 길면 **1900자**에서 자르기 · 오류가 나면 채널에 오류 메시지 · `discord.ext.commands` 구조 · intents 에서 `message_content` 켜기 · 파일 하나로
  - 1900자인 이유 = 디스코드 메시지는 **2000자까지** ([Discord 문서](https://docs.discord.com/developers/resources/message)) → 여유를 두고 자름
- 만들어진 챗봇은 **공개 채널에서만** 작동 (36쪽) — 🤖 비공개 채널에서 쓰려면 봇에게 그 채널 권한을 따로 줘야 하는 것으로 알고 있음 (확인 못 함)

## 10. 봇 코드 한 줄씩 (25 · 26 · 29쪽)

```python
import discord                                                    # 디스코드 라이브러리
from discord.ext import commands                                  # !명령어 를 쉽게 만드는 도구
import google.generativeai as genai                               # Gemini (슬라이드 코드의 예전 라이브러리)

DISCORD_TOKEN = "본인의 Discord Token"                             # 봇의 비밀번호 (남에게 보이면 안 됨)
GEMINI_API_KEY = "본인의 API KEY"                                  # Gemini 키 (역시 비밀)

genai.configure(api_key=GEMINI_API_KEY)                           # Gemini 에 내 키 등록
model = genai.GenerativeModel("gemini-3-flash-preview")           # 쓸 모델 고르기

intents = discord.Intents.default()                               # 봇이 받을 소식 종류의 기본값
intents.message_content = True                                    # 메시지 내용 읽기 켜기 (기본값은 False → 꼭 켜기)

bot = commands.Bot(command_prefix="!", intents=intents)           # ! 로 시작하는 말을 명령으로 받는 봇

@bot.event                                                        # 어떤 일이 생기면 실행되는 함수
async def on_ready():                                             # 봇이 정상으로 로그인되면
    print(f"봇 로그인됨: {bot.user}")                               # 터미널에 봇 이름 출력

@bot.command()                                                    # 아래 함수 이름이 명령어가 됨 → !hello
async def hello(ctx):                                             # ctx = 누가 · 어느 채널에서 불렀는지 담긴 정보
    await ctx.send("안녕하세요!")                                   # 그 채널에 답장

@bot.command()                                                    # → !ask 질문
async def ask(ctx, *, question):                                  # * 뒤의 question = 띄어쓰기까지 나머지 글 전부
    await ctx.send("생각 중...")                                   # 먼저 기다리라고 알림
    try:                                                          # 오류가 날 수 있는 부분
        response = model.generate_content(question)               # Gemini 에게 질문 → 답
        answer = response.text                                    # 답에서 글만
        if len(answer) > 1900:                                    # 1900자보다 길면
            answer = answer[:1900]                                # 앞 1900자만 (디스코드 한도 2000자)
        await ctx.send(answer)                                    # 채널에 답 보내기
    except Exception as e:                                        # 오류가 나면 멈추지 않고
        await ctx.send(f"오류 발생: {e}")                           # 무슨 오류인지 채널에 알림

bot.run(DISCORD_TOKEN)                                            # 토큰으로 로그인 → 계속 켜져 있음
```

- 서버에 접속하지 않고 **discord.py 2.7.1** 로 명령 해석만 직접 돌려 본 결과

| 채팅 | 봇 |
|---|---|
| `안녕` | 반응 없음 (`!` 로 시작 안 함) |
| `!hello` | `안녕하세요!` |
| `!Hello` | 반응 없음 (명령 이름은 **대소문자를 가림** — 기본값) |
| `!ask AI 에 대해 설명해줘` | question = `AI 에 대해 설명해줘` (띄어쓰기까지 통째로) |
| `!ask` | `MissingRequiredArgument` 오류 (질문이 비었음) |

- `*` 를 빼고 `async def ask(ctx, question)` 으로 쓰면 → `!ask AI 에 대해 설명해줘` 의 question 은 **`AI` 한 단어만** (직접 확인) → 그래서 `*,` 가 필요
- ⚠️ 30쪽 화면의 경고 — `google.generativeai` 는 **지원이 끝난 라이브러리** (2025-11-30 종료 · [GitHub](https://github.com/google-gemini/deprecated-generative-ai-python)) → 새 코드는 `google-genai` (`from google import genai`) 로

## 11. 실습 2 (38쪽)
- 신입생 **기초학습능력진단 검사(수리 영역)** 를 마치고 완료 화면을 캡처해 제출 — 시험 내용 아님

## 12. 핵심 요약
- 인터프리터 = 한 줄씩(Python) · 컴파일러 = 전체를 먼저 번역
- 라이브러리 = 미리 만든 코드 모음 · `pip install` → `import`
- **API** = 요청 → 서버 → 응답 · 키 = 인증 · 사용량 · 요금
- 객체 = 데이터(`response.text`) + 함수(`generate_content()`) · 괄호로 구분
- 디스코드 = 서버 → 채널(텍스트 · 음성 · 포럼) · 봇 = 자동으로 일하는 프로그램
- 봇 순서 = 설치 → 코드 → 애플리케이션 → **토큰** → **Intents 켜기** → **OAuth2 URL 로 초대** → 실행
- `command_prefix="!"` · `*, question` = 나머지 글 전부 · 답은 2000자 한도
