import json, re, sys, glob
WRITE = "--write" in sys.argv
PAT = re.compile(
    r"meghan|root cause|bacterial imbalance|lean[- ]bacteria|obesogenic|dysbiosis|"
    r"clinical studies|talk shows|\bprove[sn]?\b|definitive key|absolute key|"
    r"out-calculate|biological bottleneck", re.I)
RISK = re.compile(r"diabet|insulin resistance|\bcure|\breverse|detox|\btreat|thyroid|inflammation", re.I)
is_head = lambda p: p.lstrip().startswith("#") and "\n" not in p.strip()

def clean(md):
    paras = md.split("\n\n")
    drop = set()
    for i, p in enumerate(paras):
        if PAT.search(p) and not is_head(p):
            drop.add(i)
    for i, p in enumerate(paras):
        if is_head(p) and not PAT.search(p):
            j = i + 1; grp = []
            while j < len(paras) and not is_head(paras[j]) and paras[j].strip() != "---":
                grp.append(j); j += 1
            if grp and all(g in drop for g in grp):
                drop.add(i)
    keep = [p for i, p in enumerate(paras) if i not in drop]
    n = 0
    def renum(m):
        nonlocal n; n += 1; return f"**Phase {n}"
    keep = [re.sub(r"^\*\*Phase \d+", renum, p) if p.lstrip().startswith("**Phase") else p for p in keep]
    out = "\n\n".join(keep).replace("Targeted Monetization Framework", "Implementation Plan")
    if n:
        out = re.sub(r"\b(?:4|four)-phase\b", f"{n}-phase", out, flags=re.I)
    return out

files = sorted(glob.glob("content/niches/*.json"))
short = risky = desc_fixed = 0; wc = []; shown = 0
for f in files:
    d = json.load(open(f, encoding="utf-8"))
    new = clean(d["markdownBody"])
    w = len(new.split()); wc.append(w); short += w < 500; risky += bool(RISK.search(new))
    if PAT.search(d.get("description", "")) or PAT.search(d.get("title", "")):
        topic = d["title"].split(" | ")[0].strip()
        d["description"] = f"Educational overview of {topic.lower()} and how it relates to calorie, macro and metabolic-rate estimates. General information, not medical advice."
        desc_fixed += 1; d["noindex"] = True
        print("TITLE REVIEW:", d["title"].split(" | ")[0])
    if shown < 2:
        shown += 1
        print("\n=== HEADINGS AFTER CLEAN:", f, w, "words")
        for line in new.splitlines():
            if line.startswith("#"): print("  ", line[:80])
    d["markdownBody"] = new
    if WRITE: json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=2)
print(f"\n{len(files)} files | min {min(wc)} / median {sorted(wc)[len(wc)//2]} words | {short} under 500 | {risky} still contain risk terms | {desc_fixed} descriptions rewritten")
print("WROTE CHANGES" if WRITE else "DRY RUN: nothing written")
