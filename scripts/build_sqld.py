# -*- coding: utf-8 -*-
"""SQLD 자격증 페이지 (2026-12-23) — sqld/src/<회차>.md → sqld/<회차>회.html + SQLD.html

사용: python3 scripts/build_sqld.py            (표준 라이브러리만)
      python3 scripts/check_sqld.py [회차 …]   정답 확인(:::check 블록을 실제로 실행)

- 공식 기출은 비공개(dataq 유의사항) → 복원 문제를 옮기지 않고, 그 회차에 나온 **주제 순서**(sqld/src/topics.json)만 따라 새로 만든 문제
- 원고 한 문제:
    ### 주제 이름
    문제 글 (여러 줄 · ```sql 코드``` · | 표 | · 표 바로 위 한 줄 = 표 이름표)
    A: 보기 ## 이 보기가 맞는/틀린 이유
    *B: 보기 ## …            ← * = 정답
    C: …
    D: …
    해설: 한두 문장          (## 이유가 없으면 해설만)
    @keep                    보기 순서를 섞지 않음 (숫자 순서 · (가)(나) 조합)
    :::check  (화면에는 안 나옴 · 정답 확인용)
    준비 SQL
    ---
    SELECT …
    ---
    기대 결과 (칸은 | · NULL)
    :::
- 1과목 = 1 ~ 10번 · 2과목 = 11 ~ 50번 (원고 순서대로)
- 핵심 정리 = sqld/src/1과목.md · 2과목.md (주차 원고와 같은 형식 + `:::check` 로 예제 결과 확인) → sqld/1과목.html · 2과목.html
- 주제별 모아 풀기 = 아래 TOPICS 의 이름표대로 회차 문제를 모아 sqld/주제-<이름>.html (새 이름표를 쓰면 TOPICS 에 더하기 · 없으면 빌드가 멈춤)
- 푼 기록 · 오늘의 10문제 = sqld.js (이 기기에만 저장 · 12/23 부터 하루 10문제씩 48회 → 63회 · 80일)
- 보기 순서는 회차 · 번호로 정해진 난수로 섞음 (정답 위치가 고르게 · 다시 만들어도 같음)
"""
import hashlib
import html
import json
import os
import random
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_weeks as bw

ROOT = bw.ROOT
SRC = os.path.join(ROOT, "sqld", "src")
V = re.search(r"theme\.js\?v=(\d+)", bw.PAGE).group(1)
SV = hashlib.md5(open(os.path.join(ROOT, "sqld.js"), "rb").read()).hexdigest()[:8]      # sqld.js 를 고치면 주소가 바뀌어 새로 받음
EXAM = "2027-03-13T10:00:00"
ROUNDS = [(48, "2023.03.19"), (49, "2023.06.10"), (50, "2023.09.09"), (51, "2023.11.18"),
          (52, "2024.03.09"), (53, "2024.05.25"), (54, "2024.08.24"), (55, "2024.11.17"),
          (56, "2025.03.08"), (57, "2025.05.31"), (58, "2025.08.23"), (59, "2025.11.16"),
          (60, "2026.03.07"), (61, "2026.05.31"), (62, "2026.08.22"), (63, "2026.11.14")]
NUM = "①②③④"
TOPICS = [                                     # (파일 이름, 제목, 과목, 회차 문제에 적힌 주제 이름들)
    ("모델링과스키마", "모델링 · 스키마 · ERD", 1, ["모델링 개념", "3단계 스키마 · 데이터 독립성", "ERD"]),
    ("엔터티", "엔터티", 1, ["엔터티"]),
    ("속성", "속성", 1, ["속성"]),
    ("관계", "관계 · 카디널리티", 1, ["관계 · 카디널리티"]),
    ("식별자", "식별자", 1, ["식별자", "본질식별자와 인조식별자"]),
    ("정규화", "정규화 · 반정규화", 1, ["정규화 · 반정규화"]),
    ("모델과SQL", "관계와 조인 · 트랜잭션 · NULL", 1, ["관계와 조인", "계층형 데이터 모델", "모델이 표현하는 트랜잭션", "트랜잭션 · TCL", "NULL 속성의 이해"]),
    ("SQL종류와실행순서", "SQL 종류 · 실행 순서", 2, ["SQL 종류 · 실행 순서", "관계 연산과 SQL"]),
    ("SELECT와WHERE", "SELECT · WHERE · 연산자", 2, ["SELECT · WHERE · 연산자"]),
    ("NULL과CASE", "NULL · NULL 함수 · CASE", 2, ["NULL", "NULL 함수 · CASE"]),
    ("함수", "문자 · 숫자 · 날짜 함수", 2, ["문자 · 숫자 · 날짜 함수", "Oracle 과 SQL Server"]),
    ("GROUPBY", "GROUP BY · HAVING · 집계", 2, ["GROUP BY · HAVING · 집계"]),
    ("ORDERBY", "ORDER BY · 정렬", 2, ["ORDER BY · 정렬"]),
    ("조인", "조인", 2, ["표준 조인(NATURAL · USING · CROSS · OUTER)", "조인(일반)", "조인(셀프 조인)"]),
    ("서브쿼리", "서브쿼리", 2, ["서브쿼리"]),
    ("뷰", "뷰", 2, ["뷰"]),
    ("집합연산자", "집합 연산자", 2, ["집합 연산자"]),
    ("그룹함수", "ROLLUP · CUBE · GROUPING SETS", 2, ["GROUPING SETS · ROLLUP · CUBE"]),
    ("윈도우함수", "윈도우 함수", 2, ["윈도우 함수"]),
    ("TOPN", "TOP N · ROWNUM", 2, ["TOP N · ROWNUM"]),
    ("계층형질의", "계층형 질의", 2, ["계층형 질의", "계층형 질의와 셀프 조인"]),
    ("PIVOT", "PIVOT · UNPIVOT", 2, ["PIVOT · UNPIVOT"]),
    ("정규표현식", "정규표현식", 2, ["정규표현식"]),
    ("DML과MERGE", "DML · MERGE", 2, ["DML", "MERGE"]),
    ("TCL", "트랜잭션 · TCL", 2, ["트랜잭션 · TCL"]),
    ("DDL과제약조건", "제약조건 · DDL", 2, ["제약조건 · DDL"]),
    ("DCL", "DCL · 권한 · ROLE", 2, ["DCL · 권한 · ROLE"]),
]
NOTES = ("1과목", "2과목")
PART = {1: "1과목 · 데이터 모델링의 이해", 2: "2과목 · SQL 기본 및 활용"}


# ───────── 원고 읽기 ─────────
def parse(path):
    qs, cur, mode = [], None, "q"
    for ln in open(path, encoding="utf-8").read().splitlines():
        if mode != "check" and ln.startswith("### "):
            cur = {"topic": ln[4:].strip(), "q": [], "opts": [], "exp": [], "keep": False, "check": []}
            qs.append(cur); mode = "q"; continue
        if cur is None:
            continue
        if mode == "check":
            if ln.strip() == ":::":
                mode = "end"
            else:
                cur["check"][-1].append(ln)
            continue
        if ln.strip() == ":::check":
            cur["check"].append([]); mode = "check"; continue
        if ln.strip() == "@keep":
            cur["keep"] = True; continue
        m = re.match(r"^(\*?)([A-D]):\s?(.*)$", ln)
        if m:
            cur["opts"].append({"ok": bool(m.group(1)), "l": [m.group(3)]}); mode = "opt"; continue
        if ln.startswith("해설:"):
            cur["exp"].append(ln[3:].strip()); mode = "exp"; continue
        if mode == "opt":
            cur["opts"][-1]["l"].append(ln)
        elif mode == "exp":
            cur["exp"].append(ln)
        elif mode == "q":
            cur["q"].append(ln)
    for n, q in enumerate(qs, 1):
        w = "%s %d번(%s)" % (os.path.basename(path), n, q["topic"])
        assert len(q["opts"]) == 4, w + ": 보기가 4개가 아님"
        assert sum(o["ok"] for o in q["opts"]) == 1, w + ": 정답(*)이 1개가 아님"
        for o in q["opts"]:
            t = "\n".join(o["l"]).strip()
            m = re.search(r"\s*##\s*([^\n]*)$", t)
            o["t"], o["why"] = (t[:m.start()].strip(), m.group(1).strip()) if m else (t, "")
        assert "\n".join(q["q"]).strip(), w + ": 문제 글이 없음"
        assert " ".join(q["exp"]).strip(), w + ": 해설이 없음"
    return qs


def inl(x):
    """글 안의 `__속성__` = 주식별자 밑줄 (코드 칸 안은 그대로)"""
    return "".join(p if p.startswith("<code") else re.sub(r"__([^_<>]+?)__", r"<u>\1</u>", p) for p in re.split(r"(<code.*?</code>)", bw.inline(x)))


def blocks(text):
    """문제 · 보기 · 해설 글 → HTML (코드 · 표 · 목록 · 문단)"""
    out, L, i = [], text.strip("\n").split("\n"), 0
    while i < len(L):
        ln = L[i]
        if ln.strip().startswith("```"):
            lang = ln.strip()[3:].strip() or "sql"; j = i + 1
            while j < len(L) and L[j].strip() != "```":
                j += 1
            code = "\n".join(L[i + 1:j]).strip("\n")
            cls = "" if lang == "text" else ' class="language-%s"' % lang
            out.append('<pre class="qc"><code%s>%s</code></pre>' % (cls, html.escape(code, quote=False))); i = j + 1; continue
        if ln.lstrip().startswith("|") or (i + 1 < len(L) and L[i + 1].lstrip().startswith("|") and ln.strip()):
            cap = None
            if not ln.lstrip().startswith("|"):
                cap, i = ln.strip(), i + 1
            rows = []
            while i < len(L) and L[i].lstrip().startswith("|"):
                rows.append(bw.split_row(L[i])); i += 1
            head, body = rows[0], [r for r in rows[1:] if not all(re.fullmatch(r":?-+:?", c) for c in r)]
            out.append(sqtable(head, body, cap)); continue
        if re.match(r"^- ", ln):
            it = []
            while i < len(L) and re.match(r"^- ", L[i]):
                it.append("<li>%s</li>" % inl(L[i][2:])); i += 1
            out.append('<ul class="qu">%s</ul>' % "".join(it)); continue
        if ln.strip():
            p = [ln.strip()]; i += 1
            while i < len(L) and L[i].strip() and not re.match(r"^(\||```|- )", L[i].lstrip()) and not (i + 1 < len(L) and L[i + 1].lstrip().startswith("|")):
                p.append(L[i].strip()); i += 1
            out.append("<p>%s</p>" % "<br>".join(inl(x) for x in p)); continue
        i += 1
    # 잇따른 표는 옆으로 나란히
    r, k = [], 0
    while k < len(out):
        if out[k].startswith('<div class="sq-one"'):
            g = [out[k]]
            while k + 1 < len(out) and out[k + 1].startswith('<div class="sq-one"'):
                k += 1; g.append(out[k])
            r.append('<div class="sq-row">%s</div>' % "".join(g) if len(g) > 1 else g[0])
        else:
            r.append(out[k])
        k += 1
    return "".join(r)


def sqtable(head, body, cap):
    td = lambda c: ('<td class="sq-null">NULL</td>' if c == "NULL" else "<td>%s</td>" % bw.inline(c))
    c = '<div class="sq-cap">%s</div>' % re.sub(r"__(.+?)__", r"<u>\1</u>", bw.inline(cap)) if cap else ""
    return ('<div class="sq-one">%s<div class="sq-scroll"><table class="sq" data-theme-skip><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div></div>'
            % (c, "".join("<th>%s</th>" % bw.inline(h) for h in head), "".join("<tr>%s</tr>" % "".join(td(x) for x in r) for r in body)))


def in_order(o):
    """보기가 1개 · 2개 · 3개 … 처럼 커지는 숫자이거나 (가)(나)(다)(라) 순서인지"""
    if [x["t"][:3] for x in o] == ["(가)", "(나)", "(다)", "(라)"]:
        return True
    v = [re.match(r"^[^\d,·—-]{0,3}(-?\d+(?:\.\d+)?)\D{0,6}$", x["t"]) for x in o]; v = [float(m.group(1)) for m in v if m]
    return len(v) >= 3 and all(a < b for a, b in zip(v, v[1:])) and re.match(r"^[^\d,·—-]{0,3}-?\d", o[0]["t"]) is not None


def question(rnd, n, q, no=None):
    """no 를 주면 주제별 페이지용 — 번호 no · id q<회차>-<번호> · 회차로 가는 링크"""
    o = list(q["opts"])
    if not q["keep"] or not in_order(o):          # @keep 이어도 숫자 · (가)(나) 순서가 아니면 섞음 (정답이 ② 로 몰리지 않게)
        random.Random(rnd * 1000 + n).shuffle(o)
    ok = next(i for i, x in enumerate(o) if x["ok"])
    opts = "".join('<button class="opt" type="button" data-opt="%s"><b class="on">%s</b><span class="ot">%s</span></button>'
                   % ("ABCD"[i], NUM[i], re.sub(r"^<p>(.*)</p>$", r"\1", blocks(x["t"]), flags=re.S) if x["t"].count("\n") == 0 else blocks(x["t"])) for i, x in enumerate(o))
    why = "".join('<li class="%s"><b>%s</b> %s</li>' % ("y" if x["ok"] else "n", NUM[i], bw.inline(x["why"])) for i, x in enumerate(o) if x["why"])
    exp = "\n".join(q["exp"]).strip()
    tag = html.escape(q["topic"]) if no is None else '<a href="%d회.html#q%d">%d회 %d번</a>' % (rnd, n, rnd, n)
    return ('<div class="mcq" id="q%s" data-correct="%s" data-part="%d"><div class="mcq-q"><span class="mcq-no">%d</span><span class="qt">%s</span>%s</div>%s'
            '<div class="mcq-exp"><b>정답 %s</b>%s%s</div></div>'
            % (n if no is None else "%d-%d" % (rnd, n), "ABCD"[ok], 1 if n <= 10 else 2, no or n, tag, blocks("\n".join(q["q"])), opts, NUM[ok], blocks(exp), '<ul class="why">%s</ul>' % why if why else ""))


CSS = """
.mcq-q{font-weight:600!important}.mcq-q p{margin:0 0 9px;line-height:1.65}.mcq-q .qt{display:inline-block;margin-left:7px;font-size:12px;font-weight:800;color:var(--ink-2);vertical-align:2px}
.mcq-q .mcq-no{margin-bottom:8px}.mcq-q .qu,.mcq-exp .qu{margin:0 0 10px;padding-left:20px;line-height:1.7;font-weight:500}
pre.qc{margin:0 0 11px;padding:12px 14px;overflow-x:auto;font-size:13.5px;line-height:1.6;border-radius:10px;font-weight:400}
.mcq .opt{display:flex!important;align-items:flex-start;gap:9px;text-align:left;width:100%}.mcq .opt .on{flex:none;font-size:17px;line-height:1.4}.mcq .opt .ot{flex:1;min-width:0;line-height:1.6}
.mcq .opt pre.qc{margin:2px 0;padding:8px 11px;font-size:13px}.mcq .opt p{margin:0 0 4px}
.mcq .opt.pick{outline:2.5px solid var(--main);outline-offset:-2px}
.mcq-exp p{margin:6px 0 0}.mcq-exp .why{list-style:none;margin:8px 0 0;padding:0}.mcq-exp .why li{margin:5px 0 0;line-height:1.6}.mcq-exp .why .y b{color:#1f8a4c}.mcq-exp .why .n b{color:#c0392b}
.sq-one{display:inline-block;max-width:100%;vertical-align:top;margin:0 0 11px}.sq-row{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:flex-start}.sq-cap{font-size:13px;font-weight:700;margin:0 0 4px;color:var(--ink-2)}.sq-scroll{overflow-x:auto;max-width:100%}
.sbar{position:sticky;top:0;z-index:30;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;margin:0 0 16px;padding:11px 15px;border:1px solid var(--line);border-radius:14px;background:var(--card);box-shadow:var(--sh-1);font-size:14px;font-weight:700}
.sbar .t{font-variant-numeric:tabular-nums;font-size:17px;color:var(--main)}.sbar button{min-height:38px;padding:0 15px;border-radius:999px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;cursor:pointer}.sbar button.go{background:var(--main);border-color:var(--main);color:#fff}.sbar .sp{flex:1}
.res{margin:0 0 16px;padding:18px 20px;border-radius:16px;border:2px solid var(--line);background:var(--card)}.res.ok{border-color:#1f8a4c}.res.no{border-color:#c0392b}.res h3{margin:0 0 6px;font-size:21px}.res p{margin:4px 0;line-height:1.7}
.chips{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 0}.chips span{font-size:13px;font-weight:700;padding:5px 11px;border:1px solid var(--line);border-radius:999px}.chips i{font-style:normal;color:var(--main)}
.rgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:8px 0 18px}.rgrid a,.rgrid span{display:block;padding:14px 12px;border:1px solid var(--line);border-radius:14px;background:var(--card);text-decoration:none;color:var(--ink);text-align:center}.rgrid b{display:block;font-size:18px;color:var(--main)}.rgrid small{font-size:12.5px;color:var(--ink-2)}.rgrid span{opacity:.55}.rgrid span b{color:var(--ink-2)}
@media (max-width:640px){.rgrid{grid-template-columns:repeat(2,minmax(0,1fr))}.sbar{font-size:13px}}
.sq-go{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0 2px}.sq-go a{display:block;padding:16px 14px;border:1px solid var(--line);border-radius:14px;text-decoration:none;color:var(--ink);text-align:center;font-weight:800;font-size:16.5px}.sq-go a small{display:block;margin-top:4px;font-size:12.5px;font-weight:600;color:var(--ink-2)}.sq-go a.on{background:var(--main);border-color:var(--main);color:#fff}.sq-go a.on small{color:#fff;opacity:.88}
.tgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:8px 0 16px}.tgrid a{display:block;padding:12px 13px;border:1px solid var(--line);border-radius:13px;text-decoration:none;color:var(--ink)}.tgrid b{display:block;font-size:14.5px;line-height:1.4}.tgrid small{font-size:12.5px;color:var(--ink-2)}
.pg{display:block;height:5px;margin-top:9px;border-radius:9px;background:var(--line);overflow:hidden}.pg i{display:block;height:100%;width:0;background:var(--main)}.pgt{font-style:normal}
a.tq,.card p>a[href^="주제-"]:only-child{display:inline-block;margin:4px 0 2px;padding:10px 17px;border-radius:999px;background:var(--main);color:#fff!important;font-weight:800;font-size:14.5px;text-decoration:none}
.mcq-q .qt a{color:inherit}
@media (max-width:640px){.wk-bar{flex-direction:column;align-items:flex-start!important;gap:3px!important}.sq-go{grid-template-columns:1fr}.tgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
table.trend td,table.trend th{text-align:center!important;padding:6px 7px!important;font-size:13px!important}table.trend td:first-child,table.trend th:first-child{text-align:left!important;white-space:nowrap}
"""

HEAD = """<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <script src="{a}theme.js?v={v}"></script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content="{desc}">
    <link rel="icon" href="{a}favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" href="{a}icon-180.png">
    <link rel="stylesheet" href="{a}style.css?v={v}">
    <style>{css}</style>
</head>
<body>
<div class="wrap">
"""
FOOT = """
    <footer class="page-head" style="margin-top:30px;">
        <p>COPYRIGHT © 2026 HEEGEUN YOON. ALL RIGHTS RESERVED.</p>
    </footer>
</div>
{js}<script src="{a}ink.js?v={v}"></script>
</body>
</html>
"""
OLD = "인덱스 등 (지금은 범위 밖)"
OLDNOTE = "<br>🗂 이 회차는 시험 범위가 바뀌기 전(2023년)이에요. 지금은 안 나오는 주제 자리에는 지금 범위의 문제를 넣었어요."
NOTE = ("SQLD 시험 문제와 답은 공식으로 공개되지 않아요. 그래서 이 문제들은 실제 문제나 복원 문제를 옮긴 것이 아니라, "
        "<b>그 회차에 나온 주제의 순서와 개수를 따라 새로 만든 문제</b>예요. 결과를 묻는 문제의 정답은 SQL 을 실제로 돌려서 확인했어요 (Oracle 에만 있는 문법은 같은 뜻의 SQL 로).")


def chips(topics):
    c = {}
    for t in topics:
        c[t] = c.get(t, 0) + 1
    return '<div class="chips">%s</div>' % "".join("<span>%s <i>%d</i></span>" % (html.escape(t), n) for t, n in sorted(c.items(), key=lambda x: -x[1]))


def build_round(rnd, date, done):
    qs = parse(os.path.join(SRC, "%d.md" % rnd))
    k = [r for r, _ in ROUNDS if r in done]; i = k.index(rnd)
    nav = lambda r, t: '<a class="%s" href="%d회.html">%s</a>' % ("prev" if t[0] == "‹" else "next", r, t) if r else "<span></span>"
    pager = '<nav class="wk-pager">%s%s</nav>' % (nav(k[i - 1] if i else None, "‹ 이전 · <b>%s회</b>" % (k[i - 1] if i else "")), nav(k[i + 1] if i + 1 < len(k) else None, "다음 · <b>%s회</b> ›" % (k[i + 1] if i + 1 < len(k) else "")))
    p1 = "".join(question(rnd, n, q) for n, q in enumerate(qs, 1) if n <= 10); p2 = "".join(question(rnd, n, q) for n, q in enumerate(qs, 1) if n > 10)
    body = """
    <div class="wk-bar"><a href="../SQLD.html">← SQLD 정리</a><span class="wk-hint">시험까지 <b data-dday></b></span></div>
    <header class="page-head"><h1>📜 SQLD {r}회</h1><p>{d} · 그 회차에 나온 주제로 새로 만든 {n}문제</p></header>
    {pager}
    <section class="card"><h2>🔎 {r}회에 나온 주제</h2>{chips}<p class="tip" style="margin-top:14px">{note}</p></section>
    <div class="sbar" id="sbar" data-round="{r}"><span id="sb-mode">✍️ 연습 모드 — 누르면 바로 채점</span><span class="t" id="sb-time" hidden>90:00</span><span id="sb-score"></span><span class="sp"></span><button type="button" class="go" id="sb-go">⏱️ 실전처럼 90분 풀기</button><button type="button" id="sb-end" hidden>제출하고 채점</button></div>
    <div id="sb-res"></div>
    <section class="card" id="part1"><h2>{p1t} <small>({n1}문제)</small></h2>{p1}</section>
    <section class="card" id="part2"><h2>{p2t} <small>({n2}문제)</small></h2>{p2}</section>
    {pager}
""".format(r=rnd, d=date, n=len(qs), pager=pager, chips=chips([q["topic"] for q in qs]), note=NOTE + (OLDNOTE if date < "2024" else "") + ("<br>🌱 가장 먼저 푸는 회차라서 <b>기본이 되는 문제</b>로 만들었어요. 여기서 막히는 주제가 있으면 핵심 정리부터 읽어요." if rnd == ROUNDS[0][0] else ""), p1t=PART[1], p2t=PART[2], n1=min(10, len(qs)), n2=max(0, len(qs) - 10), p1=p1, p2=p2)
    js = '<script src="../quiz.js?v=%s"></script>\n<script src="../sqld.js?v=%s"></script>\n' % (V, SV)
    out = HEAD.format(a="../", v=V, title="SQLD %d회 · %s" % (rnd, date), desc="SQLD %d회에 나온 주제로 새로 만든 문제" % rnd, css=bw.PAGE_CSS + CSS) + body + FOOT.format(a="../", v=V, js=js)
    open(os.path.join(ROOT, "sqld", "%d회.html" % rnd), "w", encoding="utf-8").write(out)
    return qs


def trend(T):
    """출제표 — 주제 × 회차 (2023년의 OLD = 2024년에 범위에서 빠진 주제)"""
    rs = [str(r) for r, _ in ROUNDS]; names = {}
    for r in rs:
        for t in T[r]:
            names[t] = names.get(t, 0) + 1
    names.pop("기타", None)
    def cell(n):
        return "<td>·</td>" if not n else '<td style="background:rgba(47,125,217,%.2f);font-weight:%d">%d</td>' % (min(.72, .1 + n * .085), 800 if n > 3 else 600, n)
    row = "".join("<tr><td>%s</td>%s<td><b>%d</b></td></tr>" % (html.escape(t), "".join(cell(T[r].count(t)) for r in rs), n) for t, n in sorted(names.items(), key=lambda x: -x[1]))
    return ('<div class="sq-scroll"><table class="trend"><thead><tr><th>주제</th>%s<th>합계</th></tr></thead><tbody>%s</tbody></table></div>'
            % ("".join("<th>%s</th>" % r for r in rs), row))


def build_note(name):
    """핵심 정리 한 쪽 — 주차 원고 형식 그대로 (:::check 는 화면에 안 나옴). 돌려주는 값 = {주제: 절 번호}"""
    md = open(os.path.join(SRC, name + ".md"), encoding="utf-8").read(); md = re.sub(r"^:::check\n.*?^:::\n", "", md, flags=re.M | re.S)
    at, k = {}, 0
    for ln in md.splitlines():
        k += ln.startswith("## "); m = re.search(r"\(주제-(.+?)\.html\)", ln)
        if m:
            at[m.group(1)] = k
    bw.SQL_PAGE = True; title, body = bw.render_md(md); bw.SQL_PAGE = False
    i = NOTES.index(name); other = NOTES[1 - i]
    pager = '<nav class="wk-pager">%s%s</nav>' % (("<span></span>", '<a class="next" href="%s.html">다음 · <b>%s 정리</b> ›</a>' % (other, other)) if i == 0 else ('<a class="prev" href="%s.html">‹ 이전 · <b>%s 정리</b></a>' % (other, other), "<span></span>"))
    page = """
    <div class="wk-bar"><a href="../SQLD.html">← SQLD 정리</a><span class="wk-hint">시험까지 <b data-dday></b></span></div>
    <header class="page-head"><h1>📘 %s</h1><p>SQLD 핵심 정리 · 표의 예제 결과는 실제로 돌려서 확인했어요</p></header>
    %s
    %s
    %s
""" % (html.escape(title), pager, body, pager)
    js = '<script src="../quiz.js?v=%s"></script>\n<script src="../sqld.js?v=%s"></script>\n' % (V, SV)
    open(os.path.join(ROOT, "sqld", name + ".html"), "w", encoding="utf-8").write(HEAD.format(a="../", v=V, title="SQLD " + title, desc="SQLD 핵심 정리 · " + title, css=bw.PAGE_CSS + CSS) + page + FOOT.format(a="../", v=V, js=js))
    return at


def build_topics(Q, note):
    """주제별 모아 풀기 — Q = {회차: 문제들} · 새 회차가 앞"""
    of2 = {(lb, p): t for t, _, p, L in TOPICS for lb in L}; got = {t: [] for t, *_ in TOPICS}
    for r in sorted(Q, reverse=True):
        for n, q in enumerate(Q[r], 1):
            t = of2.get((q["topic"], 1 if n <= 10 else 2)); assert t, "TOPICS 에 없는 주제 이름: %d회 %d번 %s" % (r, n, q["topic"])
            got[t].append((r, n, q))
    ks = [t for t, *_ in TOPICS if got[t]]
    for t, title, p, _ in TOPICS:
        if not got[t]:
            continue
        i = ks.index(t); nm = {a: b for a, b, *_ in TOPICS}
        nav = lambda j, cls, f: '<a class="%s" href="주제-%s.html">%s</a>' % (cls, ks[j], f % html.escape(nm[ks[j]])) if 0 <= j < len(ks) else "<span></span>"
        pager = '<nav class="wk-pager">%s%s</nav>' % (nav(i - 1, "prev", "‹ 이전 · <b>%s</b>"), nav(i + 1, "next", "다음 · <b>%s</b> ›"))
        where = next(('<a class="tq" href="%s.html#s%d">📘 정리 먼저 읽기</a>' % (x, note[x][t]) for x in note if t in note[x]), "")
        body = """
    <div class="wk-bar"><a href="../SQLD.html#topics">← SQLD 정리</a><span class="wk-hint">시험까지 <b data-dday></b></span></div>
    <header class="page-head"><h1>🎯 %s</h1><p>%s · 회차에서 모은 %d문제 (새 회차부터)</p></header>
    %s
    <section class="card"><p style="margin:0">%s</p></section>
    <div class="sbar" id="sbar" data-round="t-%s"><span id="sb-mode">✍️ 누르면 바로 채점</span><span id="sb-score"></span><span class="sp"></span><button type="button" id="sb-left">안 푼 문제만</button></div>
    <section class="card" id="part1">%s</section>
    %s
""" % (html.escape(title), PART[p].split(" · ")[0], len(got[t]), pager, where or "회차 문제에서 이 주제만 모았어요.", t, "".join(question(r, n, q, k) for k, (r, n, q) in enumerate(got[t], 1)), pager)
        js = '<script src="../quiz.js?v=%s"></script>\n<script src="../sqld.js?v=%s"></script>\n' % (V, SV)
        open(os.path.join(ROOT, "sqld", "주제-%s.html" % t), "w", encoding="utf-8").write(HEAD.format(a="../", v=V, title="SQLD · " + title, desc="SQLD 주제별 문제 · " + title, css=bw.PAGE_CSS + CSS) + body + FOOT.format(a="../", v=V, js=js))
    return {t: ["%d-%d" % (r, n) for r, n, _ in got[t]] for t in ks}


def build_hub(done, counts, tmap):
    T = json.load(open(os.path.join(SRC, "topics.json"), encoding="utf-8"))
    grid = ""
    for y in sorted({d[:4] for _, d in ROUNDS}, reverse=True):
        c = ""
        for r, d in sorted((x for x in ROUNDS if x[1][:4] == y), reverse=True):
            c += ('<a href="sqld/%d회.html"><b>%d회</b><small>%s · %d문제</small><span class="pg" data-prog="r%d"><i></i></span></a>' % (r, r, d[5:], counts[r], r) if r in done else '<span><b>%d회</b><small>%s · 준비 중</small></span>' % (r, d[5:]))
        grid += "<h3>%s년</h3><div class=\"rgrid\">%s</div>" % (y, c)
    ys = sorted({d[:4] for _, d in ROUNDS}); span = dict(ny=len(ys), y0=ys[0], y1=ys[-1], r0=ROUNDS[0][0], r1=ROUNDS[-1][0], nr=len(ROUNDS), nq=50 * len(ROUNDS))
    hero = """
    <a class="back-link" href="index.html#cert" style="display:inline-block;margin-bottom:14px;color:var(--main);font-weight:800;text-decoration:none;font-size:14px;">← 자격증으로 돌아가기</a>
    <div class="hero" id="sqld-hero" data-exam="{e}" data-from="2026-12-23T00:00:00">
        <div class="hero-eyebrow">SQLD 시험까지</div>
        <div class="hero-clock" id="sq-clock"></div>
        <div class="hero-date">2027년 3월 13일 (토) 10:00</div>
        <div class="hero-bar"><i id="sq-bar"></i></div>
        <div class="hero-pct" id="sq-pct"></div>
    </div>
    <header class="page-head"><h1>📜 SQLD · {ny}년 정리</h1><p>{y0} ~ {y1}년 · {r0}회 ~ {r1}회 ({nr}번)</p></header>
""".format(e=EXAM, **span)
    exam = bw.render_md("""# x
:::exam
일시 :: 2027년 3월 13일(토) 10:00 · 90분
📝 시험 방식 :: 모두 객관식 50문제 · 1과목 10문제(20점) · 2과목 40문제(80점) · 한 문제 2점
🎯 합격 :: 60점 이상(30문제) · 과목마다 40% 이상 → 1과목 4문제 · 2과목 16문제는 꼭 맞히기
🗂 1과목 범위 :: 데이터 모델링의 이해 · 데이터 모델과 SQL
🗂 2과목 범위 :: SQL 기본 · SQL 활용 · 관리 구문(DML · TCL · DDL · DCL)
📌 :: SQL 은 Oracle 기준으로 나와요 (NULL 은 오름차순에서 맨 뒤 · 빈 문자열은 NULL). SQL Server 와 다른 점을 묻기도 해요.
📌 :: 날짜는 접수할 때 데이터자격검정(dataq.or.kr)에서 한 번 더 확인하세요.
:::
""")[1].replace("교수님 시험 안내", "시험 안내").replace("교수님 <", "<")
    today = """
    <section class="card" id="today"><h2>📅 오늘의 10문제</h2>
        <p id="td-text" style="margin:0 0 4px">12월 23일부터 하루에 10문제씩 풀면 시험 <b>전날</b>에 딱 끝나요.</p>
        <div class="sq-go" style="grid-template-columns:repeat(2,minmax(0,1fr))"><a class="on" id="td-go" href="#rounds">오늘의 10문제<small id="td-sub"></small></a><a id="td-next" href="#rounds">▶ 이어서 풀기<small id="td-nsub">아직 안 푼 첫 문제부터</small></a></div>
        <p style="margin:12px 0 0"><b>지금까지</b> <span id="td-all">0 / %d문제</span></p><span class="pg" data-prog="all"><i></i></span>
    </section>
    <section class="card" id="notes"><h2>📘 핵심 정리</h2>
        <div class="sq-go">%s%s</div>
    </section>""" % (sum(counts.values()), '<a href="sqld/1과목.html">1과목 정리<small>데이터 모델링의 이해 · 10문제</small></a><a href="sqld/2과목.html">2과목 정리<small>SQL 기본 및 활용 · 40문제</small></a>', '<a href="weeks/anim/SQLD-그림정리.html">🎨 그림으로 보기<small>눌러 보며 이해하는 그림</small></a>' if os.path.exists(os.path.join(ROOT, "weeks", "anim", "SQLD-그림정리.html")) else "")
    tg = ""
    for p in (1, 2):
        tg += "<h3>%s</h3><div class=\"tgrid\">%s</div>" % (PART[p], "".join('<a href="sqld/주제-%s.html"><b>%s</b><small>%d문제 <i class="pgt" data-pct="t-%s"></i></small><span class="pg" data-prog="t-%s"><i></i></span></a>' % (t, html.escape(n), len(tmap[t]), t, t) for t, n, q, _ in TOPICS if q == p and t in tmap))
    topics = '<section class="card" id="topics"><h2>🎯 주제별로 모아 풀기</h2><p>정리를 읽고 바로 그 주제만 이어서 풀어 봐요. 막대는 푼 만큼 차요.</p>%s</section>' % tg
    topics += '<script type="application/json" id="sq-map">%s</script>' % json.dumps({"rounds": {str(r): counts[r] for r in done}, "topics": tmap}, ensure_ascii=False, separators=(",", ":"))
    body = hero + exam + today + topics + '<section class="card" id="rounds"><h2>🗓️ 회차별 문제</h2><p>%s</p>%s</section>' % (NOTE, grid)
    body += '<section class="card" id="trend"><h2>📊 {ny}년 동안 뭐가 나왔나</h2><p>{r0}회 ~ {r1}회 {nq}문제를 주제별로 세어 본 표예요. 진할수록 많이 나왔어요. 공개된 복원 자료를 낱말로 분류한 <b>대략값</b>이라 한두 문제는 다를 수 있어요. 시험 범위는 <b>2024년(52회)부터</b> 지금처럼 바뀌었어요 — 인덱스 · 실행계획 · 조인 수행 원리 · 절차형 SQL 이 빠지고 PIVOT · 정규표현식 · Top N 이 들어왔어요.</p>%s</section>'.format(**span) % trend(T)
    out = HEAD.format(a="", v=V, title="SQLD · {ny}년 정리".format(**span), desc="SQLD 시험 카운트다운 · {y0} ~ {y1}년 출제 주제 정리와 새로 만든 문제".format(**span), css=bw.PAGE_CSS + CSS + HERO) + body + FOOT.format(a="", v=V, js='<script src="quiz.js?v=%s"></script>\n<script src="sqld.js?v=%s"></script>\n' % (V, SV))
    open(os.path.join(ROOT, "SQLD.html"), "w", encoding="utf-8").write(out)


HERO = ""


def main():
    global HERO
    idx = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()          # 첫 화면 히어로와 똑같은 모양
    root = dict(re.findall(r"(--[\w-]+)\s*:\s*([^;}]+)", idx[idx.index(":root"):idx.index("}", idx.index(":root"))]))
    css = open(os.path.join(ROOT, "style.css"), encoding="utf-8").read()
    HERO = ":root{" + "".join("%s:%s;" % (k, v.strip()) for k, v in root.items() if k + ":" not in css.replace(" ", "")) + "}\n"      # style.css 에 없는 변수만 (모서리 · 그림자)
    HERO += idx[idx.index("        .hero { position:relative;"):idx.index("        .hero-done {")] + "@media (max-width:480px){ .seg{ min-width:62px; padding:9px 6px 7px; } .seg-n{ font-size:25px; } }\n"
    done = [r for r, _ in ROUNDS if os.path.exists(os.path.join(SRC, "%d.md" % r))]
    Q = {r: build_round(r, d, done) for r, d in ROUNDS if r in done}; counts = {r: len(Q[r]) for r in Q}
    note = {x: build_note(x) for x in NOTES if os.path.exists(os.path.join(SRC, x + ".md"))}
    tmap = build_topics(Q, note)
    for x in note:                                 # 정리의 🎯 링크가 있는 주제인지
        assert set(note[x]) <= {t for t, *_ in TOPICS}, "정리에 없는 주제 링크: %s" % (set(note[x]) - {t for t, *_ in TOPICS})
    build_hub(done, counts, tmap)
    print("SQLD.html · 회차", ", ".join("%d회(%d)" % (r, counts[r]) for r in done) or "아직 없음")


if __name__ == "__main__":
    main()
