# MMO UI Studio — Godot MMORPG UI Library

**Original open-source Godot interface gallery + theme builder** for Windows, Android, iOS and macOS projects.

This repository contains a zero-build static website intended for Vercel hosting and a native Godot example project. Everything in the web editor runs in the browser. No accounts or backend are required.

## Live features

- 72 named appearance recipes across 12 visual families with real palettes, geometry and technical styles.
- 12 MMORPG HUD layout recipes covering combat, mobile, tablet, raid, controller and accessibility.
- 83 component ideas with **clear Starter implementation / Reference recipe distinctions**.
- Interactive browser HUD visualizer: buttons with cooldown demo, inventory, party, quests, minimap, chat, responsive phone/tablet previews.
- Live token editor: accent, surface, background, text, border, radius, opacity and border width.
- Live drag-to-arrange HUD composer, including touch input, normalized coordinates and native Godot layout export.
- 30-style interactive native Button gallery (solid, outline, ghost, pill, pixel, medieval, neon, holographic, glass, sci-fi and more).
- Copy native Godot GDScript / generated .tres and JSON. Download a ZIP containing a Godot starter project.
- Search (Ctrl/Cmd + K), category filtering, favorites, and local save/load/delete for personalized theme presets.

> **Preview honesty:** The browser HUD is an HTML/CSS mock driven by the same exported design token values. It is **not yet a Godot WebGL2 export**; visual parity and native platform compatibility have not been verified in a Godot runtime here.

## Website development

No npm dependencies are needed:

    python3 -m http.server 4173

Open http://localhost:4173 (or run npx serve .).

The public site is in index.html, assets/app.js, assets/catalog.js and assets/styles.css.

## Godot development

The example project is in godot/. After installing Godot 4.5+:

1. Open godot/project.godot from a cloned repository, or use **Download Godot ZIP** in the website.
2. Run scenes/showcase.tscn.
3. Reuse native scripts under addons/mmoui/scripts and apply the generated Theme resource to your project.

Godot demo source includes: Player HUD, skill bar with timer cooldown, inventory and drag/drop slots, quest tracker, chat, minimap, theme generator and demo scene. They use mock data and emit signals; connect them to your authoritative gameplay backend rather than trusting client balances or character state.

The canonical native source tree is godot/addons/mmoui/scripts/. The website's source viewer and downloadable ZIP both use these exact files, avoiding duplicate global GDScript classes.

## Validation

The production site was exercised with Chromium/Playwright: 72 theme cards, live inspector controls, cooldown action, inventory, downloadable ZIP integrity and 390-pixel mobile viewport without overflow, with no browser console errors. The native Godot project was imported and executed using the official Godot 4.7.2 stable Linux editor in headless mode without script/runtime errors (December 5, 2026). This is a smoke test, **not** Windows/macOS/Android/iOS device certification.

## Platform support

These are Godot 4 Controls intended to be adapted for desktop and touch. The web preview simulates display widths. **Windows/macOS/Android/iOS have not been certified by device testing.** Mobile projects must account for notches, safe areas, thumb reach, multitouch and touch target minimums.

## Security / licensing

MIT-licensed original code. No game franchise graphics, audio or proprietary UI art are bundled. Fonts used by the public website are loaded from Google Fonts and governed by their licenses; the downloadable Godot project uses engine defaults.

The token ZIP is assembled locally in the browser and does not execute contributed code. The current web release contains no community uploads, cloud workspace persistence, authentication, paid marketplace or embedded Godot Web export. Those are roadmap items.

## Sources and technical references

- [Godot skinning](https://docs.godotengine.org/en/stable/tutorials/ui/gui_skinning.html)
- [Godot Web exports](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html)
- [Godot Control](https://docs.godotengine.org/en/stable/classes/class_control.html)
- [gohud](https://github.com/thruthesky/gohud) (technical inspiration, not bundled code)
- [GodotMCP](https://github.com/Coding-Solo/godot-mcp) (recommended for trusted authoring/QA)
- [shadcn/ui](https://ui.shadcn.com), [Carbon](https://carbondesignsystem.com), [Material Design](https://m3.material.io) (design-system inspiration)

## Roadmap

1. Actual Godot WebGL2 preview built from the downloadable scene and theme resources.
2. Native runtime validation + screenshot CI on desktop/mobile export profiles.
3. Individually authored, legally redistributable 9-slice, illustration, pixel and shader skin packs for all 72 looks.
4. Composer enhancements: snap-to-grid, groups, undo/redo and configurable data adapter templates.
5. Community creator accounts, cloud storage, versioned registry, review/moderation and Figma import.
