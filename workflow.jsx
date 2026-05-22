// "How I work" section — Linear-style board + PRD mock
function Workflow() {
  const cols = [
    {
      key: "backlog", title: "Backlog", count: 12, statusClass: "backlog",
      tickets: [
        { id: "RUN-204", t: "Refactor agent retry policy on tool-call failures", tags: [["lime", "AI"]], who: "AB" },
        { id: "RUN-203", t: "AARRR · activation funnel report v2 in PostHog", tags: [["blue", "ANALYTICS"]], who: "AB" },
        { id: "RUN-198", t: "Onboarding: progressive disclosure for new users", tags: [["pink", "GROWTH"]], who: "DE" },
      ],
    },
    {
      key: "todo", title: "Todo", count: 5, statusClass: "todo",
      tickets: [
        { id: "RUN-220", t: "Write PRD: multi-agent context handoff", tags: [["lime", "AI"]], who: "AB" },
        { id: "RUN-219", t: "Pricing experiment · variants A/B/C", tags: [["pink", "GROWTH"]], who: "AB" },
      ],
    },
    {
      key: "progress", title: "In Progress", count: 3, statusClass: "progress",
      tickets: [
        { id: "RUN-217", t: "Redesign system prompts for output reliability", tags: [["lime", "AI"]], who: "AB" },
        { id: "RUN-215", t: "Linear ↔ Notion sync for spec changes", tags: [["blue", "OPS"]], who: "AB" },
        { id: "RUN-211", t: "Weekly product review · template + cadence", tags: [], who: "AB" },
      ],
    },
    {
      key: "done", title: "Done", count: 47, statusClass: "done",
      tickets: [
        { id: "RUN-208", t: "PostHog AARRR dashboards · v1", tags: [["blue", "ANALYTICS"]], who: "AB" },
        { id: "RUN-207", t: "Segmentation: ICP narrowing decision doc", tags: [["pink", "DISCOVERY"]], who: "AB" },
        { id: "RUN-205", t: "Roadmap quarterly framing · OKRs", tags: [], who: "AB" },
      ],
    },
  ];

  return (
    <section id="how" className="workflow-section">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>03 · How I actually work</Eyebrow>
            <h2>From insight<br/>to shipped, weekly.</h2>
          </div>
          <p className="lede">
            Real shape of my week — a single source of truth in Linear, decisions captured in Notion,
            and PRDs that read like product memos, not waterfalls.
          </p>
        </div>

        <div className="workflow-grid">
          {/* Board */}
          <div className="board">
            <div className="board-topbar">
              <div className="left">
                <div className="brand" style={{gap: 8}}>
                  <span className="mark" style={{background: "#0B1410", color: "var(--lime)"}}>R</span>
                  <span style={{fontWeight: 600, fontSize: 14}}>RunAnts</span>
                </div>
                <span className="crumbs">/ Product · Sprint 12</span>
              </div>
              <div className="right">
                <span className="board-tab">List</span>
                <span className="board-tab active">Board</span>
                <span className="board-tab">Timeline</span>
              </div>
            </div>
            <div className="board-cols">
              {cols.map(col => (
                <div className="board-col" key={col.key}>
                  <div className="board-col-head">
                    <span className={"status-dot " + col.statusClass}></span>
                    <span>{col.title}</span>
                    <span className="pill">{col.count}</span>
                  </div>
                  {col.tickets.map((tk, i) => (
                    <div className="ticket" key={i}>
                      <div className="id">{tk.id}</div>
                      <div className="t">{tk.t}</div>
                      <div className="meta">
                        {tk.tags.map(([cls, label], j) => (
                          <span key={j} className={"tag " + cls}>{label}</span>
                        ))}
                        <span className="avatar" style={{marginLeft: "auto"}}>{tk.who}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* PRD */}
          <div className="prd">
            <div className="prd-doc-meta">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <rect x="3" y="2" width="10" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
                <path d="M5.5 6 L10.5 6 M5.5 8.5 L10.5 8.5 M5.5 11 L8.5 11" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
              </svg>
              <span>PRD · RUN-220 · Draft · v0.3</span>
            </div>
            <h3>Multi-agent context handoff</h3>
            <div className="prd-fields">
              <div className="k">Owner</div>
              <div className="v">Alaa Bashar <span className="pill">PM</span></div>
              <div className="k">Status</div>
              <div className="v"><span className="pill">In review</span></div>
              <div className="k">Stakeholders</div>
              <div className="v">AI Eng · Design · Founder</div>
              <div className="k">Targeting</div>
              <div className="v">Sprint 12 · Q3 release</div>
            </div>
            <div className="section-block">
              <h5>Problem</h5>
              <p>Agents lose ~30% of contextual state when handing off mid-flow. Users feel the seam — they repeat themselves, then bounce.</p>
            </div>
            <div className="section-block">
              <h5>Hypothesis</h5>
              <p>If we serialize a shared "task state" object at every agent boundary, handoff reliability jumps and repeat-input drops.</p>
            </div>
            <div className="section-block">
              <h5>Success criteria</h5>
              <ul className="checks">
                <li className="done">Handoff reliability &gt; 95% on test set</li>
                <li className="done">Repeat-input rate cut by 50% (PostHog)</li>
                <li>Zero regressions on agent latency budget</li>
                <li>Shippable behind feature flag by end of sprint</li>
              </ul>
            </div>
            <div className="section-block">
              <h5>Out of scope</h5>
              <p>Cross-session memory · multi-tenant context · billing-tier limits.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.Workflow = Workflow;
