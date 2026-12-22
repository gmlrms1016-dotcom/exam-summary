# -*- coding: utf-8 -*-
"""SQLD 그림 정리 (2026-12-23) → weeks/anim/SQLD-그림정리.html

사용: python3 scripts/build_sqld_fig.py
- 틀(모양 · 단계 버튼 · 필기 · 겹침 검사 figCheck)은 weeks/anim/데이터베이스관리-그림정리.html 과 똑같이 그대로 가져옴
- 그림마다 week = 과목 번호 → `?week=1` 1과목 그림만 · `?week=2` 2과목 그림만 · `#이름` 그 그림부터 · `?one=1#이름` 탭 없이 그 그림만 (정리 글에 끼울 때)
- 그림 폭은 600 고정 · 높이는 내용만큼 길게 (계산은 한 줄에 하나씩)
"""
import html
import json
import os
import re

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
BASE = os.path.join(ROOT, "weeks", "anim", "데이터베이스관리-그림정리.html")
OUT = os.path.join(ROOT, "weeks", "anim", "SQLD-그림정리.html")
GREEN, RED, AMBER, BLUE, PURPLE, MAIN = "--ex", "--ap", "--light", "--inh", "--cell", "--main"


def mix(c, p=24):
    return "color-mix(in srgb,var(%s) %d%%,var(--card))" % (c, p)


def T(x, y, s, cls="t", a="middle", fill=None):
    return '<text x="%g" y="%g" text-anchor="%s" class="%s"%s>%s</text>' % (x, y, a, cls, ' style="fill:var(%s)"' % fill if fill else "", html.escape(str(s), quote=False))


def B(x, y, w, h, fill=None, stroke="--line", rx=9, sw=2, dash=False):
    return '<rect x="%g" y="%g" width="%g" height="%g" rx="%g" style="fill:%s;stroke:var(%s);stroke-width:%g%s"/>' % (x, y, w, h, rx, fill or "var(--card)", stroke, sw, ";stroke-dasharray:7 5" if dash else "")


def P(d, c="--ink2", sw=2.4, dash=False, fill="none"):
    return '<path d="%s" class="d" style="stroke:var(%s);stroke-width:%g;fill:%s%s"/>' % (d, c, sw, fill, ";stroke-dasharray:8 6" if dash else "")


def A(x1, y1, x2, y2, c="--ink2", sw=2.4):
    """화살표 (곧은 선 + 촉)"""
    import math
    L = math.hypot(x2 - x1, y2 - y1) or 1; ux, uy = (x2 - x1) / L, (y2 - y1) / L; bx, by = x2 - ux * 11, y2 - uy * 11
    return P("M%g %g L%g %g" % (x1, y1, bx, by), c, sw) + '<path d="M%g %g L%g %g L%g %g Z" style="fill:var(%s)"/>' % (x2, y2, bx - uy * 6, by + ux * 6, bx + uy * 6, by - ux * 6, c)


def G(s, *p):
    return '<g data-s="%d">%s</g>' % (s, "".join(p)) if s else "<g>%s</g>" % "".join(p)


def tbl(x, y, ws, head, rows, hl=None, name=None, rh=33, key=None):
    """표 — hl = {(행, 열) 또는 행: 색} · name = 위 이름표 · key = 밑줄 칠 열 번호들. (그림, 아래쪽 y) 돌려줌"""
    o, hl, X = "", hl or {}, [x]
    for w in ws:
        X.append(X[-1] + w)
    if name:
        o += T(x + 2, y + 16, name, "t b", "start"); y += 25
    for r, row in enumerate(([head] if head else []) + rows):
        k = r - (1 if head else 0); yy = y + r * rh
        for c, v in enumerate(row):
            col = hl.get((k, c)) or hl.get(k)
            f = mix("--main", 15) if k < 0 else mix(col, 30) if col else "var(--card)"
            o += '<rect x="%g" y="%g" width="%g" height="%g" style="fill:%s;stroke:var(--line);stroke-width:1.6"/>' % (X[c], yy, ws[c], rh, f)
            null = v == "NULL"
            o += T((X[c] + X[c + 1]) / 2, yy + rh / 2 + 6, v, "t" + (" b" if k < 0 else ""), fill="--ink2" if null else None)
            if k < 0 and key and c in key:
                o += '<line x1="%g" x2="%g" y1="%g" y2="%g" style="stroke:var(--ink);stroke-width:1.6"/>' % (X[c] + 12, X[c + 1] - 12, yy + rh - 6, yy + rh - 6)
    return o, y + (len(rows) + (1 if head else 0)) * rh


FIGS = []


def fig(id, week, tab, src, H, svg, steps, note):
    FIGS.append(dict(id=id, week=week, tab=tab, src=src, H=H, svg=svg, steps=steps, note=note))


# ───────────────────────── 1과목 ─────────────────────────
def f_schema():
    s = G(1, T(14, 30, "외부 스키마", "b", "start", BLUE), T(14, 52, "사용자마다 보는 모습 · 여러 개", "s", "start"),
          *[B(14 + i * 196, 66, 180, 62, mix(BLUE, 16), BLUE) + T(104 + i * 196, 92, a, "t b") + T(104 + i * 196, 115, b, "s") for i, (a, b) in enumerate((("고객센터 화면", "이름 · 전화"), ("배송 프로그램", "이름 · 주소"), ("매출 보고서", "지역 · 합계")))])
    s += G(2, T(14, 236, "개념 스키마", "b", "start", GREEN), T(14, 258, "조직 전체를 하나로 합친 모습 · 하나", "s", "start"), B(14, 272, 572, 66, mix(GREEN, 16), GREEN), T(300, 299, "회원 · 주문 · 상품 테이블과 그 관계 전부", "t b"), T(300, 324, "모든 사용자의 관점을 합친 것", "s"))
    s += G(3, T(14, 446, "내부 스키마", "b", "start", AMBER), T(14, 468, "실제로 저장되는 모습 · 하나", "s", "start"), B(14, 482, 572, 66, mix(AMBER, 16), AMBER), T(300, 509, "파일 · 인덱스 · 저장 방식", "t b"), T(300, 534, "디스크에 어떻게 담기는지", "s"))
    s += G(4, A(430, 268, 430, 136, BLUE), T(446, 192, "논리적 독립성", "t b", "start", BLUE), T(446, 214, "개념이 바뀌어도", "s", "start"), T(446, 234, "외부는 그대로", "s", "start"))
    s += G(5, A(430, 478, 430, 346, AMBER), T(446, 402, "물리적 독립성", "t b", "start", AMBER), T(446, 424, "내부가 바뀌어도", "s", "start"), T(446, 444, "개념은 그대로", "s", "start"))
    fig("schema", 1, "① 3단계 스키마", "1과목 · 3단계 스키마와 데이터 독립성", 560, s, [
        "<b>외부 스키마</b> — 사용자나 프로그램이 <b>자기에게 필요한 부분만</b> 본 모습이에요. 그래서 여러 개예요. 뷰(VIEW)가 대표적이에요.",
        "<b>개념 스키마</b> — 회사 전체의 데이터를 <b>하나로 합친</b> 모습이에요. 우리가 만드는 테이블과 관계 전체라고 생각하면 돼요.",
        "<b>내부 스키마</b> — 데이터가 디스크에 <b>실제로 저장되는</b> 방법이에요.",
        "<b>논리적 독립성</b> — 테이블을 둘로 나눠도(개념이 바뀜) 같은 이름의 뷰를 만들어 두면 화면 프로그램(외부)은 안 고쳐도 돼요.",
        "<b>물리적 독립성</b> — 저장 장치를 바꾸거나 인덱스를 새로 만들어도(내부가 바뀜) 테이블(개념)은 그대로예요. <b>무엇이 바뀌었는지</b>를 먼저 찾으면 틀리지 않아요."],
        "두 스키마를 이어 주는 규칙을 <b>사상(Mapping)</b> 이라고 해요 — 외부/개념 사상 · 개념/내부 사상")


def f_ent():
    t, y2 = tbl(40, 96, [130, 110, 110], ["회원번호", "이름", "등급"], [["1", "가온", "VIP"], ["2", "나래", "일반"], ["3", "다온", "VIP"]], key=[0], rh=44)
    s = G(1, T(40, 40, "엔터티 = 회원", "b", "start", MAIN), T(40, 64, "관리해야 하는 것 하나 → 테이블", "s", "start"), t)
    ov = lambda x, y, w, h, c: '<rect x="%g" y="%g" width="%g" height="%g" rx="6" style="fill:color-mix(in srgb,var(%s) 26%%,transparent);stroke:var(%s);stroke-width:3"/>' % (x, y, w, h, c, c)
    s += G(2, ov(40, 184, 350, 44, GREEN), A(480, 206, 400, 206, GREEN), T(486, 200, "인스턴스", "t b", "start", GREEN), T(486, 222, "행 하나", "s", "start"))
    s += G(3, ov(170, 96, 110, 176, BLUE), A(225, 318, 225, 280, BLUE), T(225, 340, "속성 = 칼럼 하나", "t b", "middle", BLUE))
    s += G(4, ov(280, 228, 110, 44, AMBER), A(480, 272, 400, 254, AMBER), T(486, 270, "속성값", "t b", "start", AMBER), T(486, 292, "칸 하나", "s", "start"))
    s += G(5, ov(40, 96, 130, 176, RED), A(105, 318, 105, 280, RED), T(20, 366, "주식별자 — 하나하나를 구분", "t b", "start", RED))
    s += G(6, B(20, 392, 560, 92, mix("--main", 10), "--main"), T(40, 420, "엔터티 1개  →  인스턴스 2개 이상", "t", "start"), T(40, 444, "엔터티 1개  →  속성 2개 이상", "t", "start"), T(40, 468, "인스턴스의 속성 1개  →  속성값은 꼭 1개", "t b", "start"))
    fig("ent", 1, "② 엔터티와 속성", "1과목 · 엔터티 · 인스턴스 · 속성 · 속성값", 500, s, [
        "<b>엔터티</b> — 업무에서 저장하고 관리해야 하는 것 하나예요. 테이블로 만들면 <b>테이블 이름</b>이 돼요.",
        "<b>인스턴스</b> — 엔터티에 들어 있는 하나하나, 곧 <b>행</b>이에요. 둘 이상 있어야 엔터티예요.",
        "<b>속성</b> — 인스턴스를 설명하는 항목, 곧 <b>칼럼</b>이에요.",
        "<b>속성값</b> — 칸 하나의 값이에요. ‘집 02-1, 휴대폰 010-2’처럼 <b>두 개를 넣으면 안 돼요</b>.",
        "<b>주식별자</b> — 겹치지 않고(유일성) · 꼭 필요한 것만(최소성) · 바뀌지 않고(불변성) · 늘 값이 있어야(존재성) 해요.",
        "개수를 묻는 문제는 이 세 줄로 풀어요. 마지막 줄의 <b>꼭 1개</b>가 함정으로 가장 많이 나와요."],
        "이 표는 엔터티 1개 · 속성 3개 · 인스턴스 3개 · 속성값 9개예요")


def f_crow():
    def end(y, kind):
        o = P("M40 %g L226 %g" % (y, y), "--ink", 2.6) + B(226, y - 24, 92, 48, mix("--main", 12), "--main") + T(272, y + 6, "상대편", "t")
        if kind[0] == "0":
            o += '<circle cx="182" cy="%g" r="9" style="fill:var(--card);stroke:var(--ink);stroke-width:2.6"/>' % y
        else:
            o += P("M184 %g L184 %g" % (y - 13, y + 13), "--ink", 2.8)
        o += P("M210 %g L210 %g" % (y - 13, y + 13), "--ink", 2.8) if kind[1] == "1" else P("M200 %g L226 %g M200 %g L226 %g" % (y, y - 15, y, y + 15), "--ink", 2.6)
        return o
    s = ""
    for i, (k, a, b) in enumerate((("11", "꼭 하나", "최소 1 · 최대 1"), ("01", "없거나 하나", "최소 0 · 최대 1"), ("1N", "하나 이상", "최소 1 · 최대 여럿"), ("0N", "없거나 여럿", "최소 0 · 최대 여럿"))):
        y = 46 + i * 74; s += G(i + 1, end(y, k), T(344, y - 2, a, "b", "start", MAIN), T(344, y + 22, b, "s", "start"))
    y = 402
    s += G(5, T(20, 340, "예 — 고객과 주문", "b", "start"), B(20, y - 34, 130, 68, mix(BLUE, 16), BLUE), T(85, y + 6, "고객", "t b"), B(450, y - 34, 130, 68, mix(GREEN, 16), GREEN), T(515, y + 6, "주문", "t b"),
           P("M150 %g L450 %g" % (y, y), "--ink", 2.6), P("M168 %g L168 %g M180 %g L180 %g" % (y - 13, y + 13, y - 13, y + 13), "--ink", 2.8),
           '<circle cx="406" cy="%g" r="9" style="fill:var(--card);stroke:var(--ink);stroke-width:2.6"/>' % y, P("M424 %g L450 %g M424 %g L450 %g" % (y, y - 15, y, y + 15), "--ink", 2.6))
    s += G(6, A(190, y + 62, 410, y + 62, BLUE), T(300, y + 88, "고객 한 명은 주문을 없거나 여럿 한다", "t b", "middle", BLUE))
    s += G(7, A(410, y + 116, 190, y + 116, GREEN), T(300, y + 142, "주문 하나는 꼭 한 명의 고객이 한다", "t b", "middle", GREEN))
    fig("crow", 1, "③ 까마귀발 읽기", "1과목 · ERD (IE 표기법)", 562, s, [
        "세로선 두 개 — <b>꼭 하나</b>. 안쪽 기호가 최소, 상대편에 가까운 기호가 최대예요.",
        "동그라미 + 세로선 — <b>없거나 하나</b>. 동그라미는 숫자 0 이라고 생각해요.",
        "세로선 + 까마귀발 — <b>하나 이상</b>. 까마귀발은 여럿이라는 뜻이에요.",
        "동그라미 + 까마귀발 — <b>없거나 여럿</b>.",
        "고객 쪽 끝은 세로선 두 개, 주문 쪽 끝은 동그라미와 까마귀발이에요.",
        "<b>읽는 법</b> — 읽기 시작하는 쪽을 ‘하나’로 놓고 <b>상대편 끝</b>을 읽어요. 고객에서 시작하면 주문 쪽 끝을 봐요 → 없거나 여럿.",
        "거꾸로 주문에서 시작하면 고객 쪽 끝을 봐요 → 꼭 하나. 그래서 주문의 고객번호는 <b>NOT NULL</b> 로 만들어요."],
        "외래키는 까마귀발이 있는 쪽(여럿 쪽)에 둬요 — 여기서는 주문에 고객번호")


def f_iden():
    def ent(x, y, name, pk, at, c, w=250):
        o = T(x + 4, y - 10, name, "b", "start", c); h1 = 16 + 28 * len(pk); h2 = 16 + 28 * len(at)
        o += B(x, y, w, h1 + h2, None, c, 10); o += '<line x1="%g" x2="%g" y1="%g" y2="%g" style="stroke:var(%s);stroke-width:2"/>' % (x, x + w, y + h1, y + h1, c)
        for i, v in enumerate(pk):
            o += T(x + 18, y + 27 + i * 28, v, "t b", "start")
        for i, v in enumerate(at):
            o += T(x + 18, y + h1 + 27 + i * 28, v, "t", "start")
        return o, y + h1 + h2
    a, ya = ent(20, 66, "주문 (부모)", ["주문번호"], ["주문일"], BLUE); b, yb = ent(20, 250, "주문상세 (자식)", ["주문번호 (FK)", "상세순번"], ["수량"], BLUE)
    c, yc = ent(330, 66, "부서 (부모)", ["부서코드"], ["부서명"], AMBER); d, yd = ent(330, 250, "사원 (자식)", ["사번"], ["이름", "부서코드 (FK)"], AMBER)
    ov = lambda x, y, w, c: '<rect x="%g" y="%g" width="%g" height="28" rx="6" style="fill:color-mix(in srgb,var(%s) 28%%,transparent);stroke:var(%s);stroke-width:2.4"/>' % (x, y, w, c, c)
    s = G(1, T(145, 24, "식별자 관계", "b", "middle", BLUE), a, b)
    s += G(2, P("M145 %g L145 212" % ya, BLUE, 3.4), T(160, 194, "실선", "t b", "start", BLUE), ov(28, 256, 234, BLUE))
    s += G(3, T(455, 24, "비식별자 관계", "b", "middle", AMBER), c, d)
    s += G(4, P("M455 %g L455 212" % yc, AMBER, 3.4, True), T(470, 194, "점선", "t b", "start", AMBER), ov(338, 328, 234, AMBER))
    s += G(5, B(20, 420, 250, 124, mix(BLUE, 12), BLUE), T(145, 448, "강한 연결", "t b"), T(145, 474, "부모 없이 생길 수 없음", "s"), T(145, 498, "너무 이어지면", "s"), T(145, 522, "주식별자가 길어짐", "s"))
    s += G(6, B(330, 420, 250, 124, mix(AMBER, 12), AMBER), T(455, 448, "약한 연결", "t b"), T(455, 474, "부모 없이도 생길 수 있음", "s"), T(455, 498, "위로 거슬러 가려면", "s"), T(455, 522, "조인이 늘어남", "s"))
    fig("iden", 1, "④ 식별자 관계", "1과목 · 식별자 관계와 비식별자 관계", 558, s, [
        "<b>식별자 관계</b> — 주문이 있어야 주문상세가 생겨요. 상자의 위 칸이 주식별자, 아래 칸이 일반 속성이에요.",
        "부모의 주문번호가 자식의 <b>주식별자 안으로</b> 들어왔어요. 선은 <b>실선</b>이에요.",
        "<b>비식별자 관계</b> — 사원은 사번만으로 구분돼요. 아직 부서가 없는 사원도 있을 수 있어요.",
        "부모의 부서코드가 자식의 <b>일반 속성으로</b> 들어왔어요. 선은 <b>점선</b>이에요.",
        "식별자 관계는 자식이 부모에게 <b>꼭 매여</b> 있어요. 아래로 계속 이어지면 주식별자가 길어져서 조인 조건이 늘어나요.",
        "비식별자 관계는 자식이 <b>따로 살 수</b> 있어요. 부모가 사라져도 남아야 하는 것(노트북 · 사원)에 써요."],
        "부모의 주식별자가 자식의 주식별자 <b>전부</b>이면 1:1, 자식 것이 <b>더 있으면</b> 1:M 이에요")


def f_nf():
    t0, y0 = tbl(20, 44, [70, 80, 130], ["학번", "이름", "수강과목"], [["1", "가온", "DB, OS"], ["2", "나래", "DB"]], {(0, 2): RED}, key=[0])
    t1, y1 = tbl(20, 236, [64, 64, 74, 64, 92, 84], ["학번", "과목", "이름", "점수", "교수", "교수실"], [["1", "DB", "가온", "90", "김교수", "301"], ["1", "OS", "가온", "80", "이교수", "302"], ["2", "DB", "나래", "70", "김교수", "301"]], key=[0, 1])
    s = G(1, T(20, 26, "정규화하기 전", "b", "start", RED), t0, T(318, 98, "한 칸에 값이 두 개!", "t b", "start", RED))
    s += G(2, A(160, y0 + 8, 160, y0 + 40), T(178, y0 + 32, "한 칸에 하나씩", "s", "start"), T(20, 218, "제1정규형 — 원자값", "b", "start", GREEN), t1)
    ov = lambda x, w, c: '<rect x="%g" y="236" width="%g" height="132" rx="5" style="fill:color-mix(in srgb,var(%s) 22%%,transparent);stroke:var(%s);stroke-width:2.6"/>' % (x, w, c, c)
    s += G(3, ov(148, 74, BLUE), ov(286, 176, AMBER), T(20, 398, "이름은 학번만 알면 정해지고", "t", "start", BLUE), T(20, 422, "교수 · 교수실은 과목만 알면 정해져요", "t", "start", AMBER))
    a, ya = tbl(20, 482, [70, 80], ["학번", "이름"], [["1", "가온"], ["2", "나래"]], name="학생", key=[0]); b, yb = tbl(204, 482, [62, 62, 62], ["학번", "과목", "점수"], [["1", "DB", "90"], ["1", "OS", "80"], ["2", "DB", "70"]], name="수강", key=[0, 1]); c, yc = tbl(410, 482, [58, 72, 54 + 0], ["과목", "교수", "방"], [["DB", "김", "301"], ["OS", "이", "302"]], name="과목", key=[0])
    s += G(4, A(300, 432, 300, 458), T(20, 474, "제2정규형 — 부분 종속 없애기", "b", "start", GREEN), a, b, c)
    s += G(5, '<rect x="468" y="507" width="126" height="99" rx="5" style="fill:color-mix(in srgb,var(%s) 22%%,transparent);stroke:var(%s);stroke-width:2.6"/>' % (PURPLE, PURPLE), T(590, 664, "방은 과목이 아니라 교수를 알면 정해져요", "t", "end", PURPLE))
    d, yd = tbl(120, 744, [80, 100], ["과목", "교수"], [["DB", "김교수"], ["OS", "이교수"]], name="과목", key=[0]); e, ye = tbl(350, 744, [100, 80], ["교수", "방"], [["김교수", "301"], ["이교수", "302"]], name="교수", key=[0])
    s += G(6, A(480, 676, 480, 712), T(20, 730, "제3정규형 — 이행 종속 없애기", "b", "start", GREEN), d, e)
    s += G(7, B(20, 890, 560, 96, mix("--main", 10), "--main"), T(40, 918, "김교수의 방이 바뀌면?", "t b", "start"), T(40, 942, "제1정규형 = 여러 행을 고침 (빠뜨리면 이상 현상)", "t", "start"), T(40, 968, "제3정규형 = 한 행만 고침", "t b", "start", GREEN))
    fig("nf", 1, "⑤ 🔥 정규화", "1과목 · 정규화 1 → 2 → 3", 1002, s, [
        "한 칸에 ‘DB, OS’ 두 개가 들어 있어요. 과목별로 세거나 찾기가 어려워요.",
        "<b>제1정규형</b> — 한 칸에 값을 하나씩. 행이 세 개로 늘고, 주식별자는 <b>학번 + 과목</b>이 됐어요 (점수와 교수 칸도 함께 적었어요).",
        "주식별자는 둘을 합친 것인데 <b>한쪽만 알아도</b> 정해지는 칸이 있어요. 이것이 <b>부분 종속</b>이에요. 그래서 ‘가온’과 ‘김교수 301’이 되풀이돼요.",
        "<b>제2정규형</b> — 학번에만 매인 것은 학생으로, 과목에만 매인 것은 과목으로 떼어 내요. 둘 다 알아야 정해지는 점수만 수강에 남아요.",
        "과목 테이블을 보면 방은 과목이 아니라 <b>교수</b>가 정해요. 과목 → 교수 → 방, 이렇게 건너서 매인 것이 <b>이행 종속</b>이에요.",
        "<b>제3정규형</b> — 교수와 방을 교수 테이블로 떼어 내요.",
        "나누고 나면 고칠 곳이 <b>한 군데</b>예요. 대신 모두 함께 보려면 조인이 필요해요."],
        "주식별자가 속성 <b>하나</b>뿐이면 부분 종속이 생길 수 없어서 제2정규형은 저절로 만족해요")


# ───────────────────────── 2과목 ─────────────────────────
def f_order():
    D = [("가온", "개발", 300), ("나래", "개발", 500), ("다온", "영업", 400), ("라온", "영업", 150), ("마온", "인사", 600), ("바온", "인사", 100)]
    clause = lambda y, n, t, c: B(16, y, 214, 52, mix(c, 14), c) + '<circle cx="42" cy="%g" r="14" style="fill:var(%s)"/>' % (y + 26, c) + T(42, y + 32, n, "t b w") + T(66, y + 32, t, "t b m", "start")
    t, y1 = tbl(290, 40, [90, 90, 90], ["이름", "부서", "급여"], [[a, b, str(c)] for a, b, c in D], rh=30)
    s = G(1, clause(40, "1", "FROM 직원", BLUE), t, T(250, 60, "6행", "t b", "middle", BLUE))
    cross = "".join(P("M292 %g L558 %g" % (40 + 30 * (i + 1) + 15, 40 + 30 * (i + 1) + 15), RED, 3) for i in (3, 5))
    s += G(2, clause(112, "2", "WHERE 급여", RED), T(66, 184, ">= 200", "t b m", "start"), cross, T(250, 134, "4행", "t b", "middle", RED))
    y = 290
    s += G(3, clause(y, "3", "GROUP BY 부서", GREEN), T(258, y + 32, "3묶음", "t b", "middle", GREEN), *[B(300, y - 10 + i * 44, 280, 38, mix(GREEN, 14), GREEN) + T(314, y + 15 + i * 44, a, "t b", "start") + T(566, y + 15 + i * 44, b, "t", "end") for i, (a, b) in enumerate((("개발", "가온 300 · 나래 500"), ("영업", "다온 400"), ("인사", "마온 600")))])
    s += G(4, clause(y + 142, "4", "HAVING COUNT", AMBER), T(66, y + 214, "(*) >= 2", "t b m", "start"), T(258, y + 174, "1묶음", "t b", "middle", AMBER), B(300, y + 148, 280, 38, mix(AMBER, 20), AMBER), T(314, y + 173, "개발", "t b", "start"), T(566, y + 173, "2명", "t", "end"), T(440, y + 210, "영업 · 인사는 1명이라 빠짐", "s"))
    a, _ = tbl(300, y + 244, [100, 90, 90], ["부서", "인원", "합"], [["개발", "2", "800"]])
    s += G(5, clause(y + 250, "5", "SELECT", PURPLE), a, T(258, y + 282, "1행", "t b", "middle", PURPLE))
    s += G(6, clause(y + 332, "6", "ORDER BY", MAIN), T(300, y + 356, "마지막에 줄 세우기", "t", "start"), T(300, y + 380, "SELECT 다음이라 별칭을 쓸 수 있어요", "s", "start"))
    fig("order", 2, "⑥ 실행 순서", "2과목 · SELECT 문이 처리되는 순서", 690, s, [
        "<b>FROM</b> — 테이블에서 6행을 읽어요. 조인도 이때 해요.",
        "<b>WHERE</b> — <b>행</b>을 하나씩 보고 걸러요. 라온(150)과 바온(100)이 빠져 4행. 아직 묶지 않아서 <b>집계함수를 못 써요</b>.",
        "<b>GROUP BY</b> — 부서가 같은 행끼리 묶어요. 4행이 3묶음이 돼요.",
        "<b>HAVING</b> — <b>묶음</b>을 걸러요. 두 명 이상인 개발만 남아요.",
        "<b>SELECT</b> — 보여 줄 칸을 골라요. 별칭은 <b>여기서</b> 생겨서 앞의 WHERE · GROUP BY · HAVING 은 별칭을 몰라요.",
        "<b>ORDER BY</b> — 맨 마지막에 정렬해요. 별칭과 순서 번호를 쓸 수 있는 유일한 곳이에요."],
        "쓰는 순서와 다른 것은 SELECT 의 자리뿐이에요 (쓸 때는 1번, 처리는 5번)")


def f_null():
    s = G(1, T(20, 28, "WHERE 급여 > 200", "b m", "start"), *[B(20, 46 + i * 58, 150, 46, None, "--line") + T(95, 75 + i * 58, v, "t b") for i, v in enumerate(("100", "300", "NULL"))])
    s += G(2, A(176, 69, 232, 69), A(176, 127, 232, 127), A(176, 185, 232, 185), T(330, 75, "100 > 200", "t m"), T(330, 133, "300 > 200", "t m"), T(330, 191, "NULL > 200", "t m"))
    s += G(3, B(440, 46, 140, 46, mix(RED, 22), RED), T(510, 75, "거짓", "t b"), B(440, 104, 140, 46, mix(GREEN, 24), GREEN), T(510, 133, "참", "t b"), B(440, 162, 140, 46, mix(AMBER, 24), AMBER), T(510, 191, "알 수 없음", "t b"))
    s += G(4, T(20, 246, "참인 행만 나와요 → 300 한 행", "b", "start", GREEN))
    s += G(5, P("M20 268 L580 268", "--line", 2), T(20, 302, "3 NOT IN (1, NULL) 은?", "b m", "start"), T(20, 336, "= 3 <> 1  AND  3 <> NULL", "t m", "start"))
    s += G(6, T(20, 366, "= 참  AND  알 수 없음", "t m", "start"))
    s += G(7, T(20, 396, "= 알 수 없음  → 안 나옴", "t b m", "start", RED), T(20, 422, "목록에 NULL 이 하나만 있어도 언제나 0행", "s", "start"))
    t, _ = tbl(20, 446, [130, 150, 140, 140], ["앞", "뒤", "AND", "OR"], [["참", "?", "?", "참"], ["거짓", "?", "거짓", "?"], ["?", "?", "?", "?"]], {(0, 3): GREEN, (1, 2): RED})
    s += G(8, t)
    fig("null", 2, "⑦ 🔥 NULL 과 비교", "2과목 · NULL · NOT IN 의 함정", 592, s, [
        "급여가 100, 300, NULL 인 세 행에서 200 보다 큰 것을 찾아요.",
        "한 행씩 조건에 넣어 봐요.",
        "NULL 은 <b>모르는 값</b>이라서 200 보다 큰지도 몰라요. 참도 거짓도 아닌 <b>알 수 없음</b>이에요.",
        "WHERE 는 <b>참인 행만</b> 통과시켜요. 거짓과 알 수 없음은 똑같이 빠져요.",
        "NOT IN 은 목록의 값과 <b>모두 다른지</b>를 AND 로 물어보는 것이에요.",
        "3 <> 1 은 참이지만, 3 <> NULL 은 알 수 없음이에요.",
        "참 AND 알 수 없음 = 알 수 없음. 그래서 아무 행도 안 나와요. NOT EXISTS 를 쓰거나 서브쿼리에 IS NOT NULL 을 붙여요.",
        "외울 것은 두 칸뿐이에요 — <b>참 OR ? = 참</b>, <b>거짓 AND ? = 거짓</b>. 나머지는 모두 알 수 없음(?)이에요."],
        "NULL 을 찾을 때는 <code>= NULL</code> 이 아니라 <code>IS NULL</code> 을 써요")


def f_join():
    a, ya = tbl(20, 34, [84, 84], ["이름", "부서"], [["가온", "10"], ["나래", "10"], ["다온", "20"], ["라온", "NULL"]], name="직원")
    b, yb = tbl(410, 34, [70, 100], ["코드", "부서명"], [["10", "개발"], ["20", "영업"], ["30", "인사"]], name="부서")
    s = G(1, a, b)
    c = lambda r, k: P("M190 %g L408 %g" % (59 + 33 * r + 49, 59 + 33 * k + 49), GREEN, 3)
    s += G(2, c(0, 0), c(1, 0), c(2, 1))
    IN = [["가온", "개발"], ["나래", "개발"], ["다온", "영업"]]
    def res(x, y, name, cnt, extra, col):
        t, y2 = tbl(x, y + 30, [120, 130], ["이름", "부서명"], IN + extra, {i: col for i in range(3, 3 + len(extra))}, rh=31)
        return T(x + 2, y + 18, name, "t b", "start", col) + T(x + 248, y + 18, cnt, "t b", "end", col) + t
    s += G(3, res(20, 250, "INNER JOIN", "3행", [], GREEN))
    s += G(4, res(330, 250, "직원 LEFT JOIN", "4행", [["라온", "NULL"]], BLUE))
    s += G(5, res(20, 460, "직원 RIGHT JOIN", "4행", [["NULL", "인사"]], AMBER))
    s += G(6, res(330, 460, "FULL JOIN", "5행", [["라온", "NULL"], ["NULL", "인사"]], PURPLE))
    s += G(7, B(20, 704, 560, 70, mix("--main", 10), "--main"), T(40, 732, "CROSS JOIN = 모든 짝", "t b", "start"), T(40, 758, "4행 × 3행 = 12행", "t", "start"))
    fig("join", 2, "⑧ 🔥 조인 종류", "2과목 · INNER · LEFT · RIGHT · FULL · CROSS", 790, s, [
        "직원 4명과 부서 3개예요. 라온은 부서가 없고(NULL), 인사부에는 직원이 없어요.",
        "부서 번호가 같은 것끼리 선으로 이어요. 짝이 <b>세 개</b> 생겨요. NULL 은 아무하고도 이어지지 않아요.",
        "<b>INNER</b> — 선이 이어진 것만. 3행이에요.",
        "<b>LEFT</b> — 왼쪽(직원)은 짝이 없어도 <b>모두</b> 나와요. 라온의 부서명은 NULL 이에요.",
        "<b>RIGHT</b> — 오른쪽(부서)이 모두 나와요. 인사부의 이름 칸은 NULL 이에요.",
        "<b>FULL</b> — 양쪽 모두. LEFT 4 + RIGHT 4 - INNER 3 = 5행이에요.",
        "<b>CROSS</b> — 조건 없이 모든 짝을 지어요. 조인 조건을 빠뜨려도 이렇게 돼요."],
        "결과표에서 NULL 이 <b>오른쪽에만</b> 있으면 LEFT, <b>왼쪽에만</b> 있으면 RIGHT, 양쪽에 다 있으면 FULL 이에요")


def f_onwh():
    a, _ = tbl(20, 34, [70, 90], ["코드", "부서명"], [["10", "개발"], ["20", "영업"], ["30", "인사"]], name="부서"); b, _ = tbl(400, 34, [90, 90], ["이름", "부서"], [["가온", "10"], ["나래", "10"], ["다온", "20"]], name="직원")
    s = G(1, a, b, T(290, 118, "LEFT JOIN", "t b m"), A(200, 134, 380, 134))
    s += G(2, T(20, 232, "① ON 에 쓰면", "b", "start", GREEN), T(20, 258, "ON D.코드 = E.부서 AND E.이름 = '가온'", "t m", "start"), P("M196 304 L300 304", GREEN, 3), T(20, 310, "개발", "t b", "start"), T(320, 310, "가온  ← 두 조건이 다 맞음", "t", "start"), T(20, 340, "영업", "t b", "start"), T(320, 340, "짝 없음 → NULL", "t", "start"), T(20, 370, "인사", "t b", "start"), T(320, 370, "짝 없음 → NULL", "t", "start"))
    c, _ = tbl(150, 390, [150, 150], ["부서명", "이름"], [["개발", "가온"], ["영업", "NULL"], ["인사", "NULL"]])
    s += G(3, c, T(480, 460, "3행", "b", "start", GREEN))
    s += G(4, P("M20 542 L580 542", "--line", 2), T(20, 574, "② WHERE 에 쓰면", "b", "start", RED), T(20, 600, "ON D.코드 = E.부서  WHERE E.이름 = '가온'", "t m", "start"))
    d, _ = tbl(150, 618, [150, 150], ["부서명", "이름"], [["개발", "가온"], ["개발", "나래"], ["영업", "다온"], ["인사", "NULL"]])
    s += G(5, d, T(480, 700, "먼저 조인", "t b", "start"), T(480, 722, "4행", "t", "start"))
    s += G(6, *[P("M152 %g L448 %g" % (618 + 33 * i + 16, 618 + 33 * i + 16), RED, 3) for i in (2, 3, 4)], T(480, 764, "1행만 남음", "t b", "start", RED))
    s += G(7, B(20, 804, 560, 72, mix("--main", 10), "--main"), T(40, 832, "ON = 짝을 지을지 정함 (왼쪽 행은 안 빠짐)", "t b", "start"), T(40, 858, "WHERE = 조인이 끝난 결과를 거름", "t b", "start"))
    fig("onwh", 2, "⑨ ON 과 WHERE", "2과목 · OUTER JOIN 에서 조건의 자리", 890, s, [
        "부서를 왼쪽에 두고 LEFT OUTER JOIN 을 해요. 조건 <code>E.이름 = '가온'</code> 을 어디에 쓰는지만 달라요.",
        "<b>ON 에 쓰면</b> — 짝을 찾을 때 조건을 봐요. 개발부에서는 가온만 짝이 되고, 영업 · 인사는 짝을 못 찾아요.",
        "LEFT JOIN 이라서 짝이 없어도 부서는 <b>모두 남아요</b>. 3행이에요.",
        "<b>WHERE 에 쓰면</b> — 조인을 다 한 다음 조건을 봐요.",
        "먼저 부서 번호만으로 조인하면 4행이 나와요. 인사부의 이름은 NULL 이에요.",
        "그다음 이름이 가온이 아닌 행을 모두 지워요. NULL 도 지워져서 <b>INNER JOIN 과 똑같아져요</b>.",
        "INNER JOIN 에서는 어디에 써도 결과가 같아요. 차이는 <b>OUTER JOIN 에서만</b> 나요."],
        "Oracle 의 (+) 도 같아요 — 조건에 (+) 를 붙이면 ON, 안 붙이면 WHERE")


def f_roll():
    y, s = 40, ""
    R = [("(지역, 분기)", [["서울", "1", "10"], ["서울", "2", "20"], ["부산", "1", "30"], ["부산", "2", "40"]], BLUE, "4행"), ("(지역)", [["서울", "NULL", "30"], ["부산", "NULL", "70"]], GREEN, "2행"), ("(분기)", [["NULL", "1", "40"], ["NULL", "2", "60"]], AMBER, "2행"), ("( ) 총계", [["NULL", "NULL", "100"]], RED, "1행")]
    h, _ = tbl(20, y, [84, 84, 84], ["지역", "분기", "합"], []); s0 = h; y += 33; pos = []
    for i, (n, rows, c, cnt) in enumerate(R):
        t, y2 = tbl(20, y, [84, 84, 84], None, rows, {k: c for k in range(len(rows))}, rh=33); pos.append((y, y2)); s += G(i + 1, (s0 if i == 0 else ""), t, T(286, (y + y2) / 2 - 2, n, "t b", "start", c), T(286, (y + y2) / 2 + 20, cnt, "s", "start")); y = y2 + 10
    x = 416
    def bar(xx, idx, c):
        return "".join('<rect x="%g" y="%g" width="34" height="%g" rx="7" style="fill:%s;stroke:var(%s);stroke-width:2"/>' % (xx, pos[k][0] + 2, pos[k][1] - pos[k][0] - 4, mix(c, 34), c) for k in idx)
    s = G(0, T(20, 24, "묶음 네 가지를 먼저 그려 놓고 고르기", "b", "start")) + s
    s += G(5, bar(420, (0, 1, 3), PURPLE), T(437, y + 16, "ROLLUP", "t b", "middle", PURPLE), T(437, y + 38, "7행", "t b"))
    s += G(6, bar(484, (0, 1, 2, 3), MAIN), T(501, y + 62, "CUBE", "t b", "middle", MAIN), T(501, y + 84, "9행", "t b"))
    s += G(7, bar(548, (1, 2), AMBER), T(588, y + 108, "SETS (지역, 분기)", "t b", "end", AMBER), T(588, y + 130, "4행", "t b", "end"))
    s += G(8, B(20, y + 8, 340, 126, mix("--main", 10), "--main"), T(36, y + 36, "ROLLUP = 오른쪽부터 빼기", "t b", "start"), T(36, y + 62, "(지역, 분기) → (지역) → ( )", "t", "start"), T(36, y + 90, "CUBE = 모든 조합", "t b", "start"), T(36, y + 116, "SETS = 적은 것만", "t b", "start"))
    fig("roll", 2, "⑩ 🔥 ROLLUP · CUBE", "2과목 · 그룹 함수", int(y + 148), s, [
        "지역과 분기로 묶으면 4행이에요. 여기까지는 보통의 GROUP BY 예요.",
        "분기를 합쳐서 <b>지역 소계</b>를 내요. 합친 분기 칸은 NULL 이 돼요. 서울 10 + 20 = 30, 부산 30 + 40 = 70.",
        "지역을 합쳐서 <b>분기 소계</b>를 내요. 1분기 10 + 30 = 40, 2분기 20 + 40 = 60.",
        "모두 합친 <b>총계</b>예요. 두 칸이 다 NULL 이에요.",
        "<b>ROLLUP (지역, 분기)</b> = 4 + 2 + 1 = <b>7행</b>. 분기 소계가 없어요.",
        "<b>CUBE (지역, 분기)</b> = 4 + 2 + 2 + 1 = <b>9행</b>. 네 가지 묶음이 다 있어요.",
        "<b>GROUPING SETS (지역, 분기)</b> = 2 + 2 = <b>4행</b>. 괄호 안에 적은 두 가지뿐이에요.",
        "행의 수를 묻는 문제는 <b>묶음을 하나씩 적고 더하면</b> 끝나요."],
        "비어서 NULL 인 칸은 <code>GROUPING(칼럼) = 1</code> 이에요. 원래 값이 NULL 인 것과 구분할 때 써요")


def f_rank():
    V = [["95", "1", "1", "1"], ["90", "2", "2", "2"], ["90", "2", "2", "3"], ["80", "4", "3", "4"]]
    t, y2 = tbl(20, 40, [110, 130, 170, 150], ["점수", "RANK", "DENSE_RANK", "ROW_NUMBER"], [[r[0], "", "", ""] for r in V], {(1, 0): AMBER, (2, 0): AMBER}, rh=46)
    X = [195, 345, 505]
    s = G(1, t)
    for k, c in enumerate((BLUE, GREEN, PURPLE)):
        s += G(k + 2, *[T(X[k], 40 + 46 * (i + 1) + 29, V[i][k + 1], "b", "middle", c) for i in range(4)])
    s += G(5, B(130, 180 + 46, 130, 46, "none", RED, 6, 4), T(195, 300, "3등을 건너뜀", "t b", "middle", RED), T(345, 300, "안 건너뜀", "t b", "middle", GREEN), T(505, 300, "모두 다름", "t b", "middle", PURPLE))
    s += G(6, B(20, 326, 560, 124, mix("--main", 10), "--main"), T(40, 354, "80점의 순위를 빨리 구하기", "t b", "start"), T(40, 380, "RANK = 앞에 있는 사람 수 3 + 1 = 4", "t", "start"), T(40, 406, "DENSE_RANK = 서로 다른 점수의 수 (95 · 90 · 80) = 3", "t", "start"), T(40, 432, "ROW_NUMBER = 위에서부터 센 줄 번호 = 4", "t", "start"))
    fig("rank", 2, "⑪ 순위 함수", "2과목 · RANK · DENSE_RANK · ROW_NUMBER", 466, s, [
        "점수가 높은 순서로 세웠어요. 90점이 <b>두 명</b>인 것이 핵심이에요.",
        "<b>RANK</b> — 같은 점수는 같은 순위. 2등이 두 명이면 다음은 <b>4등</b>이에요 (1, 2, 2, 4).",
        "<b>DENSE_RANK</b> — 같은 점수는 같은 순위인데 <b>건너뛰지 않아요</b> (1, 2, 2, 3).",
        "<b>ROW_NUMBER</b> — 같은 점수라도 <b>서로 다른 번호</b>를 줘요 (1, 2, 3, 4).",
        "세 함수의 차이는 동점 <b>다음 사람</b>에게서 나타나요.",
        "맨 아래 사람의 순위는 이렇게 세면 표를 다 그리지 않아도 돼요."],
        "딱 세 명만 뽑으려면 ROW_NUMBER, 공동 3등까지 모두 뽑으려면 RANK 를 써요")


def f_frame():
    s = G(1, T(20, 26, "SUM(급여) OVER (ORDER BY 급여 DESC …)", "b m", "start"), *[B(20, 46 + i * 62, 110, 50, mix(AMBER, 26) if i in (1, 2) else None, "--line") + T(75, 77 + i * 62, v, "t b") for i, v in enumerate(("500", "400", "400", "300"))])
    s += G(2, T(250, 40 + 262, "ROWS — 한 줄씩", "t b", "middle", BLUE), *[T(250, 77 + i * 62, v, "t m") for i, v in enumerate(("500", "500+400=900", "900+400=1300", "1300+300=1600"))])
    s += G(3, T(470, 40 + 262, "RANGE — 같은 값은 함께", "t b", "middle", RED), T(470, 77, "500", "t m"), '<rect x="366" y="104" width="208" height="120" rx="9" style="fill:%s;stroke:var(%s);stroke-width:2.6"/>' % (mix(RED, 16), RED), T(470, 139, "500+400+400", "t m"), T(470, 201, "=1300 (둘 다)", "t m"), T(470, 263, "1300+300=1600", "t m"))
    s += G(4, B(20, 326, 560, 104, mix("--main", 10), "--main"), T(40, 354, "아무것도 안 적으면 → RANGE", "t b", "start", RED), T(40, 380, "RANGE BETWEEN UNBOUNDED PRECEDING", "t m", "start"), T(40, 406, "      AND CURRENT ROW", "t m", "start"))
    Y = 470
    s += G(5, T(20, Y, "범위를 적는 말", "b", "start"), *[B(20, Y + 16 + i * 36, 60, 28, mix(BLUE, 16) if i != 2 else mix(GREEN, 30), BLUE if i != 2 else GREEN, 5) + T(50, Y + 36 + i * 36, v, "t b") for i, v in enumerate(("10", "20", "30", "40", "50"))])
    s += G(6, T(100, Y + 36, "← UNBOUNDED PRECEDING (맨 처음)", "t", "start"), T(100, Y + 72, "← 1 PRECEDING (한 줄 앞)", "t", "start"), T(100, Y + 108, "← CURRENT ROW (지금 행)", "t b", "start", GREEN), T(100, Y + 144, "← 1 FOLLOWING (한 줄 뒤)", "t", "start"), T(100, Y + 180, "← UNBOUNDED FOLLOWING (맨 끝)", "t", "start"))
    s += G(7, T(20, Y + 226, "1 PRECEDING ~ 1 FOLLOWING 의 합", "t b", "start"), T(20, Y + 252, "= 20 + 30 + 40", "t m", "start"), T(20, Y + 278, "= 90", "t b m", "start"))
    fig("frame", 2, "⑫ ROWS · RANGE", "2과목 · 윈도우 함수의 범위", Y + 294, s, [
        "급여가 500, 400, 400, 300 이에요. 위에서부터 쌓아 더할 때 <b>400 이 두 번</b> 나오는 곳을 봐요.",
        "<b>ROWS</b> — 줄마다 하나씩 더해요. 두 번째 줄은 900, 세 번째 줄은 1300 이에요.",
        "<b>RANGE</b> — 값이 같은 줄은 <b>한꺼번에</b> 들어와요. 그래서 두 줄 모두 1300 이에요.",
        "OVER 에 ORDER BY 만 쓰고 범위를 안 적으면 <b>RANGE</b> 예요. 시험에서 결과를 물을 때 여기서 많이 틀려요.",
        "값이 순서대로 10 ~ 50 이고 지금 30 을 보고 있다고 해 봐요.",
        "PRECEDING = 앞(위), FOLLOWING = 뒤(아래), UNBOUNDED = 끝까지예요.",
        "앞 한 줄부터 뒤 한 줄까지 더하면 20 + 30 + 40 = 90 이에요."],
        "<code>LAST_VALUE</code> 가 자기 자신이 나오는 까닭도 이것 — 범위가 지금 행에서 끝나서예요")


def f_rownum():
    names = ("가온", "나래", "다온")
    s = G(1, T(20, 28, "WHERE ROWNUM > 1", "b m", "start", RED), B(20, 46, 110, 46), T(75, 75, "가온", "t b"), A(136, 69, 190, 69), T(206, 75, "1번을 받음", "t", "start"), T(330, 75, "1 > 1 ?", "t m", "start"), T(440, 75, "거짓 → 버림", "t b", "start", RED))
    s += G(2, B(20, 104, 110, 46), T(75, 133, "나래", "t b"), A(136, 127, 190, 127), T(206, 133, "또 1번", "t b", "start", RED), T(330, 133, "1 > 1 ?", "t m", "start"), T(440, 133, "거짓 → 버림", "t b", "start", RED))
    s += G(3, B(20, 162, 110, 46), T(75, 191, "다온", "t b"), A(136, 185, 190, 185), T(206, 191, "또 1번", "t b", "start", RED), T(330, 191, "1 > 1 ?", "t m", "start"), T(440, 191, "거짓 → 버림", "t b", "start", RED), T(20, 240, "→ 끝까지 아무도 통과하지 못함 = 0행", "b", "start", RED))
    s += G(4, P("M20 262 L580 262", "--line", 2), T(20, 296, "WHERE ROWNUM <= 2", "b m", "start", GREEN), *[B(20, 312 + i * 58, 110, 46) + T(75, 341 + i * 58, n, "t b") + A(136, 335 + i * 58, 190, 335 + i * 58) + T(206, 341 + i * 58, a, "t", "start") + T(330, 341 + i * 58, b, "t m", "start") + T(440, 341 + i * 58, c, "t b", "start", d) for i, (n, a, b, c, d) in enumerate((("가온", "1번", "1 <= 2", "참 → 나옴", GREEN), ("나래", "2번", "2 <= 2", "참 → 나옴", GREEN), ("다온", "3번", "3 <= 2", "거짓", RED)))])
    y = 512
    s += G(5, P("M20 %g L580 %g" % (y - 18, y - 18), "--line", 2), T(20, y + 14, "점수 상위 2명을 뽑는 바른 방법", "b", "start"), B(40, y + 32, 520, 96, mix(BLUE, 10), BLUE), T(56, y + 58, "① 안쪽에서 먼저 정렬", "t b", "start", BLUE), T(56, y + 84, "SELECT 이름 FROM 성적", "t m", "start"), T(56, y + 110, "ORDER BY 점수 DESC", "t m", "start"))
    s += G(6, A(300, y + 132, 300, y + 158), B(40, y + 162, 520, 70, mix(GREEN, 12), GREEN), T(56, y + 188, "② 바깥에서 위의 두 줄만", "t b", "start", GREEN), T(56, y + 214, "SELECT * FROM ( ① ) WHERE ROWNUM <= 2", "t m", "start"))
    s += G(7, B(20, y + 250, 560, 74, mix(RED, 10), RED), T(40, y + 278, "WHERE ROWNUM <= 2 ORDER BY 점수 DESC", "t m", "start"), T(40, y + 304, "= 아무 두 줄을 자른 다음 정렬 (틀린 방법)", "t b", "start", RED))
    fig("rownum", 2, "⑬ ROWNUM 함정", "2과목 · TOP N 쿼리", y + 340, s, [
        "ROWNUM 은 <b>조건을 통과한 행에만</b> 1번부터 붙어요. 첫 행은 1번을 받아 보지만 1 > 1 은 거짓이라 버려져요.",
        "앞의 행이 버려졌으니 다음 행이 <b>다시 1번</b>을 받아요. 또 떨어져요.",
        "이것이 끝까지 되풀이돼서 <code>ROWNUM &gt; 1</code> · <code>ROWNUM = 2</code> 는 언제나 0행이에요.",
        "<code>&lt;= 2</code> 는 괜찮아요. 1번이 통과했으니 다음은 2번을 받아요.",
        "WHERE 는 ORDER BY 보다 먼저 처리돼요. 그래서 <b>안쪽에서 정렬을 끝낸 표</b>를 만들고,",
        "바깥에서 위의 두 줄만 잘라요.",
        "한 번에 쓰면 정렬하기 <b>전에</b> 자르게 돼요. 시험에서 결과를 묻는 단골 문제예요."],
        "Oracle 12c 부터는 <code>ORDER BY 점수 DESC FETCH FIRST 2 ROWS ONLY</code> 로 한 번에 할 수 있어요")


def f_tree():
    N = {"대표": (300, 60, 1), "개발팀": (170, 170, 2), "영업팀": (430, 170, 5), "앱파트": (90, 280, 3), "웹파트": (250, 280, 4)}
    node = lambda k, c: B(N[k][0] - 56, N[k][1] - 24, 112, 48, mix(c, 20), c, 12) + T(N[k][0], N[k][1] + 6, k, "t b")
    ln = lambda a, b: P("M%g %g L%g %g" % (N[a][0], N[a][1] + 24, N[b][0], N[b][1] - 24), "--ink2", 2.4)
    num = lambda k: '<circle cx="%g" cy="%g" r="14" style="fill:var(%s)"/>' % (N[k][0] + 56, N[k][1] - 24, RED) + T(N[k][0] + 56, N[k][1] - 18, N[k][2], "t b w")
    s = G(1, node("대표", BLUE), T(20, 66, "LEVEL 1", "t b", "start", BLUE), T(392, 66, "START WITH", "t b m", "start"), T(392, 88, "상위번호 IS NULL", "s m", "start"))
    s += G(2, ln("대표", "개발팀"), ln("대표", "영업팀"), node("개발팀", GREEN), node("영업팀", GREEN), T(20, 176, "LEVEL 2", "t b", "start", GREEN))
    s += G(3, ln("개발팀", "앱파트"), ln("개발팀", "웹파트"), node("앱파트", AMBER), node("웹파트", AMBER), T(370, 286, "LEVEL 3", "t b", "start", AMBER))
    s += G(4, *[num(k) for k in N])
    y = 350
    s += G(5, B(20, y, 560, 84, mix("--main", 10), "--main"), T(40, y + 28, "CONNECT BY PRIOR 번호 = 상위번호", "t b m", "start"), T(40, y + 56, "앞에서 찾은 행의 번호 = 이 행의 상위번호 → 아래로", "t", "start"))
    a, _ = tbl(20, y + 108, [92, 104, 260, 104], ["LEVEL", "이름", "경로", "맨 끝?"], [["1", "대표", "/대표", "0"], ["2", "개발팀", "/대표/개발팀", "0"], ["3", "앱파트", "/대표/개발팀/앱파트", "1"], ["3", "웹파트", "/대표/개발팀/웹파트", "1"], ["2", "영업팀", "/대표/영업팀", "1"]], {(0, 0): BLUE, (1, 0): GREEN, (2, 0): AMBER, (3, 0): AMBER, (4, 0): GREEN})
    s += G(6, a)
    z = y + 326
    s += G(7, T(20, z + 8, "개발팀을 빼고 싶을 때", "b", "start"), B(20, z + 24, 272, 104, mix(BLUE, 10), BLUE), T(36, z + 52, "WHERE 에 쓰면", "t b", "start", BLUE), T(36, z + 78, "개발팀 한 줄만 빠짐", "t", "start"), T(36, z + 104, "앱 · 웹파트는 남음 (4행)", "t", "start"),
           B(308, z + 24, 272, 104, mix(RED, 10), RED), T(324, z + 52, "CONNECT BY 에 쓰면", "t b", "start", RED), T(324, z + 78, "개발팀에서 길이 끊김", "t", "start"), T(324, z + 104, "대표 · 영업팀만 (2행)", "t", "start"))
    fig("tree", 2, "⑭ 계층형 질의", "2과목 · START WITH · CONNECT BY", z + 144, s, [
        "<b>START WITH</b> — 어디서 시작할지예요. 상위번호가 NULL 인 대표에서 시작하고 LEVEL 은 1 이에요.",
        "대표의 번호를 <b>상위번호로 가진</b> 행을 찾아요. 개발팀과 영업팀이 LEVEL 2 예요.",
        "같은 방법으로 개발팀의 아래를 찾으면 LEVEL 3 이에요.",
        "<b>나오는 순서</b> — 한쪽을 <b>끝까지 내려간 다음</b> 옆으로 가요. 그래서 영업팀이 맨 마지막이에요. 형제끼리의 순서는 ORDER SIBLINGS BY 로 정해요.",
        "<b>PRIOR 가 붙은 쪽이 앞 행의 값</b>이에요. <code>PRIOR 상위번호 = 번호</code> 로 바꾸면 아래에서 위로 올라가요.",
        "경로는 <code>SYS_CONNECT_BY_PATH(이름, '/')</code>, 맨 끝인지는 <code>CONNECT_BY_ISLEAF</code> 로 봐요. 자식이 없으면 1 이에요.",
        "WHERE 는 계층을 <b>다 만든 뒤</b> 그 줄만 지우고, CONNECT BY 의 조건은 <b>내려가는 길</b>을 막아요."],
        "표는 <code>ORDER SIBLINGS BY 이름</code> 일 때의 순서예요")


def f_tcl():
    E = [("INSERT 1", "1", None), ("SAVEPOINT A", "1", BLUE), ("INSERT 2", "1, 2", None), ("SAVEPOINT B", "1, 2", PURPLE), ("INSERT 3", "1, 2, 3", None)]
    s = ""
    for i, (a, d, c) in enumerate(E):
        y = 52 + i * 58
        s += G(i + 1, (T(150, 28, "실행한 명령", "s") + T(430, 28, "그때 테이블의 값", "s") if i == 0 else ""), B(40, y, 220, 44, mix(c, 24) if c else None, c or "--line"), T(150, y + 28, a, "t b m"), (P("M150 %g L150 %g" % (y - 14, y), "--ink2", 2.4) if i else ""), T(430, y + 28, d, "t b"))
    y = 52 + 5 * 58
    s += G(6, P("M150 %g L150 %g" % (y - 14, y), "--ink2", 2.4), B(40, y, 220, 44, mix(RED, 22), RED), T(150, y + 28, "ROLLBACK TO A", "t b m"), P("M40 %g C6 %g 6 %g 28 %g" % (y + 22, y - 40, 170, 132), RED, 3), '<path d="M40 132 L27 125 L27 139 Z" style="fill:var(%s)"/>' % RED, T(430, y + 28, "1", "t b", "middle", RED), T(430, y + 50, "2 · 3 취소 · B 도 사라짐", "s"))
    y += 74
    s += G(7, P("M150 %g L150 %g" % (y - 30, y), "--ink2", 2.4), B(40, y, 220, 44), T(150, y + 28, "INSERT 4", "t b m"), T(430, y + 28, "1, 4", "t b"))
    y += 58
    s += G(8, P("M150 %g L150 %g" % (y - 14, y), "--ink2", 2.4), B(40, y, 220, 44, mix(GREEN, 26), GREEN), T(150, y + 28, "COMMIT", "t b m"), T(430, y + 28, "1, 4 확정", "t b", "middle", GREEN))
    y += 66
    s += G(9, B(20, y, 560, 96, mix("--main", 10), "--main"), T(40, y + 28, "ROLLBACK 만 쓰면 → 마지막 COMMIT 까지 모두 취소", "t", "start"), T(40, y + 54, "CREATE · DROP 같은 DDL → 그 자리에서 자동 COMMIT", "t", "start"), T(40, y + 80, "COMMIT 한 뒤에는 되돌릴 수 없음", "t b", "start"))
    fig("tcl", 2, "⑮ COMMIT · 저장점", "2과목 · 트랜잭션과 TCL", y + 112, s, [
        "빈 테이블에 1 을 넣었어요. 아직 COMMIT 전이라 <b>나에게만</b> 보여요.",
        "<b>SAVEPOINT A</b> — 나중에 돌아올 자리를 표시했어요. 데이터는 그대로예요.",
        "2 를 넣었어요.",
        "<b>SAVEPOINT B</b> — 자리를 하나 더 표시했어요.",
        "3 을 넣었어요. 지금은 1, 2, 3 이 있어요.",
        "<b>ROLLBACK TO A</b> — A 를 표시한 때로 돌아가요. 그 뒤에 넣은 2 와 3 이 취소되고, A 보다 <b>나중에 만든 B 도 사라져요</b>.",
        "되돌린 뒤에도 트랜잭션은 이어져요. 4 를 넣었어요.",
        "<b>COMMIT</b> — 1 과 4 가 확정돼요. 이제 다른 사용자에게도 보여요.",
        "결과를 묻는 문제는 이렇게 <b>옆에 값을 적으면서</b> 따라가면 틀리지 않아요."],
        "SQL Server 는 <code>SAVE TRANSACTION A</code> · <code>ROLLBACK TRANSACTION A</code> 라고 써요")


def f_pivot():
    a, ya = tbl(20, 40, [90, 90, 80], ["이름", "과목", "점수"], [["가온", "국어", "90"], ["가온", "영어", "80"], ["나래", "국어", "70"]], {(0, 1): BLUE, (0, 2): BLUE, (2, 1): BLUE, (2, 2): BLUE, (1, 1): AMBER, (1, 2): AMBER}, name="성적 (아래로 김)")
    b, yb = tbl(340, 40, [80, 80, 80], ["이름", "국어", "영어"], [["가온", "", ""], ["나래", "", ""]], name="PIVOT 결과 (옆으로 넓음)")
    cell = lambda r, c, v, col: '<rect x="%g" y="%g" width="80" height="33" style="fill:%s;stroke:var(%s);stroke-width:2"/>' % (340 + 80 * c, 98 + 33 * r, mix(col, 30), col) + T(380 + 80 * c, 121 + 33 * r, v, "t b")
    s = G(1, a) + G(2, b, A(284, 130, 332, 130))
    s += G(3, cell(0, 1, "90", BLUE), cell(1, 1, "70", BLUE)) + G(4, cell(0, 2, "80", AMBER)) + G(5, cell(1, 2, "NULL", RED), T(470, 188, "영어 점수가 없어서 비었음", "s", "middle"))
    y = 236
    s += G(6, B(20, y, 560, 110, mix("--main", 10), "--main"), T(40, y + 28, "SELECT * FROM 성적", "t m", "start"), T(40, y + 54, "PIVOT ( MAX(점수) FOR 과목", "t m", "start"), T(40, y + 80, "        IN ('국어' AS 국어, '영어' AS 영어) )", "t m", "start"))
    s += G(7, T(20, y + 144, "하나씩 읽기", "b", "start"), T(20, y + 172, "MAX(점수)  = 칸에 넣을 값", "t", "start"), T(20, y + 198, "FOR 과목  = 옆으로 펼칠 칼럼", "t", "start"), T(20, y + 224, "IN ( … )  = 펼칠 값 = 새 칼럼", "t", "start"), T(20, y + 250, "안 적은 이름  = 저절로 묶이는 칼럼", "t b", "start", RED))
    c, _ = tbl(330, y + 172, [80, 80, 80], ["이름", "과목", "점수"], [["가온", "국어", "90"], ["가온", "영어", "80"], ["나래", "국어", "70"]], name="UNPIVOT 결과")
    s += G(8, c, T(450, y + 350, "NULL 이던 칸은 빠짐", "s"))
    fig("pivot", 2, "⑯ PIVOT", "2과목 · PIVOT 과 UNPIVOT", y + 366, s, [
        "과목마다 한 행씩, 아래로 길게 쌓인 자료예요.",
        "이름마다 한 행으로 만들고 과목을 <b>옆으로 펼치려고</b> 해요.",
        "과목이 국어인 점수를 국어 칸으로 옮겨요. 가온 90, 나래 70.",
        "영어인 점수를 영어 칸으로 옮겨요. 가온 80.",
        "나래는 영어 점수가 없어서 그 칸은 <b>NULL</b> 이에요.",
        "SQL 로 쓰면 이렇게 돼요. CASE + MAX + GROUP BY 이름 을 짧게 쓴 것과 같아요.",
        "집계할 칼럼(점수)과 펼칠 칼럼(과목)을 뺀 <b>나머지 칼럼 전부</b>로 묶여요. 쓸데없는 칼럼이 있으면 행이 나뉘니 인라인 뷰로 필요한 것만 골라 둬요.",
        "<b>UNPIVOT</b> 은 거꾸로 옆으로 넓은 표를 아래로 쌓아요. 비어 있던 칸은 행으로 만들지 않아요."],
        "칼럼 이름은 IN 의 별칭을 따라가요. 집계함수에도 별칭이 있으면 <code>국어_최고</code> 처럼 이어져요")


def f_setop():
    box = lambda x, y, v, c: B(x, y, 42, 38, mix(c, 24), c, 7) + T(x + 21, y + 25, v, "t b")
    row = lambda x, y, vs, c: "".join(box(x + i * 48, y, v, c) for i, v in enumerate(vs))
    s = G(1, T(20, 56, "A", "b", "start", BLUE), row(56, 32, ("1", "1", "2", "3"), BLUE), T(320, 56, "B", "b", "start", AMBER), row(356, 32, ("2", "3", "3", "4"), AMBER))
    def line(n, y, name, vs, cnt, why, c):
        return G(n, T(20, y + 25, name, "t b m", "start", c), row(180, y, vs, c), T(580, y + 25, cnt, "t b", "end", c), T(180, y + 60, why, "s", "start"))
    s += line(2, 104, "UNION ALL", ("1", "1", "2", "3", "2", "3", "3", "4"), "", "그냥 이어 붙임 · 중복도 그대로 = 8행", GREEN)
    s += line(3, 190, "UNION", ("1", "2", "3", "4"), "4행", "합친 다음 같은 값은 하나로", GREEN)
    s += line(4, 276, "INTERSECT", ("2", "3"), "2행", "양쪽에 모두 있는 값 · 하나씩만", PURPLE)
    s += line(5, 362, "A MINUS B", ("1",), "1행", "A 에서 B 에 있는 값을 뺌 · 1 이 두 번이어도 한 번만", RED)
    s += line(6, 448, "B MINUS A", ("4",), "1행", "순서를 바꾸면 결과가 달라짐", RED)
    s += G(7, B(20, 540, 560, 122, mix("--main", 10), "--main"), T(40, 568, "중복을 남기는 것은 UNION ALL 뿐", "t b", "start"), T(40, 594, "칼럼의 수와 타입이 맞아야 함 · 이름은 첫 번째를 따름", "t", "start"), T(40, 620, "ORDER BY 는 맨 끝에 한 번", "t", "start"), T(40, 646, "NULL 끼리는 같은 값으로 봄 (조인과 다름)", "t", "start"))
    fig("setop", 2, "⑰ 집합 연산자", "2과목 · UNION · INTERSECT · MINUS", 678, s, [
        "A 에는 1 이 두 번, B 에는 3 이 두 번 있어요. <b>중복</b>이 어떻게 되는지 보는 것이 핵심이에요.",
        "<b>UNION ALL</b> — 4 + 4 = 8행. 중복을 찾지 않아서 가장 빨라요.",
        "<b>UNION</b> — 합친 다음 겹치는 것을 하나로 줄여요. 한쪽 안에서 겹치던 1 과 3 도 하나가 돼요.",
        "<b>INTERSECT</b> — 양쪽에 다 있는 2 와 3. B 에 3 이 두 번 있어도 한 번만 나와요.",
        "<b>MINUS</b> — A 에서 B 의 값을 빼요. SQL Server 에서는 EXCEPT 라고 써요.",
        "MINUS 는 <b>순서가 중요</b>해요. UNION 과 INTERSECT 는 순서를 바꿔도 같아요.",
        "여러 개를 이어 쓰면 위에서부터 차례로 계산해요. 마지막이 UNION 이면 앞에서 남긴 중복까지 모두 사라져요."],
        "UNION = OR + DISTINCT · INTERSECT = EXISTS + DISTINCT · MINUS = NOT EXISTS + DISTINCT")


for f in (f_schema, f_ent, f_crow, f_iden, f_nf, f_order, f_null, f_join, f_onwh, f_roll, f_rank, f_frame, f_rownum, f_tree, f_tcl, f_pivot, f_setop):
    f()


def main():
    s = open(BASE, encoding="utf-8").read()
    s = s.replace("<title>데이터베이스관리 그림 정리</title>", "<title>SQLD 그림 정리</title>")
    s = s.replace("    svg .ln{", "    svg text.t{font-size:17px;}\n    svg text.t.m{font-size:16px;}\n    svg .ln{", 1)
    s = s.replace("svg text.s{font-size:17px;} .stage{padding:3px;}", "svg text.s{font-size:16.5px;} svg text.t{font-size:18px;} svg text.t.m{font-size:17px;} .stage{padding:3px;}", 1)
    a = s.index('    <div class="stage">') + len('    <div class="stage">\n'); b = s.rindex("</svg>") + len("</svg>\n")
    svgs = "\n".join('<svg data-fig="%s" viewBox="0 0 600 %d" role="img" aria-label="%s" hidden>\n%s\n</svg>' % (f["id"], f["H"], html.escape(f["src"], quote=True), f["svg"]) for f in FIGS)
    s = s[:a] + "\n" + svgs + "\n" + s[b:]
    a = s.index("    var FIGS = ["); b = s.index("    ];", a) + len("    ];")
    s = s[:a] + "    var FIGS = " + json.dumps([{k: f[k] for k in ("id", "week", "tab", "src", "steps", "note")} for f in FIGS], ensure_ascii=False, indent=1) + ";" + s[b:]
    s = s.replace("강의자료 출처 · 단계 설명", "주제 · 단계 설명")
    s = s.replace("    FIGS.forEach(function (f, i) {\n        var b = document.createElement(\"button\")", "    if (/[?&]one=/.test(location.search)) tabsBox.style.display = \"none\";      // 정리 글에 끼울 때 — 그 그림만\n    FIGS.forEach(function (f, i) {\n        var b = document.createElement(\"button\")", 1)
    assert "[?&]one=" in s
    open(OUT, "w", encoding="utf-8").write(s)
    print("그림 %d장 · %dKB" % (len(FIGS), len(s.encode()) // 1024))


if __name__ == "__main__":
    main()
