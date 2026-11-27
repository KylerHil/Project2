# /// script
# requires-python = ">=3.11"
# dependencies = ["transformers==4.57.1", "jinja2"]
# ///
"""Token counts and key-requirement token offsets for results/<stage>/prompts.jsonl.

Applies the model's own chat template (single user turn + generation prompt), the same way the
server will see the prompt. Writes results/<stage>/token-counts.jsonl.
Usage: uv run scripts/count_tokens.py [stage]            (results/<stage>/prompts.jsonl -> token-counts.jsonl)
       uv run scripts/count_tokens.py --prompts <file>   (print only; used while writing tasks)
"""
import json, os, sys
os.environ.setdefault("TRANSFORMERS_VERBOSITY", "error")
from pathlib import Path
from transformers import AutoTokenizer

root = Path(__file__).resolve().parent.parent
args = sys.argv[1:]
prompts_file = Path(args[1]) if args[:1] == ["--prompts"] else None
stage = None if prompts_file else (args[0] if args else "pilot")
prompts_file = prompts_file or root / "results" / stage / "prompts.jsonl"
model_id = json.loads((root / "config/study.json").read_text())["model"]["id"]
tok = AutoTokenizer.from_pretrained(model_id)

rows = [json.loads(l) for l in prompts_file.read_text().splitlines() if l]
out = []
for r in rows:
    rendered = tok.apply_chat_template([{"role": "user", "content": r["text"]}], tokenize=False, add_generation_prompt=True)
    shift = rendered.index(r["text"])
    enc = tok(rendered, add_special_tokens=False, return_offsets_mapping=True)
    offsets = enc["offset_mapping"]
    ks, ke = r["keyCharStart"] + shift, r["keyCharEnd"] + shift
    key_tokens = [i for i, (a, b) in enumerate(offsets) if b > ks and a < ke]
    out.append({
        "promptId": r["promptId"], "taskId": r["taskId"], "position": r["position"], "condition": r["condition"],
        "inputTokens": len(enc["input_ids"]), "keyTokenStart": key_tokens[0], "keyTokenEnd": key_tokens[-1] + 1,
    })
    print(f'{r["promptId"]:40s} tokens={len(enc["input_ids"]):6d} key@{key_tokens[0]}')
if stage:
    (root / "results" / stage / "token-counts.jsonl").write_text("".join(json.dumps(o) + "\n" for o in out))
