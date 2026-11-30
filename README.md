# AutomateThis AI

AutomateThis AI scans a company’s public website, identifies its core business when the pages support a clear inference, and ranks up to three quick wins. Each recommendation links to supporting pages and includes a 3D workflow, a no-code stack, a recipe, an AI prompt, risk controls, and Markdown and JSON exports. The original browser-only manual planner is available under **Manual planner**.

## Why This Exists

Most people know AI automation is useful, but they do not know what to automate first. This project turns a messy workday description into a concrete plan that can be built with Zapier, Make, n8n, Airtable, Google Sheets, Notion, Slack, Gmail, or similar tools.

## Features

- Plain-English workflow analysis
- Automation opportunity scoring
- Monthly time and value estimate
- Recommended no-code tool stack
- Step-by-step workflow recipe
- Reusable AI prompt for implementation
- Risk controls for approval, privacy, and quality
- Markdown copy export
- JSON blueprint export
- Website scan with optional Gemini, Claude, or OpenAI analysis
- Business-specific playbooks for payment services, online retail, and software
- Editable savings estimates in the website audit
- Browser-only manual planner

## Quick Start

With Node.js 22 or newer, run these commands from the repository root.

```bash
npm ci
npm start
```

Open `http://127.0.0.1:8780`, enter a public company website, or choose **Try a sample audit**. Change the estimated runs and minutes saved for any blueprint to model its impact. Open `planner.html` directly for the original manual planner.

### Optional AI-assisted audit

Expand **AI-assisted analysis**, choose Gemini, Claude, or OpenAI, and paste a provider API key. The app sends snippets from the scanned public pages to the provider you choose and uses its response to generate up to three source-linked workflows. The key is cleared from the form at submission and used only for that request. The app does not save it. Provider charges may apply.

Leave the field blank to use built-in analysis. If the provider rejects the request or the ideas lack verifiable evidence, the report explains the fallback and shows what the built-in audit found.

### Unsloth on your computer

Load a model in [Unsloth Desktop](https://github.com/unslothai/unsloth), then enable its OpenAI-compatible local API. Copy the model ID reported by its `/v1/models` endpoint into `UNSLOTH_MODEL` in `.env`. Set `UNSLOTH_BASE_URL` to the loopback address used by Unsloth, and set `UNSLOTH_API_KEY` if your server requires one. Start AutomateThis AI with `npm start` and select **Unsloth local model** in the analysis settings. The local integration sends public page excerpts to Unsloth and checks returned citations against the crawl. It is disabled on Vercel.

The interactive audit preview uses the [React Bits Tilted Card](https://reactbits.dev/components/tilted-card). Its license is included under `src/react-bits`.

### Hosting

Vercel uses the included `vercel.json` and Node.js functions under `api/`. For a Node.js host, run `npm start`, set `HOST=0.0.0.0`, and use the provider’s `PORT`. To provide Gemini as the default for your own instance, set `GEMINI_API_KEY` and optionally `GEMINI_MODEL` on the server. An audit supplied with a visitor key uses the visitor’s selected provider. Static-only hosting can serve `planner.html` and its assets.

### Tests

```bash
npm test
```

## LinkedIn Launch Post

```text
I built AutomateThis AI.

Describe a repetitive business workflow and it generates:
- the best automation angle
- tools to use
- estimated monthly time saved
- AI prompt
- step-by-step no-code build plan
- risk controls

Comment "AUTOMATE" and I will send you the GitHub repo.
```

## Best Use Cases

- Lead follow-up automation
- Meeting notes to action items
- Customer support triage
- Daily admin command centers
- Document to workflow extraction
- Client intake workflows
- Reporting and spreadsheet cleanup

## Roadmap

- Add another model provider
- Add workflow diagram export
- Add saved blueprint history
- Add n8n template generation
- Add Zapier and Make scenario templates
- Add GitHub issue export for community-submitted workflows

## Privacy

The manual planner processes workflow descriptions in your browser. The website audit fetches up to eight public pages on the supplied domain. When Gemini is configured, it receives excerpts from those pages for analysis. API keys are configured on the server. Estimates use values you enter and stay in the browser until you export them.

## License

MIT
