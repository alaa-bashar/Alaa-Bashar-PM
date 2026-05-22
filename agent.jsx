// Interactive Agent — branching guided tour
const { useState: useStateA, useEffect: useEffectA, useRef: useRefA } = React;

function Agent() {
  const [open, setOpen] = useStateA(false);
  const [thread, setThread] = useStateA([]); // {role: "agent"|"user", text}
  const [options, setOptions] = useStateA([]);
  const [typing, setTyping] = useStateA(false);
  const bodyRef = useRefA(null);

  useEffectA(() => {
    if (!open) return;
    if (thread.length === 0) {
      // Boot the conversation
      pushAgent(window.AGENT_SCRIPT.intro[0]);
      setTimeout(() => {
        pushAgent(window.AGENT_SCRIPT.intro[1]);
        setOptions(window.AGENT_SCRIPT.options.map((o) => ({ id: o.id, label: o.label, branch: o })));
      }, 700);
    }
  }, [open]);

  useEffectA(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [thread, typing]);

  function pushAgent(text, delay = 300) {
    setTyping(true);
    setTimeout(() => {
      setThread((t) => [...t, { role: "agent", text }]);
      setTyping(false);
    }, delay);
  }
  function pushUser(text) {
    setThread((t) => [...t, { role: "user", text }]);
  }

  function handlePick(opt) {
    pushUser(opt.label);
    setOptions([]);
    setTimeout(() => {
      pushAgent(opt.branch.reply, 500);
      // Follow-up branch
      if (opt.branch.next) {
        setTimeout(() => {
          const next = window.AGENT_SCRIPT[opt.branch.next];
          if (next) {
            setOptions(next.map((n) => ({ id: n.id, label: n.label, branch: { reply: n.reply, next: null } })));
          }
        }, 1100);
      } else {
        // Final CTA
        setTimeout(() => {
          setOptions([
          { id: "email", label: "📧 Email Alaa", branch: { reply: "Opening your mail client now — talk soon.", next: null }, action: "email" },
          { id: "linkedin", label: "🔗 LinkedIn", branch: { reply: "Opening LinkedIn — connect there.", next: null }, action: "linkedin" },
          { id: "restart", label: "↺ Start over", branch: { reply: "From the top —", next: "restart" }, action: "restart" }]
          );
        }, 900);
      }
    }, 400);
  }

  function handleAction(opt) {
    if (opt.action === "email") {
      window.location.href = "mailto:alaa.ali.bashar@gmail.com";
    } else if (opt.action === "linkedin") {
      window.open("https://www.linkedin.com/in/alaa-bashar-9526451a4/", "_blank");
    } else if (opt.action === "restart") {
      setThread([]);
      setOptions([]);
      setTimeout(() => {
        pushAgent(window.AGENT_SCRIPT.intro[0]);
        setTimeout(() => {
          pushAgent(window.AGENT_SCRIPT.intro[1]);
          setOptions(window.AGENT_SCRIPT.options.map((o) => ({ id: o.id, label: o.label, branch: o })));
        }, 700);
      }, 200);
      return;
    }
    pushUser(opt.label);
    setOptions([]);
    setTimeout(() => pushAgent(opt.branch.reply, 400), 300);
  }

  if (!open) {
    return (
      <div className="agent-panel">
        <button className="agent-launch" onClick={() => setOpen(true)}>
          <span className="pulse"></span>
          Ask my agent
        </button>
      </div>);

  }

  return (
    <div className="agent-panel">
      <div className="agent-window">
        <div className="agent-head">
          <div className="who">
            <div className="pic">A</div>
            <div className="name">Alaa's Agent <span>● online · auto-replies</span></div>
          </div>
          <button className="agent-close" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>
        <div className="agent-body" ref={bodyRef}>
          {thread.map((m, i) =>
          <div key={i} className={"bubble " + m.role}>{m.text}</div>
          )}
          {typing &&
          <div className="bubble agent">
              <div className="agent-typing"><span /><span /><span /></div>
            </div>
          }
        </div>
        {options.length > 0 &&
        <div className="agent-suggestions">
            {options.map((o, i) =>
          <button key={i} onClick={() => o.action ? handleAction(o) : handlePick(o)}>
                {o.label}
              </button>
          )}
          </div>
        }
        <div className="agent-foot">
          <span>↳ branching guided tour · not a real LLM</span>
          <span>esc · close</span>
        </div>
      </div>
    </div>);

}

// Case study deep-dive modal
function CaseModal({ data, onClose }) {
  useEffectA(() => {
    const handler = (e) => {if (e.key === "Escape") onClose();};
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!data) return null;
  const dd = data.deepDive;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="role-line">{data.org} · {data.role} · {data.period}</div>
            <h3 className="case-modal-title">{data.title}</h3>
            <div style={{ display: "flex", gap: 6, marginTop: 14, flexWrap: "wrap" }}>
              {dd.stack.map((s, i) =>
              <span key={i} style={{
                fontFamily: "JetBrains Mono, monospace", fontSize: 11,
                padding: "4px 10px", borderRadius: 999, background: "var(--bg-2)",
                border: "1px solid var(--line)", color: "var(--ink-dim)"
              }}>{s}</span>
              )}
            </div>
          </div>
          <button className="modal-close" onClick={onClose}>Close ✕</button>
        </div>
        <div className="modal-body">
          <div className="modal-section">
            <h4>Tagline</h4>
            <p>{dd.tagline}</p>
          </div>
          <div className="modal-section">
            <h4>Problem</h4>
            <p>{dd.problem}</p>
          </div>
          <div className="modal-section">
            <h4>What I did</h4>
            <ul>
              {dd.actions.map((a, i) => <li key={i}>{a}</li>)}
            </ul>
          </div>
          <div className="modal-section">
            <h4>Impact</h4>
            <div className="modal-kpis">
              {dd.impact.map((k, i) =>
              <div className="modal-kpi" key={i}>
                  <div className="num">{k.num}</div>
                  <div className="lbl">{k.lbl}</div>
                </div>
              )}
            </div>
          </div>
          <div className="modal-section">
            <h4>What I'd take into the next role</h4>
            <p>{dd.learnings}</p>
          </div>
        </div>
      </div>
    </div>);

}

Object.assign(window, { Agent, CaseModal });