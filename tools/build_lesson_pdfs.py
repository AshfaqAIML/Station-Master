#!/usr/bin/env python3
"""Build illustrated PDFs beside full lesson Markdown files.

A Markdown page qualifies as a full chapter when it contains substantial
teaching content and a chapter-end test. Planned placeholder pages are skipped.
When every lesson in a subject qualifies, its PDFs are merged into one reader.
"""
from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import unquote
from shutil import which

from pypdf import PdfReader, PdfWriter
from weasyprint import HTML

ROOT = Path(__file__).resolve().parents[1]
SUBJECTS = ROOT / "course" / "subjects"
REPO_URL = "https://github.com/AshfaqAIML/Station-Master/blob/main/"

CSS = r"""
@page {
  size: A4;
  margin: 21mm 18mm 20mm;
  @top-left {
    content: "RRB STATION MASTER  |  COMPLETE STUDY COURSE";
    font-family: "DejaVu Sans", sans-serif;
    font-size: 8pt;
    color: #526579;
    border-bottom: 0.5pt solid #cbd5e1;
    padding-bottom: 4mm;
  }
  @bottom-left {
    content: "Beginner-to-Exam-Ready Course";
    font-family: "DejaVu Sans", sans-serif;
    font-size: 8pt;
    color: #64748b;
    border-top: 0.5pt solid #cbd5e1;
    padding-top: 3mm;
  }
  @bottom-right {
    content: "Page " counter(page) " of " counter(pages);
    font-family: "DejaVu Sans", sans-serif;
    font-size: 8pt;
    color: #64748b;
    border-top: 0.5pt solid #cbd5e1;
    padding-top: 3mm;
  }
}
html { font-family: "DejaVu Sans", sans-serif; font-size: 9.5pt; line-height: 1.48; color: #182b3a; }
body { margin: 0; }
h1 { color: #123653; font-size: 24pt; line-height: 1.16; margin: 0 0 13pt; padding-bottom: 8pt; border-bottom: 2pt solid #1d7590; }
h2 { color: #174e6b; font-size: 16pt; margin: 22pt 0 8pt; padding-bottom: 4pt; border-bottom: 0.7pt solid #d7e1e8; break-after: avoid; }
h3 { color: #245b70; font-size: 12pt; margin: 15pt 0 6pt; break-after: avoid; }
h4 { color: #245b70; font-size: 10.5pt; break-after: avoid; }
p { margin: 5pt 0 8pt; orphans: 3; widows: 3; }
ul, ol { margin: 5pt 0 9pt; padding-left: 20pt; }
li { margin: 2.5pt 0; }
strong { color: #173c53; }
a { color: #14627e; text-decoration: none; }
table { border-collapse: collapse; width: 100%; margin: 9pt 0 13pt; font-size: 8.5pt; }
thead { display: table-header-group; }
th { background: #e8f0f5; color: #173c53; font-weight: bold; }
th, td { border: 0.6pt solid #c7d3dc; padding: 5pt 6pt; text-align: left; vertical-align: top; }
tr { break-inside: avoid; }
blockquote { margin: 9pt 0; padding: 5pt 11pt; border-left: 3pt solid #2c8295; background: #f3f7fa; }
code { font-family: "DejaVu Sans Mono", monospace; font-size: 8.5pt; background: #f0f3f6; padding: 1pt 2pt; }
pre { font-family: "DejaVu Sans Mono", monospace; font-size: 8.5pt; line-height: 1.35; padding: 8pt 10pt; background: #f3f6f8; border: 0.6pt solid #d8e1e7; border-radius: 4pt; white-space: pre-wrap; break-inside: avoid; }
hr { border: 0; border-top: 0.8pt solid #cbd5e1; margin: 15pt 0; }
img { display: block; max-width: 100%; max-height: 6.1in; height: auto; width: auto; object-fit: contain; margin: 10pt auto; }
h1, h2, h3 { page-break-after: avoid; }
"""

def title_of(md: Path) -> str:
    for line in md.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return md.stem.replace("-", " ").title()

def is_full_lesson(md: Path) -> bool:
    content = md.read_text(encoding="utf-8")
    has_test = re.search(r"^##\s+Chapter-end test\b", content, flags=re.MULTILINE | re.IGNORECASE)
    return len(content) >= 3000 and bool(has_test)

def rewrite_markdown_links(html: str, md: Path) -> str:
    pattern = re.compile(r'href="([^"]+\.md(?:#[^"]*)?)"')
    def convert(match: re.Match[str]) -> str:
        raw = match.group(1)
        if raw.startswith(("http://", "https://", "mailto:", "#")):
            return match.group(0)
        path_part, sep, fragment = raw.partition("#")
        local_path = (md.parent / unquote(path_part)).resolve()
        try:
            relative = local_path.relative_to(ROOT).as_posix()
        except ValueError:
            return match.group(0)
        if not local_path.exists():
            return match.group(0)
        url = REPO_URL + relative
        if sep:
            url += "#" + fragment
        return f'href="{url}"'
    return pattern.sub(convert, html)

def build_one(md: Path) -> Path:
    output = md.with_suffix(".pdf")
    command = [
        "pandoc", "--from=gfm", "--to=html5", "--standalone",
        "--metadata", f"title={title_of(md)}", str(md)
    ]
    result = subprocess.run(command, cwd=ROOT, check=True, capture_output=True, text=True)
    html = result.stdout.replace("</head>", f"<style>{CSS}</style></head>", 1)
    html = rewrite_markdown_links(html, md)
    HTML(string=html, base_url=str(md.parent.resolve())).write_pdf(str(output))
    reader = PdfReader(str(output))
    if not reader.pages or output.stat().st_size < 5000:
        raise RuntimeError(f"PDF output is empty or invalid: {output}")
    print(f"Built {output.relative_to(ROOT)} ({len(reader.pages)} pages)")
    return output

def build_subject_edition(subject_dir: Path, lesson_pdfs: list[Path]) -> None:
    lesson_md = sorted((subject_dir / "lessons").glob("*.md"))
    if not lesson_md or len(lesson_md) != len(lesson_pdfs):
        print(f"Subject edition not ready: {subject_dir.name} ({len(lesson_pdfs)}/{len(lesson_md)} full lessons)")
        return
    writer = PdfWriter()
    for pdf in sorted(lesson_pdfs):
        writer.append(str(pdf))
    editions = subject_dir / "editions"
    editions.mkdir(parents=True, exist_ok=True)
    output = editions / f"{subject_dir.name}-COMPLETE-READER.pdf"
    with output.open("wb") as handle:
        writer.write(handle)
    check = PdfReader(str(output))
    if not check.pages:
        raise RuntimeError(f"Combined subject PDF is empty: {output}")
    print(f"Built combined subject reader: {output.relative_to(ROOT)} ({len(check.pages)} pages)")

def main() -> int:
    if not which("pandoc"):
        print("pandoc is required to build chapter PDFs.", file=sys.stderr)
        return 2
    total = 0
    for subject in sorted(p for p in SUBJECTS.iterdir() if p.is_dir()):
        lesson_dir = subject / "lessons"
        if not lesson_dir.exists():
            continue
        full_lessons = [p for p in sorted(lesson_dir.glob("*.md")) if is_full_lesson(p)]
        built = [build_one(md) for md in full_lessons]
        total += len(built)
        if built:
            build_subject_edition(subject, built)
    print(f"Completed PDF build. Full chapter PDFs created or refreshed: {total}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
