---
name: dex-consulting-design
description: Use this skill to generate well-branded interfaces and assets for DEX Consulting (덱스컨설팅), a Korean Microsoft Solutions Partner specializing in Azure AI, Power Platform, and Copilot Studio. Contains essential design guidelines, navy color palette, Pretendard typography, brand assets, 16 page templates (dashboard·data-grid·landing 등), and pitch-deck templates for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files (`colors_and_type.css`, `assets/`, `templates/`, `slides/`, `preview/`).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Always import `colors_and_type.css` at the top so brand tokens are available, and reference logos and product icons from `assets/`.

If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design — marketing page, internal dashboard, pitch deck, product UI, or something else — ask a few clarifying questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key brand rules:
- **Bright brand blue `#1F6FEB` is the primary color** on white canvases — used for primary buttons, active states, links. Deep ink navy `#0E2A57` survives as a legacy text/heritage color only.
- **Colorful supporting accents** (purple `#7A5AF8`, teal `#06AED4`, pink `#EE46BC`, orange `#FB6514`) for tags and avatars — never for primary buttons.
- **Charts use chart-only tokens**: `--chart-1` to `--chart-7` in order for series, `--chart-8` for "Other", `--chart-neutral` for comparison periods, `--chart-accent` once per chart for the highlighted point. Never take chart colors from the brand or accent ramps.
- **Pretendard Variable** for all type — handles Hangul + Latin in one family.
- **Korean copy with English proper nouns kept in original spelling** (e.g. "Power BI", not "파워 비아이").
- **Polite-formal voice** (`~합니다 / ~입니다`). No emoji on product/marketing surfaces.
- **Soft, wide, blue-tinted shadows** and rounded corners (10px buttons, 14px cards). Restrained 200ms motion; no bouncy springs.
- **Gradients allowed only on hero backgrounds (`--gradient-hero`) and CTA buttons (`--gradient-cta`).** Everything else stays flat white.
- **Microsoft service icons used unaltered** for Power Platform / Dynamics / Fabric. UI icons via **Fluent UI System Icons** (Icon/IconButton components).
- **One primary action per screen.** Hierarchy over density (max 3 emphasized metrics). Status never by color alone.
- **CRUD**: read-only record home by default; create in a Drawer; update via explicit edit mode; delete behind a danger zone + confirm modal.
