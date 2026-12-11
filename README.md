# Startup Compass — Autonomous AI Co-Founder for Market Research & GTM Strategy

An end-to-end **5-agent business intelligence and content generation system** (orchestrated across a **58-node n8n graph**) that transforms a raw startup idea into a live-cited market research report, competitor matrix, SWOT analysis, Go-to-Market (GTM) roadmap, and multi-channel marketing kit in **5–10 minutes**—replacing weeks of manual consulting work.

> **Built for Scale & Reliability:** Because deep web-grounded research and multi-stage LLM synthesis take **5–10 minutes** per run, Startup Compass uses an **asynchronous job-queue architecture** (React + Supabase PostgreSQL + Realtime + 58-node n8n orchestrator) so the frontend never times out and updates live the second the report is ready.

---

## Recruiter & Engineering Highlights

* **5 Specialized AI Agents across 58 n8n Nodes:** Coordinates **5 dedicated AI agents** (`Market Research Agent`, `Competitive Analysis Agent`, `Market Research Synthesizer`, `Content Writer Agent`, and `Social Media Agent`) alongside parallel branches, data-cleaning JS nodes, and schema validators.
* **Multi-LLM Orchestration (`Gemini` + `Perplexity Sonar`):** Pairs **Perplexity Sonar** for real-time, citation-backed web research (market sizing, CAGR, live competitor pricing) with **Google Gemini** for multi-step strategic synthesis, SWOT reasoning, and brand copywriting.
* **Custom System & User Prompt Engineering per Agent:** Every specialized agent operates with dedicated **System Prompts** (role, domain constraints, anti-hallucination rules, strict JSON output contracts) and dynamic **User Prompts** injected with upstream context (`business_idea`, scraped competitor profiles, niche insights).
* **Zero-Timeout Asynchronous Architecture:** Decouples the React + TypeScript UI from long-running AI execution using Supabase job state transitions (`input` → `processing` → `complete`) and live `ROW_UPDATE` Realtime subscriptions.

---

## The 5-Agent Multi-LLM Architecture

| # | Agent / Stage | n8n Nodes | LLM / Engine | Prompt Engineering & Role |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Market Research Agent** | `Market Research Agent` | **Perplexity Sonar + Gemini** | Custom system prompt enforcing live web search for TAM/SAM/SOM, CAGR, and target demographics with source URLs; user prompt injects the raw startup concept. |
| **2** | **Competitive Analysis Agent** | `Competitive Analysis Agent` & `Deep Dive` | **Perplexity Sonar + Gemini** | Extracts top 4 direct competitors and runs an iterative per-competitor deep dive (pricing tiers, value proposition, channels, cost structure, revenue streams). |
| **3** | **Market Research Synthesizer** | `Market_Research_LLM` & `ParseFinalReport` | **Google Gemini + JS Code** | Consolidates multi-agent research into an Executive Verdict, Ultimate Niche, Unmet Need, SWOT Matrix, and phased GTM plan validated against a strict JSON schema. |
| **4** | **Content Writer Agent** | `Brand Foundation`, `Engagement Node` & `Content Writer Agent` | **Google Gemini** | Persona-driven system prompts establish Brand Voice, Taglines, Hooks, and SEO Keywords before drafting LinkedIn thought-leadership posts and long-form blog articles. |
| **5** | **Social Media Agent** | `Social Media Agent` & `Merge2` | **Google Gemini** | Generates a 3-stage Instagram launch campaign (Pre-Launch, Launch, Post-Launch) complete with hooks, captions, hashtags, and visual creative briefs. |

---

## System Architecture

![System Architecture](assets/architecture-diagram.png)

![End-to-End Workflow Sequence](assets/workflow-sequence.png)

### How the Asynchronous Pipeline Works
1. **Job Creation (`frontend/`):** The user submits a startup idea in `InputState.tsx`. The React app inserts a new row into Supabase (`status: 'input'`) and subscribes to Realtime updates for that `jobId`.
2. **Webhook Handshake (`n8n`):** The frontend dispatches the `jobId` to the n8n production webhook, which immediately updates Supabase to `status: 'processing'` and decouples execution from the browser session.
3. **5-Agent Execution Loop (`5–10 mins`):** n8n executes parallel web-grounded research, per-competitor deep dives, strategic synthesis, and multi-channel content generation across 58 nodes using custom system/user prompts and JS data-cleaning blocks.
4. **Realtime Dashboard Render (`ResultsState.tsx`):** n8n writes the validated `final_report` JSONB payload to Supabase (`status: 'complete'`), triggering an instant UI transition into the interactive **Market Research** and **Content Strategy** tabs.

---

## n8n Multi-Agent Workflow (58 Nodes, 5 Agents)

### Phase 1: Parallel Market & Competitor Research Pipeline
| Webhook & Parallel Research Agents | Merge, Strategic Synthesis & JSON Parsing |
| :---: | :---: |
| ![n8n Research Pipeline Part 1](assets/n8n-research-1.png) | ![n8n Research Pipeline Part 2](assets/n8n-research-2.png) |

### Phase 2: Brand Foundation & Multi-Channel Content Pipeline
| Brand Voice & Foundation | Engagement Hooks & Keywords |
| :---: | :---: |
| ![n8n Content Pipeline Part 1](assets/n8n-content-1.png) | ![n8n Content Pipeline Part 2](assets/n8n-content-2.png) |

| LinkedIn & Blog Content Writer | Instagram Campaign & Final Assembly |
| :---: | :---: |
| ![n8n Content Pipeline Part 3](assets/n8n-content-3.png) | ![n8n Content Pipeline Part 4](assets/n8n-content-4.png) |

---

## Dashboard Output Preview

### Tab 1: Market Research & GTM Strategy
| Executive Verdict, Ultimate Niche & GTM Plan | SWOT Analysis Matrix |
| :---: | :---: |
| ![Dashboard Market Research Part 1](assets/dashboard-research-1.png) | ![Dashboard Market Research Part 2](assets/dashboard-research-2.png) |

### Tab 2: Brand & Content Strategy
| Brand Voice, Hooks & LinkedIn Post | Pre-Launch & Launch Instagram Campaign |
| :---: | :---: |
| ![Dashboard Content Strategy Part 1](assets/dashboard-content-1.png) | ![Dashboard Content Strategy Part 2](assets/dashboard-content-2.png) |

| Keywords, Hashtags & Taglines | Full Multi-Stage Campaign View |
| :---: | :---: |
| ![Dashboard Content Strategy Part 3](assets/dashboard-content-3.png) | ![Dashboard Content Strategy Part 4](assets/dashboard-content-4.png) |

---

## Sample Output Reports (`samples/`)

Explore two complete end-to-end reports generated across distinct business models (D2C physical product and high-ticket occasion rental):

- **D2C Eco-Consumer Brand:** [`samples/sample-report-eco-friendly-bamboo-toothbrush-india.md`](samples/sample-report-eco-friendly-bamboo-toothbrush-india.md)
- **Luxury Wedding Apparel Rental Marketplace:** [`samples/sample-report-indian-wedding-designer-apparel-rental.md`](samples/sample-report-indian-wedding-designer-apparel-rental.md)

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons |
| **Database & Realtime** | Supabase (PostgreSQL `JSONB`, Realtime `postgres_changes` subscriptions) |
| **Agent Orchestration** | n8n (58-node workflow: 5 AI Agents, Webhooks, Parallel Branches, Custom JS Code Nodes, Structured Parsers) |
| **AI & Search Models** | **Google Gemini** (reasoning, SWOT/GTM synthesis, copywriting) & **Perplexity Sonar** (live web search & citations) |

---

## Repository Structure

```text
Startup-Compass/
├── README.md
├── assets/                                          # Architecture diagrams, n8n canvas & UI screenshots (14 PNGs)
├── frontend/                                        # React + TypeScript + Vite + shadcn-ui web app
│   ├── src/
│   │   ├── components/
│   │   │   ├── InputState.tsx
│   │   │   ├── LoadingState.tsx
│   │   │   ├── ResultsState.tsx
│   │   │   └── results/
│   │   │       ├── MarketResearchTab.tsx
│   │   │       └── ContentStrategyTab.tsx
│   │   ├── lib/supabase.ts
│   │   └── pages/Index.tsx
│   ├── package.json
│   └── .env.example
├── workflows/
│   └── startup-compass-n8n-workflow.json            # Sanitized 58-node, 5-agent n8n workflow ready for import
└── samples/
    ├── sample-report-eco-friendly-bamboo-toothbrush-india.md      # D2C eco-consumer sample report
    └── sample-report-indian-wedding-designer-apparel-rental.md  # Luxury wedding rental sample report
```

---

## Quickstart & Local Setup

### 1. Supabase Database Setup
Create a Supabase project and run the following SQL in the **SQL Editor** to create the job queue table and enable Realtime updates:

```sql
create table public.jobs (
  id uuid primary key default gen_random_uuid(),
  input_idea text not null,
  status text not null default 'input' check (status in ('input', 'processing', 'complete', 'failed')),
  final_report jsonb,
  created_at timestamptz not null default now()
);

alter publication supabase_realtime add table public.jobs;
```

### 2. Import the n8n Workflow
1. Open your n8n instance and go to **Workflows → Import from File**.
2. Select [`workflows/startup-compass-n8n-workflow.json`](workflows/startup-compass-n8n-workflow.json).
3. Attach your credentials for **Supabase**, **Google Gemini**, and **Perplexity**.
4. Activate the workflow and copy its **Production Webhook URL**.

### 3. Run the Frontend Locally
```bash
cd frontend
npm install
cp .env.example .env
```

Update `frontend/.env` with your credentials:
```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_N8N_WEBHOOK_URL=https://your-n8n-instance/webhook/market-research-webhook
```

Start the development server:
```bash
npm run dev
```

---

## License

This project is open-source under the [MIT License](LICENSE).