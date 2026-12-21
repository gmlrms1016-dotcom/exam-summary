# Google Workspace + Notion API — !write 로 노션에 할 일 추가 · 드라이브 · 시트 · 설문 · Apps Script 메일 알림

> 자료: 6주차 폴더 `lecture06.pdf`(35쪽 · 펜 필기 없음) · `notion.py` · `discord_bot.py` · `apps_script.txt` (키 · 페이지 ID 는 비밀이라 여기엔 안 옮김)

## 🎨 6주차 그림으로 보기
🎬 [6주차 그림](anim/SW개발도구활용-그림정리.html?week=6)

## 1. 지난 실습 정답 (4 · 5쪽)
- 5주차 실습 2 · 3 의 수식 정답 → [5주차 6 · 7절](SW개발도구활용-5주차.html)에 넣어 둠 (`substring` · `toNumber` · `if`)

## 2. Notion API 준비하기 (6 ~ 12쪽)
- **Notion API** = 파이썬 같은 프로그램이 노션 페이지를 읽고 쓰는 창구

| 순서 | 할 일 | 쪽 |
|---|---|---|
| 1 | 자동으로 글을 쓸 **노션 페이지** 만들기 (개인 페이지 · 팀스페이스 둘 다 됨) | 6 |
| 2 | notion.so/profile/integrations → **새 API 통합** → 이름 · 워크스페이스 고르기 → **생성하기** | 7 · 8 |
| 3 | **API 키(시크릿)** 복사 → 코드의 `auth` 에 | 9 |
| 4 | **콘텐츠 사용 권한** → 편집 권한 → 쓸 **페이지 고르기** | 10 · 11 |
| 5 | 페이지 주소 끝의 영문 · 숫자 32글자 = **Page ID** 복사 → 코드의 `page_id` 에 | 12 |
| 6 | `pip install notion_client` → `python notion.py` | 13 |

- 4번을 빼먹으면 키가 있어도 그 페이지에 못 씀 — **통합(봇)에게 페이지를 열어 주는 단계**

## 3. notion.py 한 줄씩 (13쪽)

```python
from notion_client import Client                                  # 노션 API 라이브러리

notion = Client(auth="본인의 NOTION API 키")                        # 내 키로 노션에 연결 (키 = 비밀번호처럼 숨기기)
page_id = "본인의 PAGE ID"                                         # 글을 쓸 페이지 번호 (주소 끝 32글자)

notion.blocks.children.append(                                    # 그 페이지 맨 아래에 블록 추가
    block_id=page_id,                                             # 어디에 → 이 페이지
    children=[                                                    # 무엇을 → 블록 목록 (여러 개도 됨)
        {
            "object": "block",                                    # 블록 하나
            "type": "to_do",                                      # 종류 = 할 일(체크박스)
            "to_do": {
                "rich_text": [                                    # 체크박스 옆 글
                    {"type": "text", "text": {"content": "할 일 항목입니다."}}
                ],
                "checked": False                                  # 체크 안 된 상태로 (True 면 ☑)
            }
        }
    ]
)
```

- 실행하면 페이지에 `☐ 할 일 항목입니다.` 가 한 줄 생김
- ⚠️ `auth` 칸에 “본인의 NOTION API 키” 같은 한글 안내 글을 그대로 두면 실행하자마자 `UnicodeEncodeError` (직접 확인) → 진짜 키로 바꾸고 실행
- 노션에 접속하지 않고 라이브러리가 보내는 것만 가로채 보니 `PATCH /v1/blocks/<페이지ID>/children` 로 위 `children` 이 그대로 감 (직접 확인)

## 4. 실습 1 — 디스코드 `!write` 로 노션에 할 일 추가 (14쪽)
- 설치: `pip install google.generativeai discord.py notion_client`
- `!write SW개발도구활용 과제하기` → 봇이 노션 페이지에 `☐ SW개발도구활용 과제하기` 추가 → 채널에 “📝 Notion에 추가됨”

```python
@bot.command()                                                    # → !write 할 일
async def write(ctx, *, content: str):                            # * 뒤 content = 띄어쓰기까지 나머지 글 전부
    try:                                                          # 키 · 권한이 틀리면 오류가 날 수 있음
        notion.blocks.children.append(                            # 3절과 같은 함수
            block_id=page_id,
            children=[{
                "object": "block", "type": "to_do",
                "to_do": {
                    "rich_text": [{"type": "text", "text": {"content": content}}],  # 채팅으로 받은 글
                    "checked": False                              # 체크 안 된 상태
                }
            }]
        )
        await ctx.send(f"📝 Notion에 추가됨: **{content}**")         # 성공 → 채널에 알림
    except Exception as e:                                        # 실패 → 봇이 꺼지지 않고
        await ctx.send(f"❌ Notion 추가 중 오류 발생: {e}")          # 오류 내용을 채널에
```

- 3주차 봇 코드 맨 위에 `from notion_client import Client` · `notion = Client(auth=…)` · `page_id = …` 도 같이 넣기
- 흐름: 디스코드 채널 → 내 파이썬 봇 → **노션 API** → 노션 페이지 (한 봇이 Gemini API 와 노션 API 를 둘 다 씀)

## 5. 구글 드라이브 — 공유 (15 ~ 17쪽)
- **드라이브** = 구글의 파일 저장 · 공유 플랫폼 (웹 · 데스크톱 · 모바일) · 새 공유 폴더 = **신규 → 새 폴더**
- 공유: 폴더 우클릭 → **공유** → 대상 고르기 → **완료**

| 일반 액세스 | 누가 보나 |
|---|---|
| 제한됨 | 이름 · 이메일로 **추가한 사람만** |
| 같은 도메인 (동양미래대학교) | **학교 계정(dongyang.ac.kr)** 으로 로그인한 사람 — 개인 gmail 에는 없는 항목 |
| 링크가 있는 모든 사용자 | 주소를 아는 **누구나** |

- ⚠️ 학교 계정에 둔 파일은 **졸업 뒤 사라질 수 있음 → 미리 백업** (15쪽)

## 6. 구글 도구 한눈에 (18 ~ 27쪽)

| 도구 | 하는 일 | 알아둘 것 |
|---|---|---|
| 스프레드시트 | 엑셀 모양 문서 (클라우드) | 칸에 **`@`** → 날짜 · 드롭다운 · 등급(★) · 이모티콘 · 파일 · 사용자 |
| 슬라이드 | 발표 자료 만들기 (클라우드) | |
| 비즈(Vids) | 영상 편집 | 자막 · AI 아바타 · 음성 해설 |
| **Apps Script** | **JavaScript** 코드를 무료로 배포 · 실행 | 예약 페이지 · 설문 응답 알림 등 자동화 |
| **설문(Forms)** | 설문 · 퀴즈 만들기 · 공유 | 응답 → **Sheets 에 연결**하면 제출할 때마다 시트에 기록 |
| AI Studio | 구글 최신 AI 를 시험하는 개발 환경 | 무료 API 키 발급 · 일부 최신 기능은 유료(Paid) |

## 7. 시트에 쓰면 메일 오기 — Apps Script (28 ~ 33쪽)
- 순서: 스프레드시트 **확장 프로그램 → Apps Script** → 코드 붙여넣기 → **Ctrl+S** → 권한 승인 → 왼쪽 **트리거(⏰)** → 새 트리거 → 실행할 함수 **onEdit** · 이벤트 유형 **수정 시** → 저장 → 권한 허용

```javascript
function onEdit(e) {                                              // e = 방금 고친 일의 정보
  const sheet = e.source.getActiveSheet();                        // 고친 시트
  const row = e.range.getRow();                                   // 고친 칸의 행 번호 (예: 2)
  const col = e.range.getColumn();                                // 고친 칸의 열 번호 (A=1 · B=2)

  if (col !== 1) return;                                          // A열이 아니면 여기서 끝 → 메일 X

  const rowData = sheet.getRange(row, 1, 1, sheet.getLastColumn()).getValues()[0]; // 그 줄 전체 → ["홍길동", "20", "축구"]

  const email = "본인메일주소";                                     // 받을 메일
  const subject = "[알림] 새 응답 추가됨";                          // 제목
  const body = `
새로운 데이터가 추가되었습니다:

${rowData.join(" | ")}
`;                                                                // 본문: 칸 사이에 " | " 넣어 이어 붙이기

  GmailApp.sendEmail(email, subject, body);                       // 지메일로 보내기
}
```

- 가짜 시트로 직접 돌려 본 결과 (이름 · 나이 · 취미 3칸)

| 한 일 | `col` | 메일 본문 |
|---|---|---|
| A2 에 `홍길동` 쓰기 | 1 | `홍길동 \|  \| ` (나머지 칸은 아직 빔) |
| B2 에 `20` 쓰기 | 2 | 메일 안 감 (`return`) |
| 다 채운 뒤 A2 를 다시 고치기 | 1 | `홍길동 \| 20 \| 축구` |

- 33쪽의 “A 만 올 수 있음” = 첫째 줄 상황 — A 칸을 쓰는 **즉시** 메일이 가서 뒤 칸이 비어 있음
- **왜 트리거를 따로 만드나?** 이름이 `onEdit` 이면 저장만 해도 고칠 때 실행되지만(단순 트리거), 단순 트리거는 **권한이 필요한 서비스(메일 보내기)를 못 씀** → 트리거 메뉴에서 만든 **설치형 트리거**는 됨 ([Apps Script 문서](https://developers.google.com/apps-script/guides/triggers))

## 8. 실습 2 — 설문 결과를 메일로 받기 (34 · 35쪽)
- 설문 항목: **이름 · 나이 · 취미 · 관심 진로** → 제출하면 메일 알림 → 그 메일 화면을 캡처해 제출
- 푸는 순서: 설문 만들기 → **응답 → Sheets 에 연결** → 그 시트에서 Apps Script 열기 → 메일 보내는 함수 → 트리거 이벤트 유형을 **양식 제출 시** 로 → 설문 배포 → 직접 제출 → 메일 확인
  - 설문 제출용 트리거(form submit)가 시트용 · 설문용으로 따로 있음 (Apps Script 문서) — 🤖 위 순서는 슬라이드 내용 + 문서로 정리한 것 · 구글 화면에서 다시 돌려 보진 않음

## 9. 핵심 요약
- Notion API = 통합 만들기 → **키** → **페이지 권한** → **Page ID** → `notion.blocks.children.append(…)`
- `"type": "to_do"` = 체크박스 · `"checked": False` = 안 된 상태
- 드라이브 공유 = 제한됨 / 같은 도메인 / 링크가 있는 모든 사용자
- Forms 응답 → Sheets 연결 · Apps Script = JavaScript 로 자동화
- `onEdit(e)`: `col !== 1` 이면 끝(A열만) → 그 줄을 `join(" | ")` → `GmailApp.sendEmail`
- 메일은 권한이 필요 → **설치형 트리거**(트리거 메뉴에서 만들기)
