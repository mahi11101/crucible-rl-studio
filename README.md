# Crucible RL Studio

**Live:** https://mahi11101.github.io/crucible-rl-studio/

An end-to-end studio for AI-training data: create a project of any type, let AI draft the
guidelines and task form, import data from CSV, and run it through experts, reviewers,
disputes, automatic QC and delivery.

**Project types:** side-by-side preference · RLHF rating · labeling & classification ·
span/entity annotation · video annotation · prompt writing with personas · red-teaming ·
rubric authoring · custom.

**Roles:** Admin (design, data, guidelines) · Expert (task workbench with guidelines,
AI suggest, disputes) · Reviewer (queue, scoring, return/approve/reject, delivery batches).

## Run it

It's one static file. Open `index.html`, or host the folder on GitHub Pages:

1. Create a public repository (e.g. `crucible`) and upload `index.html`, `og.png`,
   `.nojekyll` and this README.
2. Settings → Pages → Build and deployment → *Deploy from a branch* → `main` / root → Save.
3. After a minute it's live at `https://<your-username>.github.io/crucible/`.

## AI features

Everything works without AI. For AI (project design, guideline writing, pre-labeling,
audits, red-team runs, dispute resolution), open **Settings** in the app and either:

- paste an Anthropic API key (stored only in that browser, sent only to api.anthropic.com), or
- paste the URL of your own proxy (`proxy-worker.js`, a Cloudflare Worker that keeps your key
  secret) so visitors can use AI without a key. Put a spend limit on the key.

## Data

Projects live in the visitor's browser (localStorage). Use **Settings → Download backup /
Restore backup** to move or share them, and the CSV exports for delivery.
First-time visitors get four sample projects.
