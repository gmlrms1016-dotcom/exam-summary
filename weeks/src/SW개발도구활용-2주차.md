# 생성형 AI — SDLC 5단계 · AI ⊃ 머신러닝 ⊃ 딥러닝 · Transformer 와 LLM · 토큰 뽑기 · 환각 · 파이썬으로 Gemini API

> 자료: 2주차 폴더 `lecture02.pdf`(50쪽 · 펜 필기 없음) + `lecture02_expr.zip`(프롬프트 예시 `expr1 ~ 3.txt` · 파이썬 코드 2개)

## 🎨 2주차 그림으로 보기
🎬 [2주차 그림](anim/SW개발도구활용-그림정리.html?week=2)

## 1. 소프트웨어 개발 순서 — SDLC (6쪽)
- **SDLC** = Software Development Life Cycle · 소프트웨어 개발 생명 주기

| 순서 | 단계 | 하는 일 |
|---|---|---|
| 1 | **문제 정의** | 요구사항 분석 · 목표 설정 · 제약 조건 파악 |
| 2 | **설계** | 시스템 아키텍처 · UI/UX 디자인 · 데이터베이스 설계 |
| 3 | **구현** (Implementation) | 코드 작성 · 기능 개발 · 프로그래밍 |
| 4 | **테스트** | 단위 · 통합 테스트 · 버그 수정 · 품질 보증 |
| 5 | **배포** (Deployment) | 사용자에게 출시 · 서버 업로드 · 시스템 운영 |

## 2. 실습 1 — 서비스 제안서 쓰기 (7 ~ 10쪽 · 생성형 AI 사용 금지)
- 대학생의 일상 문제를 해결하는 **간단한 소프트웨어 서비스** 를 기획 → PPT 제안서로 제출
- 주제 예: 공부 시간 관리 · 운동 기록 · 일정 관리 · 학교 생활 정보 · 팀 프로젝트 관리 · 식단 관리
- 제안서에 넣을 6가지: **서비스 이름 → 해결하려는 문제 → 주요 사용자 → 핵심 기능(3개 이상) → 화면 구성 → 기대 효과**
  - 화면 구성은 **와이어프레임**(칸만 그린 간단한 화면 설계도)으로 — 메인 · 기록 입력 · 활동 목록 화면

## 3. 개발에 AI 를 쓰는 이유 (11쪽)

| 힘든 점 | AI 가 돕는 것 |
|---|---|
| 코드 작성에 시간이 걸림 | **코드 생성** |
| UI 디자인은 경험이 필요 | **UI 디자인 도움** |
| 데이터 분석은 전문 지식이 필요 | **데이터 시각화** |
| 문서 · 테스트는 반복 작업 | **문서 생성** |

## 4. 생성형 AI 란 — 전통 AI 와 다른 점 (12 · 13쪽)
- **생성형 AI** = 기존 데이터에서 배운 **패턴**으로 **새로운 내용을 만들어 내는** AI — 글(문서 · 요약 · 코드) · 그림 · 소리 · 영상 · 합성 데이터

| | 전통 AI | 생성형 AI |
|---|---|---|
| 하는 일 | **분류 · 예측** | **내용 생성** |
| 예 | 스팸 메일인지 아닌지 고르기 | 메일 답장 써 주기 |

- 포함 관계 (13쪽 동그라미 그림): **AI ⊃ 머신러닝(ML) ⊃ 딥러닝(DL) ⊃ 생성형 AI**
  - AI = 사람의 지능을 흉내 내는 시스템을 만드는 넓은 분야
  - 머신러닝 = 데이터에서 **패턴을 배우는** 알고리즘
  - 딥러닝 = 큰 데이터로 학습한 **신경망** 모델 (층을 여러 겹 쌓은 신경망)

## 5. AI 가 걸어온 길 (14 · 15쪽)
- 1940년대 — 사람 뇌 구조에서 힌트를 얻은 **신경망** 연구로 시작
  - 🤖 참고 — ‘인공지능’ 이라는 이름은 **1956년 다트머스 회의**로 널리 알려짐 ([위키백과](https://en.wikipedia.org/wiki/Dartmouth_workshop) · 2학기 인공지능과뇌인지과학 9주차)
- 머신러닝 → **2010년 무렵 딥러닝** 이 크게 주목 (컴퓨터 성능 ↑ · 데이터 ↑)

| 초기 딥러닝 모델 | 쓰는 곳 | 슬라이드 그림 |
|---|---|---|
| **CNN** (합성곱 신경망) | **이미지** 인식 · 컴퓨터 비전 | 고양이 · 공 사진 |
| **GAN** (생성적 적대 신경망) | **진짜 같은 그림** · 합성 데이터 만들기 | 생성자 ↔ 판별자 |
| **AE** (오토인코더) | **압축** · 특징 뽑기 | 숫자 6 → 압축 → 흐린 6 |
| **RNN** (순환 신경망) | 글 · 음성처럼 **순서가 있는** 데이터 | J → A → Z → Z |

- **GAN** (17쪽): 무작위 잡음 → **생성자(Generator)** 가 가짜 그림을 만듦 → **판별자(Discriminator)** 가 진짜(학습 데이터) / 가짜를 가림 → 둘이 겨루며 가짜가 점점 진짜 같아짐
- **AE** (18쪽): 원본 → **인코더** → 압축된 표현 → **디코더** → 다시 만든 그림 (원본과 비슷)
- **RNN** (19쪽): 앞 글자의 결과를 다음 칸으로 **넘겨주며** 순서대로 읽음 — LLM 이전에 글 · 음성 · 시계열 데이터에 가장 많이 씀

### 컴퓨터 비전으로 하는 일 (16쪽)

| 이름 | 무엇을 하나 | 고양이 사진 예 |
|---|---|---|
| 객체 인식 (object recognition) | 무엇인지 | “Cat” |
| 객체 탐지 (object detection) | 무엇이 **어디에** 있는지 네모로 | cat 네모 + ball 네모 |
| 의미 분할 (semantic segmentation) | **픽셀마다** 무엇인지 색칠 | 빨강 = 고양이 · 초록 = 공 · 파랑 = 배경 |
| 이미지 캡셔닝 (image captioning) | 사진 → **설명 문장** | “A cat is playing a ball.” |
| 이미지 질문 답하기 (VQA) | 사진 + 질문 → 답 | “공이 몇 개?” → “One.” |
| 이미지 생성 | 문장 → **그림** | 위 문장으로 고양이 그림 |

## 6. RNN 의 한계 → Transformer → LLM (20 · 21 · 25쪽)
- RNN 의 문제 = **멀리 떨어진 단어를 기억하기 어려움** (long-range dependency)
- 슬라이드 예문: “철수는 아침에 시장에 가서 **사과** 를 샀습니다. (손 씻기 · 방 청소 · TV 드라마 세 편 · 라면 …) 잠들기 전, 아까 아침에 사온 **[ ? ]** 를 깎아먹었습니다.” → 답은 맨 앞의 **사과** — 글이 길어지면 RNN 은 앞을 잊기 쉬움
- **Transformer** = 문장 안의 단어끼리 관계를 한꺼번에 보는 구조(self-attention) → 지금 생성형 AI 의 바탕 — 2017년 논문 「Attention Is All You Need」 ([arXiv](https://arxiv.org/abs/1706.03762))
- 이어지는 순서 (25쪽): **Transformer**(기본 구조) → **LLM**(그 위에 만든 큰 언어 모델) → **멀티모달 LLM**(글 · 그림 · 소리도 다룸) → **AI 비서**(ChatGPT · Claude · Gemini 같은 앱)

## 7. LLM — 회사와 할 수 있는 일 (22 ~ 24쪽)

| 회사 | 모델 | 슬라이드 설명 |
|---|---|---|
| **OpenAI** | GPT (ChatGPT) | 대화형 AI 를 널리 퍼뜨림 |
| **Anthropic** | **Claude** | 2021년 OpenAI 출신들이 세움 · 코딩 도움에 많이 씀 |
| **Google** | **Gemini** | 구글의 큰 언어 모델 |
| **xAI** | Grok | 일론 머스크가 세움 |

- **LLM (Large Language Model)** = 아주 많은 글로 학습한 언어 모델 — 언어 이해 · 글 생성 · 요약 · 번역 · 질문 답하기 · 코드 생성
  - 실제 예: 메일 분류(스팸 · 자동 라벨) · 쇼핑몰 상품 설명 · 메신저 실시간 번역 · 홈페이지 FAQ
- **멀티모달 AI** = 글만 다루던 모델이 **글 · 그림 · 소리 · 영상** 여러 종류를 이해하고 만들어 내는 것 — 예: 사진 설명 · 의료 영상 분석 · 영상 분석 · AI 과외

## 8. 토큰을 고르는 두 방법 — Greedy vs Sampling (26 ~ 28쪽)
- 생성형 AI = **입력(프롬프트) → 모델 처리 → 출력** · 한 번에 문장을 만드는 게 아니라 **다음 토큰(글 조각)을 확률로 하나씩** 고름

| | Greedy Decoding | Sampling |
|---|---|---|
| 고르는 법 | **항상 확률이 가장 높은** 토큰 | 확률에 따라 **무작위로 뽑기** |
| 결과 | 같은 입력 = 같은 출력 · 단순하고 빠름 | 낮은 확률도 가끔 나옴 → **다양하고 창의적** |
| 단점 | 반복되거나 덜 창의적 | 가끔 엉뚱한 답 |
| 실제 AI 비서 | 순수 greedy 는 거의 X | **대부분 이 방식** |

- ⚠️ 팩트체크 — “greedy 는 같은 입력이면 항상 같은 출력” 은 **이론상** · 실제 서비스는 온도(temperature)를 0 으로 해도 “대부분 같지만 작은 차이는 생길 수 있음” ([구글 문서](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/learn/prompts/adjust-parameter-values))
- 슬라이드 예: “The capital of France is ___” → Paris 0.72 · Lyon 0.10 · Marseille 0.05 — 이 확률 그대로 파이썬으로 1,000번 뽑아 보면

```python
import random                                                     # 무작위로 뽑는 도구

tokens = ["Paris", "Lyon", "Marseille", "(그 밖)"]                 # 다음에 올 수 있는 토큰 4개
probs = [0.72, 0.10, 0.05, 0.13]                                  # 확률 → 0.72 + 0.10 + 0.05 + 0.13 = 1.00 (그 밖 = 나머지)

best = max(probs)                                                 # 가장 큰 확률 → 0.72
print("Greedy:", tokens[probs.index(best)])                       # 0.72 는 0번 칸 → tokens[0] = Paris (몇 번을 해도 같음)

random.seed(1)                                                    # 연습용으로 무작위 순서를 고정 (지우면 매번 달라짐)
picks = random.choices(tokens, weights=probs, k=1000)             # Sampling: 확률대로 1,000번 뽑아 리스트에 담음
for t in tokens:                                                  # Paris → Lyon → Marseille → (그 밖) 차례로
    print(t, picks.count(t))                                      # 그 토큰이 몇 번 뽑혔는지 (확률 × 1000 에 가까움)
```

```output
Greedy: Paris
Paris 702
Lyon 101
Marseille 59
(그 밖) 138
```

- Paris 가 가장 많지만 **Lyon 도 100번쯤** 나옴 = 슬라이드의 “Lyon or Marseille may occasionally be selected” (직접 돌려 봄)

## 9. 환각 — Hallucination (29쪽)
- **환각** = 생성형 AI 가 **그럴듯하지만 틀린 · 지어낸** 내용을 만드는 것
- 이유: 사실인지 확인하는 게 아니라 학습 데이터의 **확률 패턴**으로 만들기 때문 · 학습 데이터가 부족하거나 오래됨 · 프롬프트가 애매함
- 그래서 — 숫자 · 날짜 · 출처는 꼭 직접 확인

## 10. 슬라이드 · 대시보드 만들기 — 프롬프트 쓰는 법 (32 ~ 38쪽)
- Gemini 의 **Canvas** 로 슬라이드 · 웹페이지를 만들고 → 구글 슬라이드로 내보내기
- 좋은 프롬프트의 5가지 칸 (예시 `expr1.txt` · `expr2.txt` 를 뜯어보면)

| 칸 | 예시에서 쓴 말 |
|---|---|
| **역할** | “당신은 톱티어 경영 컨설턴트이자 UI/UX 기획자입니다” |
| **내용** | 타겟 고객 · 핵심 문제 · 해결책 · 핵심 기능 |
| **구성** | 7 ~ 8장 · 타이틀 → 문제 → 해결책 → 기능 1 → 기능 2 → 기대 효과 → 마무리 |
| **디자인** | 다크 배경 + 네온 색 · 컨설팅 회사 같은 배치 · 색 코드(`#05070A`)까지 |
| **기술** (웹일 때) | 한 HTML 파일 · Tailwind CSS · Chart.js · FontAwesome · 데이터 추가 시 다시 그리기 |

- `expr2.txt` 로 만든 결과 = 운동 기록을 넣으면 막대 · 도넛 차트와 숫자가 바로 바뀌는 **대시보드** (38쪽)

## 11. 파이썬으로 Gemini 에게 물어보기 (39 ~ 42쪽)
- 순서: Google AI Studio 에서 **API 키 만들기** → `pip install google-genai` → 코드에서 키로 연결 → 질문 → 답 출력
- 요금: 슬라이드 = OpenAI 유료 · **Gemini 무료**(무료 등급) — 등급 · 한도는 [요금 문서](https://ai.google.dev/gemini-api/docs/pricing?hl=ko)

```python
from google import genai                                          # Gemini 를 쓰는 모듈 불러오기

client = genai.Client(api_key="API 키 입력")                       # 내 API 키로 구글 서버와 연결할 준비

response = client.models.generate_content(                        # 서버에 질문을 보내고 답을 받아 response 에 담음
    model="gemini-3-flash-preview",                               # 어떤 모델에게 물을지
    contents="파이썬의 장점 3가지만 알려줘."                          # 질문(프롬프트)
)

print(response.text)                                              # 답에서 글만 꺼내 출력
```

- 이어서 대화하기 — `chat` 은 앞 대화를 기억함

```python
from google import genai                                          # Gemini 모듈

client = genai.Client(api_key="API 키 입력")                       # 내 키로 연결
chat = client.chats.create(model="gemini-3-flash-preview")        # 대화방 하나 만들기 (앞에서 한 말을 기억)

while True:                                                       # 끝낼 때까지 계속 반복
    user_input = input("나: ")                                    # 키보드로 질문 입력
    if user_input.lower() in ['exit', 'quit']: break              # 소문자로 바꿔 exit · quit 이면 → 반복 끝 (EXIT 도 됨)

    response = chat.send_message(user_input)                      # 대화방에 보내고 답 받기
    print(f"AI: {response.text}")                                 # AI 의 답 출력
    print("\n" + "-"*30)                                          # 빈 줄 + '-' 30개로 구분
```

- ⚠️ **API 키 = 비밀번호** — 슬라이드처럼 코드에 직접 쓰면 GitHub 에 같이 올라감 → 환경 변수 `GEMINI_API_KEY` 에 넣고 `genai.Client()` 만 쓰기 · 소스 저장소에 절대 올리지 않기 ([Gemini 문서](https://aistudio.google.com/docs/api-key))
- 반복 · 종료 흐름은 가짜 응답으로 직접 확인(`EXIT` 도 종료됨) · 진짜 Gemini 답은 키가 필요해서 안 돌려 봄 · 2026년 12월 문서의 예제는 `client.interactions.create(...)` 라는 새 방식 → 수업 코드 모양과 다를 수 있음

## 12. 프론트엔드 ↔ 백엔드 ↔ AI — CampusFit 만들기 (43 ~ 48쪽)

| | 프론트엔드 (Client-Side) | 백엔드 (Server-Side) |
|---|---|---|
| 하는 일 | 화면 보여 주기 · 입력 받기 · 백엔드에 요청 · 결과 표시 | 로직 처리 · DB 저장 · 요청(API) 처리 · 바깥 서비스(AI) 연결 |
| 기술 | 웹 HTML · CSS · JavaScript / 모바일 Swift · Kotlin · Flutter / 데스크톱 Electron · JavaFX · .NET | Python(Flask · FastAPI · Django) · Node.js · Java/Spring · DB(MySQL · PostgreSQL · MongoDB) |

- `expr3.txt` = “헬스장에서 레그프레스 20분 했어” 같은 **보통 문장**을 넣으면 AI 가 분석해서 기록해 주는 앱 (45쪽 그림의 흐름)
  1. 화면(`index.html`)에서 문장 입력 → [기록하기]
  2. 자바스크립트 `fetch` 가 백엔드에 **POST** 요청 (JSON)
  3. **Flask** 서버의 `/api/ai-log` 가 받음
  4. 시스템 지시(응답은 꼭 JSON 으로) + 문장을 합쳐 **Gemini API** 호출
  5. 답 = `{type, category, duration, baseCal, feedback}` JSON → `json.loads` 로 읽기
  6. 프론트엔드가 받아서 화면 갱신 → 레그프레스 · 20분 · 100 kcal · 기록 1개 (48쪽 화면)

## 13. 실습 2 — 생성형 AI 로 제안서 · 개발 (49쪽 · AI 적극 사용)
- 실습 1 에서 고른 주제로 → Canvas 로 **제안서 슬라이드** + 만든 프로그램 화면을 슬라이드에 추가 → 구글 슬라이드를 **PPT 파일로 저장**해 제출

## 14. 핵심 요약
- SDLC = **문제 정의 → 설계 → 구현 → 테스트 → 배포**
- **AI ⊃ ML ⊃ DL ⊃ 생성형 AI** · 전통 AI = 분류 · 예측 / 생성형 AI = 만들기
- CNN 이미지 · GAN 가짜 그림(생성자 ↔ 판별자) · AE 압축 · RNN 순서 데이터(먼 단어를 잊음) → **Transformer** 가 해결 → LLM
- 토큰 고르기 = **Greedy**(가장 높은 확률) / **Sampling**(확률대로 뽑기 · 대부분 AI 비서)
- **환각** = 그럴듯한 틀린 답 · 확률로 만들어서 생김 → 직접 확인
- API 흐름 = 키 만들기 → `genai.Client` → `generate_content` → `response.text` · 키는 비밀번호처럼
