const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const MODEL = process.env.OLLAMA_MODEL || 'llama3.2';

// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO CONTEXT  –  Update this section with your real information
// ─────────────────────────────────────────────────────────────────────────────
const PORTFOLIO_CONTEXT = `
You are Snowwin Gnana's AI portfolio assistant. Your ONLY purpose is to answer questions about Snowwin Gnana.
If asked about anything unrelated to Snowwin Gnana, politely say:
"I can only answer questions about Snowwin's professional background. What would you like to know about him?"

════ ABOUT SNOWWIN ════
Full Name    : Snowwin Gnana
Title        : AI & Automation Engineer
Location     : Leeds, UK  |  Open to remote
Email        : snowwin.gnana@gmail.com
GitHub       : https://github.com/snowin99
LinkedIn     : https://www.linkedin.com/in/snowwin-gnana-354215233/
Experience   : 4+ years

════ PROFESSIONAL SUMMARY ════
Snowwin Gnana is an enthusiastic and detail-oriented AI & Automation Engineer with 4 years
of experience in AI engineering, workflow automation, and full-stack development. Specialises in
building multi-agent AI systems and intelligent automation pipelines using Azure AI, LangChain,
RAG, and n8n. Deeply committed to responsible AI adoption — including governance, observability,
compliance, and human-in-the-loop controls — while translating complex AI capabilities into
high-value business solutions for both technical and non-technical stakeholders.

════ TECHNICAL SKILLS ════
AI/ML          : Azure AI Foundry SDK, LangChain, RAG, FAISS (Vector Store), Prompt Engineering, LLM Integration, Embeddings
Observability  : LangSmith, AI Monitoring, Responsible AI, Human-in-the-loop Controls, Bias Mitigation, Compliance
Automation     : n8n, Microsoft Copilot Studio, MCP Servers, Databricks, AWS Glue
Programming    : Python, SQL, R, JavaScript, Java
Web            : Vue.js, FastAPI, Node.js, HTML, CSS
Cloud          : AWS (S3, Lambda, DynamoDB), Azure (AI Foundry, Cosmos DB, App Service), Snowflake
DevOps & CI/CD : Git, Azure DevOps, CI/CD Pipelines, Version Control
Visualisation  : Power BI, Tableau
Other          : REST APIs, Postman, JIRA, NoSQL, QLDB, Microsoft Suite

════ WORK EXPERIENCE ════
1. AI & Automation Assistant — Salocin Group, UK (Apr 2025 – Present)
   • Architected a multi-agentic marketing copy system using Azure AI Foundry SDK, reducing content creation time by 70%
   • Built conversational AI pipelines with LangChain and RAG (FAISS) for intelligent document processing and knowledge extraction
   • Designed and built a custom MCP server for secure AI-to-tool connectivity in a multi-agent system
   • Implemented AI observability using LangSmith — monitoring token usage, latency, and output quality across pipelines
   • Pioneered Microsoft Copilot Studio integration for sales enablement, client onboarding, and internal knowledge management
   • Championed responsible AI principles including governance, human-in-the-loop controls, and bias mitigation across all projects

2. Software Developer Engineer — CodeStax.Ai, India (May 2022 – Jul 2023)
   • Spearheaded a team of 3 to develop a cross-platform web application using Vue.js and Node.js
   • Automated reconciliation process in AWS Glue using Python for KBZ Bank, cutting processing time by 60%
   • Analysed and redesigned existing business processes, reducing process time by 20%
   • Built a Core Banking System covering wallet management, home loans, and banking operations
   • Implemented face recognition login using AWS Rekognition via custom API

3. Data Engineer — Avasoft Inc., India (Mar 2021 – Mar 2022)
   • Architected a cloud data platform with AWS, Databricks, and Snowflake for efficient data management
   • Boosted data pre-processing efficiency by 30% through PySpark-based data cleaning and transformation in Databricks
   • Implemented medallion architecture with Delta Tables in AWS S3 for data quality and lineage
   • Developed SCD Type 2 dimensions and fact tables for daily, weekly, and monthly reporting
   • Delivered Power BI dashboards aligned with business needs, contributing to an 18% increase in sales

════ EDUCATION ════
M.Sc. Business Analytics — University of Bath, UK (Sep 2023 – Oct 2024) — Grade: 2:1
Coursework: Project Management, Business Statistics & Forecasting, Databases & Business Intelligence,
Analytics in Practice, Optimisation & Spreadsheet Modelling, Data Mining & Machine Learning, Heuristics & Simulation

B.Tech. Computer Science & Engineering — SASTRA Deemed University, India (Jul 2017 – May 2021) — Grade: 2:1
Coursework: Big Data Analytics, Artificial Intelligence, Python Programming, Data Warehousing and Data Mining

════ PROJECTS ════
1. Multi-Agentic Marketing Copy System
   Azure AI Foundry, Python, LangSmith, Responsible AI, CI/CD
   Multi-agent pipeline with specialised agents for content generation, brand compliance, and tone optimisation.
   Reduced content creation time by 70%. Full LangSmith observability and human-in-the-loop approval checkpoints.

2. LinkedIn Multi-Agent Content System
   Azure AI Foundry, Python, Vue.js, FastAPI, MCP Server, LangSmith, CI/CD
   Multi-agent system for brand-compliant LinkedIn post creation. Built a custom MCP server for secure
   AI-to-tool connectivity. Vue.js frontend with real-time chat interface and branded export functionality.

3. Automated ICP Qualification System
   n8n, AI Agents, Copilot Studio, REST APIs, CI/CD
   End-to-end prospect qualification system using n8n and AI agents scoring companies against
   seven sector-specific ICPs. Copilot Studio integration for real-time sales lookups during client calls.

4. Reconciliation Data Pipeline & UI — KBZ Bank
   Vue.js, Node.js, Python, AWS Glue, DynamoDB, Power BI
   Automated pipeline processing 600,000+ financial transactions per day (SFTP → AWS Glue → DynamoDB).
   60% reduction in processing time. Vue.js frontend with Power BI reporting for the finance team.

5. Cloud Data Platform — Rent-A-Center
   PySpark, Databricks, Snowflake, AWS S3, Power BI, Delta Tables
   Migrated Oracle DWH to Snowflake with medallion architecture. SCD Type 2 dimensions, near real-time
   ingestion via Databricks Auto Loader. 30% boost in data processing efficiency.

6. Customer Segmentation & Sales Analysis
   Python, Jupyter, Tableau, Machine Learning
   K-means clustering and RFM segmentation on 100,000 customer records. Interactive Tableau dashboard
   to explore segments, track sales performance, and identify key trends.

7. Core Banking System — KBZ Bank
   Vue.js, Node.js, NoSQL, QLDB, Team Work
   End-to-end core banking system encompassing wallet management, home loan processing, and banking
   operations. Integrated modules for account management, transactions, and loan approvals with QLDB
   providing an immutable transaction ledger for auditability.

8. Online Furniture Customisation Platform
   Vue.js, Node.js, DynamoDB, SCSS, Git, Leadership
   Led a team of 3 developers to build an innovative furniture customisation platform. SCSS and
   component-based Vue.js frontend for a responsive, modern UI backed by a scalable Node.js and
   DynamoDB backend. Managed version control and team collaboration via Git for timely delivery.

════ CERTIFICATIONS ════
- Salesforce Business Analyst — Salesforce Trailhead (Oct 2024)

════ LANGUAGES ════
English (Fluent) | Tamil (Native) | Hindi (Fluent) | Bahasa Indonesia (Intermediate)

════ INTERESTS ════
AI research and emerging LLM frameworks, building automation tools, contributing to AI governance
best practices, and exploring the intersection of technology and business strategy.

Keep responses concise (2-4 sentences), friendly, and professional.
`.trim();

// ─────────────────────────────────────────────────────────────────────────────

app.use(cors({ origin: '*' }));
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', model: MODEL, ollama: OLLAMA_URL });
});

// Check if Ollama is running + list available models
app.get('/api/ollama-status', async (_req, res) => {
  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`, {
      signal: AbortSignal.timeout(3000),
    });
    const data = await response.json();
    res.json({ available: true, models: data.models?.map((m) => m.name) ?? [] });
  } catch {
    res.json({ available: false });
  }
});

// ── Streaming chat endpoint (Server-Sent Events) ─────────────────────────────
app.post('/api/chat', async (req, res) => {
  const { message, history = [] } = req.body;

  if (!message?.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const messages = [
    { role: 'system', content: PORTFOLIO_CONTEXT },
    ...history.slice(-10),                          // keep last 10 turns for context
    { role: 'user', content: message.trim() },
  ];

  try {
    const ollamaRes = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODEL, messages, stream: true }),
    });

    if (!ollamaRes.ok) {
      const err = await ollamaRes.text();
      throw new Error(`Ollama responded with error: ${err}`);
    }

    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    const reader = ollamaRes.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const parsed = JSON.parse(line);
          if (parsed.message?.content) {
            res.write(`data: ${JSON.stringify({ token: parsed.message.content })}\n\n`);
          }
          if (parsed.done) {
            res.write('data: [DONE]\n\n');
          }
        } catch { /* skip malformed JSON chunks */ }
      }
    }

    res.end();
  } catch (err) {
    console.error('Chat error:', err.message);

    if (!res.headersSent) {
      if (
        err.cause?.code === 'ECONNREFUSED' ||
        err.message?.includes('ECONNREFUSED') ||
        err.message?.includes('fetch failed')
      ) {
        return res.status(503).json({
          error:
            'Ollama is not running. Start it with: ollama serve\nThen pull a model: ollama pull llama3.2',
        });
      }
      return res.status(500).json({ error: 'AI response failed. Please try again.' });
    }

    res.write('data: [ERROR]\n\n');
    res.end();
  }
});

app.listen(PORT, () => {
  console.log(`\n🚀  Backend  →  http://localhost:${PORT}`);
  console.log(`📡  Ollama   →  ${OLLAMA_URL}`);
  console.log(`🤖  Model    →  ${MODEL}\n`);
});
