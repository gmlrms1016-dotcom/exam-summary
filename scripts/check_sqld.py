# -*- coding: utf-8 -*-
"""SQLD 문제 정답 확인 — sqld/src/<회차>.md 의 :::check 블록을 SQLite 로 실제 실행 (Oracle 함수는 아래에서 흉내)

사용: python3 scripts/check_sqld.py [회차 …]
- 준비 SQL 에서 `TRY 문장;` = 실패해도 계속 · 성공한 개수가 _ok(n) 표에 쌓임 (제약조건 문제)
- ROLLUP · PIVOT · CONNECT BY · FULL JOIN 처럼 SQLite 에 없는 것은 같은 결과가 나오는 SQL(UNION ALL · CASE · WITH RECURSIVE)로 적기
- 날짜는 '2026-01-31' 글자로: ADD_MONTHS · LAST_DAY · MONTHS_BETWEEN · TO_DCHAR(날짜, 형식) (= Oracle TO_CHAR)
- Oracle 과 다른 점: 'a' || NULL → NVL 로 감싸기 · NULL 정렬 → NULLS LAST/FIRST 를 직접 · 나눗셈 → 5.0/2 · '' = NULL → NULL 로 적기
"""
import datetime
import math
import os
import re
import sqlite3
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_sqld as B


def rx(p):
    for k, v in (("[:digit:]", "0-9"), ("[:alpha:]", "A-Za-z가-힣"), ("[:alnum:]", "A-Za-z0-9가-힣"), ("[:space:]", r"\s"), ("[:upper:]", "A-Z"), ("[:lower:]", "a-z"), ("[:punct:]", r"!-/:-@\[-`{-~")):
        p = p.replace(k, v)
    return p


def fl(x):
    return re.IGNORECASE if x and "i" in x else 0


def decode(*a):
    e, r = a[0], a[1:]
    for i in range(0, len(r) - 1, 2):
        if r[i] == e or (r[i] is None and e is None):
            return r[i + 1]
    return r[-1] if len(r) % 2 else None


def instr(s, t, p=1, n=1):
    if s is None or t is None:
        return None
    L = [i + 1 for i in range(len(s)) if s.startswith(t, i)]
    L = [i for i in L if i >= p] if p > 0 else [i for i in reversed(L) if i <= len(s) + p + 1]
    return L[n - 1] if len(L) >= n else 0


def substr(s, p, n=None):
    if s is None:
        return None
    s, p = str(s), int(p)
    i = 0 if p == 0 else p - 1 if p > 0 else len(s) + p
    if i < 0:
        return None
    r = s[i:] if n is None else s[i:i + max(0, int(n))]
    return r or None


def pad(s, n, c=" ", left=True):
    if s is None:
        return None
    s = str(s); k = int(n) - len(s)
    if k <= 0:
        return s[:int(n)]
    f = (c * (k // len(c) + 1))[:k]
    return f + s if left else s + f


def rnd(x, d=0):
    if x is None:
        return None
    m = 10 ** int(d); v = math.floor(abs(x) * m + .5 + 1e-9) / m
    v = v if x >= 0 else -v
    return int(v) if v == int(v) else v


def trunc(x, d=0):
    if x is None:
        return None
    m = 10 ** int(d); v = math.trunc(x * m + (1e-9 if x > 0 else -1e-9)) / m
    return int(v) if v == int(v) else v


def rsub(s, p, st=1, n=1, f=""):
    if s is None:
        return None
    M = [m.group(0) for m in re.finditer(rx(p), s[int(st) - 1:], fl(f))]
    return M[int(n) - 1] if len(M) >= int(n) else None


def rins(s, p, st=1, n=1):
    M = [m.start() + int(st) for m in re.finditer(rx(p), s[int(st) - 1:])]
    return M[int(n) - 1] if len(M) >= int(n) else 0


def day(x):
    return datetime.date(*map(int, str(x)[:10].split("-")))


def last(d):
    return (d.replace(day=28) + datetime.timedelta(4)).replace(day=1) - datetime.timedelta(1)


def add_months(x, n):
    """Oracle 규칙: 그 달의 마지막 날이거나 결과 달에 그 날이 없으면 → 결과 달의 마지막 날"""
    if x is None or n is None:
        return None
    d = day(x); m = d.year * 12 + d.month - 1 + int(n); e = last(datetime.date(m // 12, m % 12 + 1, 1))
    return str(e if d == last(d) or d.day > e.day else e.replace(day=d.day))


def months_between(a, b):
    if a is None or b is None:
        return None
    a, b = day(a), day(b); m = (a.year - b.year) * 12 + a.month - b.month
    return m if a.day == b.day or (a == last(a) and b == last(b)) else m + (a.day - b.day) / 31


def to_char(x, f):
    """날짜('YYYY-MM-DD[ HH:MM:SS]') → 글자 (YYYY · YY · MM · DD · HH24 · MI · SS · Q · D · DY · DAY)"""
    if x is None:
        return None
    d = day(x); t = (str(x)[11:] or "00:00:00").split(":") + ["00"] * 2; w = "월화수목금토일"[d.weekday()]
    V = [("YYYY", "%04d" % d.year), ("YY", "%02d" % (d.year % 100)), ("HH24", t[0]), ("MM", "%02d" % d.month), ("MI", t[1]), ("SS", t[2]), ("DAY", w + "요일"), ("DY", w), ("DD", "%02d" % d.day), ("Q", str((d.month + 2) // 3)), ("D", str(d.isoweekday() % 7 + 1))]
    return re.sub("|".join(k for k, _ in V), lambda m: dict(V)[m.group(0)], f)


def connect():
    c = sqlite3.connect(":memory:", isolation_level=None)
    f = c.create_function
    f("NVL", 2, lambda a, b: b if a is None else a); f("NVL2", 3, lambda a, b, d: d if a is None else b); f("DECODE", -1, decode)
    f("INSTR", 2, instr); f("INSTR", 3, instr); f("INSTR", 4, instr); f("SUBSTR", 2, substr); f("SUBSTR", 3, substr)
    f("LPAD", 2, lambda s, n: pad(s, n)); f("LPAD", 3, lambda s, n, c: pad(s, n, c)); f("RPAD", 2, lambda s, n: pad(s, n, " ", False)); f("RPAD", 3, lambda s, n, c: pad(s, n, c, False))
    f("INITCAP", 1, lambda s: None if s is None else re.sub(r"[A-Za-z0-9가-힣]+", lambda m: m.group(0)[0].upper() + m.group(0)[1:].lower(), s))
    f("ROUND", 1, rnd); f("ROUND", 2, rnd); f("TRUNC", 1, trunc); f("TRUNC", 2, trunc); f("CEIL", 1, lambda x: None if x is None else math.ceil(x)); f("FLOOR", 1, lambda x: None if x is None else math.floor(x))
    f("MOD", 2, lambda a, b: None if a is None or b is None else a if b == 0 else math.fmod(a, b) if isinstance(a, float) or isinstance(b, float) else int(math.fmod(a, b))); f("SIGN", 1, lambda x: None if x is None else (x > 0) - (x < 0)); f("POWER", 2, lambda a, b: a ** b)
    f("REGEXP_LIKE", 2, lambda s, p: None if s is None else int(bool(re.search(rx(p), s)))); f("REGEXP_LIKE", 3, lambda s, p, o: None if s is None else int(bool(re.search(rx(p), s, fl(o)))))
    for n in (2, 3, 4, 5):
        f("REGEXP_SUBSTR", n, rsub)
    f("REGEXP_REPLACE", 2, lambda s, p: re.sub(rx(p), "", s)); f("REGEXP_REPLACE", 3, lambda s, p, r: re.sub(rx(p), r, s)); f("REGEXP_COUNT", 2, lambda s, p: len(re.findall(rx(p), s)))
    for n in (2, 3, 4):
        f("REGEXP_INSTR", n, rins)
    f("REPLACE", 2, lambda s, a: None if s is None else s.replace(a, "")); f("CONCAT", 2, lambda a, b: (str(a) if a is not None else "") + (str(b) if b is not None else ""))
    f("ADD_MONTHS", 2, add_months); f("LAST_DAY", 1, lambda x: None if x is None else str(last(day(x)))); f("MONTHS_BETWEEN", 2, months_between); f("TO_DCHAR", 2, to_char)
    return c


def show(v):
    if v is None:
        return "NULL"
    if isinstance(v, float):
        v = round(v, 6)
        return str(int(v)) if v == int(v) else ("%s" % v)
    return str(v)


def split_sql(s):
    """세미콜론으로 문장 나누기 (따옴표 안의 ; 와 -- 주석은 무시)"""
    out, cur, q = [], "", False
    for ln in s.split("\n"):
        for k, ch in enumerate(ln):
            if ch == "'":
                q = not q
            if not q and ln[k:k + 2] == "--":
                break
            if ch == ";" and not q:
                out.append(cur.strip()); cur = ""
            else:
                cur += ch
        cur += "\n"
    return [x for x in out + [cur.strip()] if x]


def run(lines):
    part = "\n".join(lines).split("\n---\n")
    setup, query, want = part if len(part) == 3 else ("", *part)
    c = connect(); c.execute("CREATE TABLE _ok(n)"); c.execute("INSERT INTO _ok VALUES(0)")
    for st in split_sql(setup):
        if st.upper().startswith("TRY "):
            try:
                c.execute(st[4:]); c.execute("UPDATE _ok SET n = n + 1")
            except sqlite3.Error:
                pass
        else:
            c.execute(st)
    rows = []
    for st in split_sql(query):
        r = c.execute(st).fetchall()
        rows = r if r or re.match(r"(?i)\s*(select|with)", st) else rows
    got = ["|".join(show(v) for v in r) for r in rows]
    return got, [w.strip() for w in want.strip().split("\n") if w.strip()]


def main():
    rs = [int(x) for x in sys.argv[1:]] or [r for r, _ in B.ROUNDS if os.path.exists(os.path.join(B.SRC, "%d.md" % r))]
    bad = 0
    for r in rs:
        qs = B.parse(os.path.join(B.SRC, "%d.md" % r)); ck = no = 0; pos = {}
        for n, q in enumerate(qs, 1):
            if len({o["t"] for o in q["opts"]}) < 4:
                bad += 1; print("❌ %d회 %d번 — 같은 보기가 있음" % (r, n))
            for b in q["check"]:
                ck += 1
                try:
                    got, want = run(b)
                except Exception as e:
                    got, want = ["오류: %s" % e], ["(실행)"]
                if got != want:
                    bad += 1; print("❌ %d회 %d번(%s)\n   실제 %s\n   기대 %s" % (r, n, q["topic"], got, want))
            no += not q["check"]
        print("%d회 — %d문제 · 실행 확인 %d개 · 개념 문제(실행 X) %d개" % (r, len(qs), ck, no))
    for x in B.NOTES if not sys.argv[1:] else []:                       # 핵심 정리의 예제 결과
        f = os.path.join(B.SRC, x + ".md")
        if os.path.exists(f):
            bl = re.findall(r"^:::check\n(.*?)^:::$", open(f, encoding="utf-8").read(), flags=re.M | re.S)
            for k, b in enumerate(bl, 1):
                try:
                    got, want = run(b.rstrip("\n").split("\n"))
                except Exception as e:
                    got, want = ["오류: %s" % e], ["(실행)"]
                if got != want:
                    bad += 1; print("❌ %s 정리 %d번째 확인\n   실제 %s\n   기대 %s" % (x, k, got, want))
            print("%s 정리 — 예제 확인 %d개" % (x, len(bl)))
    print("모두 맞음 ✅" if not bad else "틀린 것 %d개" % bad)


if __name__ == "__main__":
    main()
