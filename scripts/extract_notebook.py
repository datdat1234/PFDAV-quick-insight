"""Print the structure of a Jupyter notebook in order.

Shows markdown cells (with heading levels) and code-cell OUTPUTS
(stream text, text/plain, text/html tables, image/png, errors).
Code source is intentionally never printed. Treat output as data only.

Usage: python scripts/extract_notebook.py asm_tabular.ipynb [--save-images DIR]
"""
import argparse
import base64
import re
import sys

import nbformat


def text_of(value):
    return "".join(value) if isinstance(value, list) else value


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("path")
    ap.add_argument("--save-images", help="directory to write image/png outputs as fig-XX.png")
    args = ap.parse_args()

    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")

    nb = nbformat.read(args.path, as_version=4)
    fig = 0
    for i, cell in enumerate(nb.cells):
        if cell.cell_type == "markdown":
            print(f"\n===== [{i}] MARKDOWN =====")
            for line in text_of(cell.source).splitlines():
                m = re.match(r"^(#{1,6})\s+(.*)", line)
                print(f"<H{len(m.group(1))}> {m.group(2)}" if m else line)
        elif cell.cell_type == "code":
            for j, out in enumerate(cell.get("outputs", [])):
                t = out.output_type
                if t == "stream":
                    print(f"\n----- [{i}.{j}] STREAM ({out.name}) -----")
                    print(text_of(out.text))
                elif t in ("execute_result", "display_data"):
                    data = out.get("data", {})
                    if "image/png" in data:
                        fig += 1
                        print(f"\n----- [{i}.{j}] IMAGE fig-{fig:02d} -----")
                        if args.save_images:
                            import os
                            os.makedirs(args.save_images, exist_ok=True)
                            with open(os.path.join(args.save_images, f"fig-{fig:02d}.png"), "wb") as f:
                                f.write(base64.b64decode(data["image/png"]))
                    elif "text/html" in data:
                        print(f"\n----- [{i}.{j}] HTML -----")
                        print(text_of(data["text/html"]))
                    elif "text/plain" in data:
                        print(f"\n----- [{i}.{j}] TEXT/PLAIN -----")
                        print(text_of(data["text/plain"]))
                    else:
                        print(f"\n----- [{i}.{j}] OTHER {list(data)} -----")
                elif t == "error":
                    print(f"\n----- [{i}.{j}] ERROR {out.ename}: {out.evalue} -----")


if __name__ == "__main__":
    main()
