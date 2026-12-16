# Illustrated Lesson Publishing Standard

This document explains how each chat-taught chapter becomes a complete, friendly reading page in the Station Master course repository.

## The chapter page

The Markdown file inside a subject's `lessons/` folder is the canonical reading version. It should contain the full lesson that was taught, including simple explanations, definitions, solved examples, exercises, summary, test and navigation. A learner should not need to return to the chat to find missing chapter content.

When viewed on GitHub, standard Markdown formatting displays headings, emphasis, tables, lists and worked calculations. Images embedded with relative paths appear inside the chapter at the point where they are explained.

## Images and diagrams

Use a visual only when it makes a concept clearer. Examples include number lines, place-value charts, labelled scientific diagrams, worked-method diagrams, maps and data charts.

Store the image in the same subject's `images/` folder. Use a local relative path in the chapter, include meaningful alternative text, and add a caption when it explains what the learner should notice. Prefer SVG for precise diagrams because it remains sharp when enlarged and can be edited as text. Use raster photographs only when a real photograph adds learning value.

Do not use remote image hosts as the only source. Images should remain in the repository with the Markdown file.

## Tests and answer keys

A chat quiz may appear as interactive controls. A Markdown chapter cannot preserve those chat controls as working widgets. Convert the same questions into readable multiple-choice questions in the chapter and keep the correct answers, explanations and self-check guidance in a separate answer-key file.

## At the end of a subject

After all chapters in a subject are drafted and reviewed, create one combined reader edition in that subject's `editions/` folder. The edition should contain the full chapters in order and preserve all images. It should be checked for broken image paths, duplicate sections, missing chapters and answer-key links before publication. Until then, the separate Markdown chapters remain the source of truth.

## Current Foundation Mathematics implementation

The first three Foundation Mathematics chapters now include six local SVG diagrams. See the [illustration index](../course/subjects/01-foundation-mathematics/images/README.md) and the [planned complete reader edition](../course/subjects/01-foundation-mathematics/editions/README.md).


## One PDF beside every chapter

Each full lesson must have a paired PDF in the same folder:

- `004-multiplication.md` – editable Markdown source.
- `004-multiplication.pdf` – illustrated reading/printing version generated from that source.

The PDF must include the chapter text, tables, code-style calculations and all local images. Add its link to the chapter footer and subject lesson index. A GitHub Actions workflow rebuilds PDFs whenever a full lesson or its illustrations change. After all chapters in a subject are full lessons, the workflow merges the individual PDFs in chapter order into one PDF in the subject's `editions/` folder.
