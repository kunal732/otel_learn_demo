# OpenTelemetry Interactive Learning Hub

An interactive, single-page web app that explains the OpenTelemetry ecosystem: pillars (traces, metrics, logs), architecture (API/SDK/OTLP/Collector), ecosystem and backends, maturity status, roadmap, and a practical getting-started guide.

## Local Development

- Open `index.html` directly in your browser, or
- Serve with a local web server for best results:

```bash
cd /Users/kunal.batra/Documents/code/examples/onsite-demo/otel_learn_demo
python3 -m http.server 8080
# then browse to http://localhost:8080
```

## Deploy to GitHub Pages

1. Create a new GitHub repository and push this folder as the root (contains `index.html`).
2. Add `.nojekyll` (already included) to ensure GitHub Pages serves static assets without Jekyll.
3. On GitHub: Settings → Pages → Build and deployment → Source: Deploy from a branch.
4. Select `main` (or your default branch) and `/ (root)`; save.
5. Wait for deployment; your site will be available at the GitHub Pages URL.

No build step is required. All assets are static and loaded from CDNs.

## Features

- Sticky nav with active-section highlighting
- Interactive Three Pillars switcher
- Instrumentation tabs (auto, manual, hybrid)
- Collector pipeline visualization and deployment patterns
- Ecosystem overview with commercial and open-source options
- Maturity matrix and roadmap timeline
- Responsive, accessible layout with subtle animations

## Customization

- Update text/content directly in `index.html`.
- Modify colors, spacing, and layout in `styles.css`.
- Tweak interactions and behaviors in `script.js`.

## License

Educational use. Content adapted from your provided OpenTelemetry report.


