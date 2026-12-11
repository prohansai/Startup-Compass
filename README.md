# Startup Compass — Autonomous AI Startup Validation & GTM Engine

> **From raw startup idea to investor-ready market intelligence and multi-channel go-to-market content in under 60 seconds.**

**Startup Compass** is an autonomous, multi-agent market research and content execution engine built on **React**, **Supabase**, and **n8n**. Instead of relying on generic single-prompt AI wrappers, it orchestrates parallel specialized AI agents with live web search, synthesis engines, and structured brand-content generators to validate startup concepts and generate actionable launch assets.

---

## Key Capabilities

* **Autonomous Multi-Agent Market Intelligence:** Executes parallel deep-dive research across market sizing, competitor landscapes, industry trends, and whitespace opportunities using live web intelligence.
* **Structured Strategic Synthesis:** Consolidates raw multi-agent findings into an **Executive Verdict**, **Ultimate Niche Positioning**, **Phased Go-to-Market (GTM) Plan**, and **SWOT Analysis**.
* **Automated Brand & Content Engine:** Transforms validated research insights into a complete brand identity (**Brand Voice & Persona**, **Hooks & Taglines**, **SEO Keywords & Hashtags**) alongside ready-to-publish **LinkedIn** and **Instagram** campaigns.
* **Real-Time Asynchronous Architecture:** Decouples frontend UX from long-running agentic workflows via webhook triggers and live database state polling in Supabase.
* **Interactive Analytics Dashboard & Export:** Renders structured JSON outputs into an interactive dual-tab executive dashboard (**Market Research** & **Content Strategy**) with one-click export capabilities.

---

## System Architecture

Startup Compass uses a decoupled, event-driven architecture separating the client interface, persistent state layer, and autonomous agent orchestration backend:

![System Architecture](assets/architecture-diagram.png)

### End-to-End Execution Flow

![End-to-End Workflow Sequence](assets/workflow-sequence.png)

1. **Submission & Initialization:** The user submits a startup concept via the React frontend, creating a tracked record in Supabase (`status: processing`).
2. **Webhook Trigger:** The frontend dispatches a structured payload to the n8n orchestration engine via a secure webhook.
3. **Parallel Research & Synthesis:** n8n spawns parallel research agents, merges outputs, synthesizes strategic insights via `Market_Research_LLM`, and parses structured JSON.
4. **Brand & Campaign Generation:** A secondary pipeline ingests the synthesized market context to generate brand positioning and platform-specific social campaigns.
5. **State Sync & Live Render:** n8n writes the completed payload back to Supabase (`status: completed`), triggering an automatic UI update in the React dashboard.

---

## Multi-Agent Orchestration Pipelines (n8n)

### 1. Market Research & Strategic Synthesis Pipeline

Handles webhook ingestion, parallel web-grounded research (`Market Research Agent`, `Competitive Analysis Agent`, `Deep Dive`), data merging, LLM strategic synthesis, and strict JSON schema parsing.

| Stage 1: Ingestion & Parallel Research Agents | Stage 2: Synthesis & Structured Parsing |
| :---: | :---: |
| ![n8n Research Pipeline Part 1](assets/n8n-research-1.png) | ![n8n Research Pipeline Part 2](assets/n8n-research-2.png) |

### 2. Brand Foundation & Content Generation Pipeline

Transforms validated market research into cohesive brand messaging, high-converting hooks, and channel-tailored social media assets.

| Stage 1: Context & Field Mapping | Stage 2: Brand Foundation & Positioning |
| :---: | :---: |
| ![n8n Content Pipeline Part 1](assets/n8n-content-1.png) | ![n8n Content Pipeline Part 2](assets/n8n-content-2.png) |

| Stage 3: Multi-Channel Copywriting Agents | Stage 4: Output Aggregation & DB Persistence |
| :---: | :---: |
| ![n8n Content Pipeline Part 3](assets/n8n-content-3.png) | ![n8n Content Pipeline Part 4](assets/n8n-content-4.png) |

---

## Sample Output & Dashboard Walkthrough

### Market Research Intelligence View

Provides founders with an immediate go/no-go strategic assessment, target niche definition, phased GTM roadmap, and comprehensive SWOT breakdown.

| Executive Verdict, Niche & GTM Plan | Comprehensive SWOT Analysis |
| :---: | :---: |
| ![Market Research Dashboard Part 1](assets/dashboard-research-1.png) | ![Market Research Dashboard Part 2](assets/dashboard-research-2.png) |

### Content Strategy & Launch Assets View

Delivers ready-to-deploy brand guidelines, messaging hooks, discoverability tags, and platform-native social campaigns.

| Brand Voice, Persona & Taglines | Keywords, Hashtags & Discovery Strategy |
| :---: | :---: |
| ![Content Strategy Dashboard Part 1](assets/dashboard-content-1.png) | ![Content Strategy Dashboard Part 2](assets/dashboard-content-2.png) |

| LinkedIn Thought-Leadership Campaign | Instagram Visual & Copy Campaign |
| :---: | :---: |
| ![Content Strategy Dashboard Part 3](assets/dashboard-content-3.png) | ![Content Strategy Dashboard Part 4](assets/dashboard-content-4.png) |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Lucide Icons |
| **Backend & Database** | Supabase (PostgreSQL, Real-time Subscriptions, Auth) |
| **Agent Orchestration** | n8n (Webhooks, Parallel Branches, LLM Chains, Structured Output Parsers) |
| **AI & Search Tooling** | Large Language Models (Research & Copywriting Agents), Live Web Search APIs |

---

## Local Setup & Installation

### Prerequisites
* **Node.js** (`v18+`) and `npm`
* A **Supabase** project (URL & Anon Key)
* An **n8n** instance (Cloud or Self-Hosted) with the Startup Compass workflow imported and active

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/Startup-Compass.git
cd Startup-Compass
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_N8N_WEBHOOK_URL=your_n8n_production_webhook_url
```

### 4. Run the Development Server
```bash
npm run dev
```

---

## Project Structure

```text
Startup-Compass/
├── assets/                     # Architecture diagrams, n8n pipelines & dashboard screenshots
├── public/                     # Static public assets
├── src/
│   ├── components/             # Reusable UI & report visualization components
│   ├── pages/                  # Landing, Idea Input, and Report Dashboard views
│   ├── lib/                    # Supabase client & API integration helpers
│   └── types/                  # TypeScript interfaces for research & content schemas
├── .env.example                # Environment variable template
├── package.json
└── README.md
```

---

## License

This project is licensed under the MIT License.