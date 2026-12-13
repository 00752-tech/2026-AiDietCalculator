import json, re, sys, glob

WRITE = "--write" in sys.argv
PAT = re.compile(
    r"meghan|root cause|bacterial imbalance|lean[- ]bacteria|obesogenic|dysbiosis|"
    r"clinical studies|talk shows|\bprove[sn]?\b|definitive key|absolute key|"
    r"out-calculate|biological bottleneck",
    re.I,
)

files = sorted(glob.glob("content/niches/*.json"))
hit_files = total_removed = desc_hits = 0
samples = 0

for f in files:
    d = json.load(open(f, encoding="utf-8"))
    paras = d["markdownBody"].split("\n\n")
    flagged = [p for p in paras if PAT.search(p)]
    if PAT.search(d.get("description", "")) or PAT.search(d.get("title", "")):
        desc_hits += 1
    if not flagged:
        continue
    hit_files += 1
    total_removed += len(flagged)
    if samples < 4:
        samples += 1
        print("\n---", f, f"({len(flagged)} of {len(paras)} paragraphs flagged)")
        for p in flagged:
            print("   x", p[:110].replace("\n", " "))
    if WRITE:
        d["markdownBody"] = "\n\n".join(p for p in paras if not PAT.search(p))
        json.dump(d, open(f, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

print(f"\n{len(files)} files | {hit_files} with flagged paragraphs | {total_removed} paragraphs | {desc_hits} titles/descriptions also match")
print("WROTE CHANGES" if WRITE else "DRY RUN: nothing written")
