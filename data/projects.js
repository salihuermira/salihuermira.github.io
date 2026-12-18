/* Stuff I built. SAMPLE ENTRIES: replace them with your own projects.
   Fields: title, year, kind (app, tool, site, object…), summary (one line), body (paragraphs for the detail view),
   tags, links [{label, url}], image ("images/projects/name.jpg", optional), sample (remove when it's real). */
window.PROJECTS = [
  { title: "This website", year: 2026, kind: "Site", sample: false,
    summary: "A personal website with a reading archive, built by hand in plain HTML, CSS and JavaScript.",
    body: ["Started as a place to keep everything I read, then grew into the rest of me.", "No framework, no build step. Hosted on GitHub Pages."],
    tags: ["web", "design"], links: [{ label: "Code", url: "https://github.com/salihuermira/salihuermira.github.io" }] },
  { title: "Sample: Plant watering tracker", year: 2025, kind: "App", sample: true,
    summary: "A tiny app that reminds me which plant is thirsty, based on the weather.",
    body: ["Sample description. Say what it does, why you made it, and what you learned."],
    tags: ["app", "weekend"], links: [{ label: "Demo", url: "https://example.com" }] },
  { title: "Sample: Hand-bound notebook", year: 2024, kind: "Object", sample: true,
    summary: "Coptic-stitched notebook with paper I marbled myself.",
    body: ["Sample description. Objects count too: anything you made."],
    tags: ["craft"], links: [] },
  { title: "Sample: Recipe scaler", year: 2023, kind: "Tool", sample: true,
    summary: "Paste a recipe, pick the number of people, get the new amounts.",
    body: ["Sample description."],
    tags: ["tool", "cooking"], links: [{ label: "Code", url: "https://example.com" }] },
];
