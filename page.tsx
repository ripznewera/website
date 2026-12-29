"use client";

import { useState } from "react";

type Health = { status?: boolean; service?: string; version?: string; uptime?: number };

export default function Home() {
  const [apiKey, setApiKey] = useState("");
  const [health, setHealth] = useState<Health | null>(null);
  const [result, setResult] = useState("");
  const [busy, setBusy] = useState(false);

  async function checkHealth() {
    setBusy(true); setResult("");
    try {
      const r = await fetch("/api/health");
      const data = await r.json();
      setHealth(data);
      setResult(JSON.stringify(data, null, 2));
    } catch (e) { setResult(String(e)); }
    finally { setBusy(false); }
  }

  async function checkInfo() {
    if (!apiKey.trim()) { setResult("masukkan API key terlebih dahulu."); return; }
    setBusy(true); setResult("");
    try {
      const r = await fetch("/api/v1/info", { headers: { "x-api-key": apiKey.trim() } });
      const data = await r.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (e) { setResult(String(e)); }
    finally { setBusy(false); }
  }

  return (
    <main className="shell">
      <nav className="nav"><a className="brand" href="/">RIFLY<span>API</span></a><a href="#docs">documentation</a></nav>
      <section className="hero">
        <div className="eyebrow"><i /> INDEPENDENT REST API</div>
        <h1>build something<br/><em>with RIFLY.</em></h1>
        <p className="lead">one API. your infrastructure. your rules.</p>
        <div className="actions"><button onClick={checkHealth} disabled={busy}>{busy ? "checking..." : "check API status"}</button><a className="secondary" href="#docs">view endpoints ↘</a></div>
        <div className="statusline">{health?.status ? <><b className="online"/> API reachable · {health.version}</> : <><b className="offline"/> status not checked</>}</div>
      </section>
      <section className="panel" id="console">
        <div className="panelhead"><div><small>DEVELOPER CONSOLE</small><h2>test your API key</h2></div><span>01 / CONSOLE</span></div>
        <label htmlFor="key">RIFLY API KEY</label>
        <input id="key" type="password" placeholder="rfly_..." value={apiKey} onChange={e=>setApiKey(e.target.value)} autoComplete="off"/>
        <div className="actions"><button onClick={checkInfo} disabled={busy}>verify key</button><button className="ghost" onClick={()=>{setApiKey("");setResult("");}}>clear</button></div>
        <pre>{result || "response will appear here..."}</pre>
        <p className="hint">key hanya dipakai di sesi browser ini dan tidak disimpan ke server dashboard.</p>
      </section>
      <section className="docs" id="docs">
        <div className="panelhead"><div><small>QUICK REFERENCE</small><h2>API endpoints</h2></div><span>02 / DOCS</span></div>
        <div className="endpoint"><b>GET</b><code>/api/health</code><span>public · service status</span></div>
        <div className="endpoint"><b className="auth">GET</b><code>/api/v1/info</code><span>API key · service information</span></div>
        <div className="endpoint"><b className="auth">GET</b><code>/api/v1/stats</code><span>API key · usage statistics</span></div>
        <div className="endpoint"><b className="post">POST</b><code>/api/v1/tools/base64/encode</code><span>API key · encode text</span></div>
        <div className="endpoint"><b className="post">POST</b><code>/api/v1/tools/base64/decode</code><span>API key · decode text</span></div>
        <div className="endpoint"><b className="post">POST</b><code>/api/v1/tools/hash</code><span>API key · SHA / MD5 hash</span></div>
        <div className="endpoint"><b className="auth">GET</b><code>/api/v1/tools/uuid</code><span>API key · generate UUID</span></div>
        <div className="codebox"><small>EXAMPLE REQUEST</small><pre>{`fetch("/api/v1/tools/hash", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-api-key": "YOUR_RIFLY_KEY"
  },
  body: JSON.stringify({
    text: "hello",
    algorithm: "sha256"
  })
})`}</pre></div>
      </section>
      <footer><b>RIFLY API</b><span>independent infrastructure · v1.0.0</span></footer>
    </main>
  );
}
