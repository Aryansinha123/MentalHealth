"use client";

import { useState, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

  :root {
    --bg: #0e0f11;
    --surface: #16181c;
    --surface2: #1d2026;
    --border: rgba(255,255,255,0.07);
    --text: #e8e9ec;
    --muted: #5c6270;
    --accent: #c8f55a;
    --red: #ff5e5e;
    --yellow: #f5c842;
    --green: #5af5a0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  .root {
    min-height: 100vh;
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 60px 20px 80px;
    position: relative;
    overflow: hidden;
  }

  .root::before {
    content: '';
    position: fixed;
    top: -200px;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(200,245,90,0.06) 0%, transparent 70%);
    pointer-events: none;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(200,245,90,0.08);
    border: 1px solid rgba(200,245,90,0.2);
    color: var(--accent);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 5px 14px;
    border-radius: 100px;
    margin-bottom: 24px;
  }

  .badge-dot {
    width: 6px;
    height: 6px;
    background: var(--accent);
    border-radius: 50%;
    animation: pulse-dot 2s ease-in-out infinite;
  }

  @keyframes pulse-dot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.7); }
  }

  h1 {
    font-family: 'DM Serif Display', serif;
    font-size: clamp(2.2rem, 5vw, 3.2rem);
    font-weight: 400;
    line-height: 1.1;
    text-align: center;
    margin-bottom: 12px;
    letter-spacing: -0.02em;
  }

  h1 em {
    font-style: italic;
    color: var(--accent);
  }

  /* TABS */
  .tabs-container {
    display: flex;
    gap: 8px;
    background: var(--surface2);
    padding: 6px;
    border-radius: 100px;
    margin-bottom: 32px;
    border: 1px solid var(--border);
    position: relative;
    z-index: 10;
  }

  .tab-btn {
    background: transparent;
    color: var(--muted);
    border: none;
    padding: 10px 24px;
    border-radius: 100px;
    font-size: 13px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .tab-btn:hover {
    color: var(--text);
  }

  .tab-btn.active {
    background: var(--surface);
    color: var(--text);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    border: 1px solid var(--border);
  }

  /* CARD & CONTENT */
  .content-area {
    width: 100%;
    max-width: 580px;
    position: relative;
    z-index: 10;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 32px;
    width: 100%;
    position: relative;
    animation: fade-in-up 0.4s ease forwards;
  }

  @keyframes fade-in-up {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .textarea-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 12px;
    display: block;
  }

  textarea {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 300;
    line-height: 1.7;
    resize: none;
    outline: none;
    transition: border-color 0.2s;
    min-height: 160px;
  }

  textarea::placeholder { color: var(--muted); }

  textarea:focus {
    border-color: rgba(200,245,90,0.3);
    box-shadow: 0 0 0 3px rgba(200,245,90,0.05);
  }

  .char-count {
    text-align: right;
    font-size: 12px;
    color: var(--muted);
    margin-top: 8px;
  }

  .btn {
    width: 100%;
    margin-top: 20px;
    background: var(--accent);
    color: #0e0f11;
    border: none;
    border-radius: 12px;
    padding: 15px 24px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.04em;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
  }

  .btn:hover:not(:disabled) {
    background: #d6ff6e;
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(200,245,90,0.2);
  }

  .btn:active:not(:disabled) { transform: translateY(0); }

  .btn:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(0,0,0,0.3);
    border-top-color: #0e0f11;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  @keyframes spin { to { transform: rotate(360deg); } }

  .result-card {
    margin-top: 24px;
    width: 100%;
    animation: slide-up 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  @keyframes slide-up {
    from { opacity: 0; transform: translateY(16px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .risk-header {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 20px 20px 0 0;
    padding: 24px 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: none;
  }

  .risk-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 4px;
  }

  .risk-level {
    font-family: 'DM Serif Display', serif;
    font-size: 2rem;
    font-weight: 400;
  }

  .risk-badge {
    padding: 8px 18px;
    border-radius: 100px;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .risk-high, .risk-critical { color: var(--red); }
  .risk-moderate { color: var(--yellow); }
  .risk-low { color: var(--green); }

  .badge-high, .badge-critical { background: rgba(255,94,94,0.12); color: var(--red); border: 1px solid rgba(255,94,94,0.25); }
  .badge-moderate { background: rgba(245,200,66,0.12); color: var(--yellow); border: 1px solid rgba(245,200,66,0.25); }
  .badge-low { background: rgba(90,245,160,0.12); color: var(--green); border: 1px solid rgba(90,245,160,0.25); }

  .scores-section {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 0 0 20px 20px;
    padding: 8px 24px 24px;
    border-top: 1px solid var(--border);
  }

  .divider {
    height: 1px;
    background: var(--border);
    margin-bottom: 20px;
  }

  .score-row {
    padding: 10px 0;
    animation: fade-in 0.3s ease both;
  }

  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .score-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 7px;
  }

  .score-name {
    font-size: 13px;
    font-weight: 400;
    color: var(--text);
    text-transform: capitalize;
    letter-spacing: 0.01em;
  }

  .score-value {
    font-size: 13px;
    font-weight: 500;
    color: var(--muted);
    font-variant-numeric: tabular-nums;
  }

  .track {
    height: 4px;
    background: var(--surface2);
    border-radius: 100px;
    overflow: hidden;
  }

  .fill {
    height: 100%;
    border-radius: 100px;
    transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .fill-high { background: var(--red); }
  .fill-moderate { background: var(--yellow); }
  .fill-low { background: var(--green); }
  .fill-default { background: var(--accent); }

  /* HISTORY STYLES */
  .history-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  
  .history-item {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 20px;
    transition: transform 0.2s, background 0.2s;
  }

  .history-item:hover {
    background: var(--surface2);
    transform: translateY(-2px);
  }

  .history-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
  }

  .history-date {
    font-size: 12px;
    color: var(--muted);
    font-weight: 500;
  }

  .history-text {
    font-size: 14px;
    color: var(--text);
    font-style: italic;
    opacity: 0.9;
    line-height: 1.5;
  }

  .empty-state {
    text-align: center;
    padding: 40px 20px;
    color: var(--muted);
    font-size: 14px;
  }

  /* RESOURCES STYLES */
  .resource-grid {
    display: grid;
    gap: 16px;
  }

  .resource-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .resource-title {
    font-size: 16px;
    font-weight: 500;
    color: var(--text);
  }

  .resource-desc {
    font-size: 13px;
    color: var(--muted);
    line-height: 1.5;
  }

  .resource-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--accent);
    font-size: 13px;
    font-weight: 500;
    text-decoration: none;
    margin-top: 8px;
    transition: color 0.2s;
  }

  .resource-link:hover {
    color: #d6ff6e;
  }

  .disclaimer {
    margin-top: 32px;
    text-align: center;
    font-size: 12px;
    color: var(--muted);
    max-width: 420px;
    line-height: 1.6;
    position: relative;
    z-index: 10;
  }
`;

function getScoreColor(value) {
  if (value >= 0.7) return "fill-high";
  if (value >= 0.4) return "fill-moderate";
  return "fill-low";
}

function getRiskClass(level) {
  if (!level) return "";
  const l = level.toLowerCase();
  if (l === "high" || l === "critical") return "risk-high";
  if (l === "moderate") return "risk-moderate";
  return "risk-low";
}

function getBadgeClass(level) {
  if (!level) return "";
  const l = level.toLowerCase();
  if (l === "high" || l === "critical") return "badge-high";
  if (l === "moderate") return "badge-moderate";
  return "badge-low";
}

export default function Home() {
  const [activeTab, setActiveTab] = useState("assessment");
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("mental_health_history");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  const saveToHistory = (res, currentText) => {
    const newEntry = {
      id: Date.now(),
      date: new Date().toLocaleDateString(undefined, { 
        month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' 
      }),
      text: currentText.length > 80 ? currentText.substring(0, 80) + "..." : currentText,
      risk_level: res.risk_level,
      scores: res.scores
    };
    const updated = [newEntry, ...history].slice(0, 50);
    setHistory(updated);
    localStorage.setItem("mental_health_history", JSON.stringify(updated));
  };

  const analyzeText = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = await response.json();
      setResult(data);
      saveToHistory(data, text);
    } catch (error) {
      console.error("Error:", error);
    }
    setLoading(false);
  };

  return (
    <>
      <style>{styles}</style>
      <main className="root">
        <div className="badge">
          <span className="badge-dot" />
          AI-Powered Insights
        </div>

        <h1>
          Mental Health<br />
          <em>Dashboard</em>
        </h1>

        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === "assessment" ? "active" : ""}`}
            onClick={() => setActiveTab("assessment")}
          >
            Assessment
          </button>
          <button 
            className={`tab-btn ${activeTab === "history" ? "active" : ""}`}
            onClick={() => setActiveTab("history")}
          >
            History 
            {history.length > 0 && ` (${history.length})`}
          </button>
          <button 
            className={`tab-btn ${activeTab === "resources" ? "active" : ""}`}
            onClick={() => setActiveTab("resources")}
          >
            Resources
          </button>
        </div>

        <div className="content-area">
          {activeTab === "assessment" && (
            <>
              <div className="card">
                <label className="textarea-label">Your Thoughts</label>
                <textarea
                  rows={6}
                  placeholder="Write freely about how you're feeling, what's on your mind, or any thoughts you'd like to share…"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <div className="char-count">{text.length} characters</div>
                <button
                  className="btn"
                  onClick={analyzeText}
                  disabled={loading || !text.trim()}
                >
                  {loading ? (
                    <>
                      <span className="spinner" />
                      Analyzing…
                    </>
                  ) : (
                    <>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5"/>
                        <path d="M5 8h6M8 5v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                      Run Analysis
                    </>
                  )}
                </button>
              </div>

              {result && (
                <div className="result-card">
                  <div className="risk-header">
                    <div>
                      <div className="risk-label">Overall Risk Level</div>
                      <div className={`risk-level ${getRiskClass(result.risk_level)}`}>
                        {result.risk_level}
                      </div>
                    </div>
                    <div className={`risk-badge ${getBadgeClass(result.risk_level)}`}>
                      {result.risk_level} Risk
                    </div>
                  </div>

                  <div className="scores-section">
                    <div className="divider" />
                    {Object.entries(result.scores).map(([key, value], i) => (
                      <div
                        key={key}
                        className="score-row"
                        style={{ animationDelay: `${i * 60}ms` }}
                      >
                        <div className="score-meta">
                          <span className="score-name">{key}</span>
                          <span className="score-value">{(value * 100).toFixed(1)}%</span>
                        </div>
                        <div className="track">
                          <div
                            className={`fill ${getScoreColor(value)}`}
                            style={{ width: `${(value * 100).toFixed(1)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "history" && (
            <div className="history-list">
              {history.length === 0 ? (
                <div className="card empty-state">
                  No previous assessments found. Run an analysis to see it here!
                </div>
              ) : (
                history.map((item) => (
                  <div key={item.id} className="history-item">
                    <div className="history-meta">
                      <span className="history-date">{item.date}</span>
                      <span className={`risk-badge ${getBadgeClass(item.risk_level)}`} style={{ fontSize: "10px", padding: "4px 10px" }}>
                        {item.risk_level} Risk
                      </span>
                    </div>
                    <div className="history-text">"{item.text}"</div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === "resources" && (
            <div className="resource-grid">
              <div className="resource-card">
                <h3 className="resource-title">National Suicide Prevention Lifeline</h3>
                <p className="resource-desc">
                  Free, confidential support for people in distress, prevention and crisis resources for you or your loved ones.
                </p>
                <a href="tel:988" className="resource-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  Call or Text 988
                </a>
              </div>
              
              <div className="resource-card">
                <h3 className="resource-title">Crisis Text Line</h3>
                <p className="resource-desc">
                  Text from anywhere in the US, anytime, about any type of crisis. A live, trained Crisis Counselor receives the text and responds.
                </p>
                <a href="sms:741741" className="resource-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  Text HOME to 741741
                </a>
              </div>

              <div className="resource-card">
                <h3 className="resource-title">The Trevor Project</h3>
                <p className="resource-desc">
                  Information & support to LGBTQ  young people 24/7, all year round.
                </p>
                <a href="tel:1-866-488-7386" className="resource-link">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  Call 1-866-488-7386
                </a>
              </div>
            </div>
          )}
        </div>

        <p className="disclaimer">
          This tool is not a substitute for professional mental health evaluation.
          If you're in distress, please reach out to a qualified healthcare provider.
        </p>
      </main>
    </>
  );
}