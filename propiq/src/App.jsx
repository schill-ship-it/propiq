
import { useState, useEffect, useRef } from "react";

// ─── THEME CONSTANTS ─────────────────────────────────────
const T = {
  navy: "#080D1A", navy2: "#0E1525", navy3: "#162035", navy4: "#1E2D47",
  gold: "#C9A84C", goldLight: "#E8C96A", goldDim: "rgba(201,168,76,0.12)",
  goldBorder: "rgba(201,168,76,0.28)", white: "#F0EDE8",
  muted: "#7A8BA6", text: "#C8D4E8",
  green: "#2ECC8F", red: "#E85D5D", amber: "#F0A832",
};
const css = {
  card: { background: T.navy2, border: `1px solid rgba(255,255,255,0.06)`, borderRadius: 12, padding: 24, transition: "border-color 0.2s" },
  cardGold: { background: `linear-gradient(135deg,${T.navy2},${T.navy3})`, border: `1px solid ${T.goldBorder}`, borderRadius: 12, padding: 24 },
  label: { fontSize: 11, color: T.muted, textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: 6, display: "block" },
  input: { width: "100%", background: T.navy3, border: `1px solid rgba(255,255,255,0.08)`, borderRadius: 7, padding: "11px 14px", color: T.white, fontSize: 14, fontFamily: "DM Sans, sans-serif", outline: "none" },
  btnGold: { background: `linear-gradient(135deg,${T.gold},#8B6914)`, color: T.navy, fontWeight: 700, border: "none", borderRadius: 7, padding: "11px 20px", cursor: "pointer", fontSize: 14, fontFamily: "DM Sans, sans-serif" },
  btnOutline: { background: "transparent", border: `1px solid ${T.goldBorder}`, color: T.gold, borderRadius: 7, padding: "10px 18px", cursor: "pointer", fontSize: 13, fontFamily: "DM Sans, sans-serif" },
};
const riskLabels = ["","Sehr sicher","Sicher","Moderat","Mutig","Sehr mutig"];
const fmt = (n) => new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);

// ─── ONBOARDING ──────────────────────────────────────────
function Onboarding({ onDone }) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(""); const [equity, setEquity] = useState(80000);
  const [budget, setBudget] = useState(1200); const [goal, setGoal] = useState("");
  const [horizon, setHorizon] = useState(10); const [risk, setRisk] = useState(3);
  const [tax, setTax] = useState("III");
  const goals = ["🏖️ Altersvorsorge","💰 Monatl. Cashflow","📈 Wertsteigerung","🏗️ Vermögensaufbau"];

  const finish = () => onDone({ name: name||"Investor", equity, budget, goal: goal||goals[0], horizon, risk, tax, isPro: false });

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(8,13,26,0.97)", zIndex:500, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)" }}>
      <div style={{ ...css.cardGold, width: 500, maxWidth: "95vw" }}>
        {/* Step dots */}
        <div style={{ display:"flex", gap:6, marginBottom:28 }}>
          {[1,2,3].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background: i<=step ? T.gold : "rgba(255,255,255,0.1)" }}/>)}
        </div>

        {step===1 && <>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, color:T.white, fontWeight:600, marginBottom:6 }}>Willkommen bei PropIQ</div>
          <div style={{ color:T.muted, fontSize:14, marginBottom:24 }}>Deine persönliche Immobilien-Investment-Plattform.</div>
          <label style={css.label}>Dein Name</label>
          <input style={{...css.input,marginBottom:16}} placeholder="z.B. Max Müller" value={name} onChange={e=>setName(e.target.value)}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
            <div><label style={css.label}>Eigenkapital (€)</label><input style={css.input} type="number" value={equity} onChange={e=>setEquity(+e.target.value)}/></div>
            <div><label style={css.label}>Monatl. Budget (€)</label><input style={css.input} type="number" value={budget} onChange={e=>setBudget(+e.target.value)}/></div>
          </div>
          <button style={{...css.btnGold,width:"100%",padding:"13px",marginTop:20,fontSize:15}} onClick={()=>setStep(2)}>Weiter →</button>
        </>}

        {step===2 && <>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, color:T.white, fontWeight:600, marginBottom:6 }}>Dein Investmentziel</div>
          <div style={{ color:T.muted, fontSize:14, marginBottom:20 }}>Was ist deine Hauptmotivation?</div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:20 }}>
            {goals.map(g=><div key={g} onClick={()=>setGoal(g)} style={{ padding:"8px 16px", borderRadius:20, border:`1px solid ${goal===g?T.gold:"rgba(255,255,255,0.1)"}`, background: goal===g?T.goldDim:"transparent", color:goal===g?T.gold:T.muted, cursor:"pointer", fontSize:13 }}>{g}</div>)}
          </div>
          <label style={css.label}>Anlagehorizont: {horizon} Jahre</label>
          <input type="range" min="3" max="30" value={horizon} onChange={e=>setHorizon(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:T.muted }}>
            <span>3 Jahre</span><span>30 Jahre</span>
          </div>
          <button style={{...css.btnGold,width:"100%",padding:"13px",marginTop:24,fontSize:15}} onClick={()=>setStep(3)}>Weiter →</button>
        </>}

        {step===3 && <>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, color:T.white, fontWeight:600, marginBottom:6 }}>Risiko & Steuer</div>
          <div style={{ color:T.muted, fontSize:14, marginBottom:20 }}>Für deinen personalisierten PropIQ-Score.</div>
          <label style={css.label}>Risikobereitschaft: {riskLabels[risk]}</label>
          <input type="range" min="1" max="5" value={risk} onChange={e=>setRisk(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:T.muted, marginBottom:20 }}>
            <span>Sehr sicher</span><span>Sehr mutig</span>
          </div>
          <label style={css.label}>Steuerklasse</label>
          <select style={{...css.input,marginBottom:0}} value={tax} onChange={e=>setTax(e.target.value)}>
            {["I","II","III","IV","V"].map(t=><option key={t} value={t}>Steuerklasse {t}</option>)}
          </select>
          <button style={{...css.btnGold,width:"100%",padding:"13px",marginTop:24,fontSize:15}} onClick={finish}>Profil erstellen 🏠</button>
        </>}
      </div>
    </div>
  );
}

// ─── SCORE RING ───────────────────────────────────────────
function ScoreRing({ score, color }) {
  const r = 54, circ = 2*Math.PI*r, dash = circ-(score/100)*circ;
  return (
    <div style={{ position:"relative", width:140, height:140 }}>
      <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform:"rotate(-90deg)" }}>
        <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10"/>
        <circle cx="70" cy="70" r={r} fill="none" stroke={color} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={dash} strokeLinecap="round"/>
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:40, fontWeight:700, color, lineHeight:1 }}>{score}</div>
        <div style={{ fontSize:11, color:T.muted, marginTop:2 }}>PropIQ Score</div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────
function Dashboard({ profile }) {
  const strat = profile.risk<=2 ? "Sicherheitsstrategie · Wohnimmobilien A-Städte" : profile.risk===3 ? "Cashflow-Strategie · B-Städte & Randlagen" : "Wachstumsstrategie · Entwicklungspotenzial";
  const kaufkraft = profile.equity * 5;
  const bars = [35,42,55,48,60,72,65,78,70,82,88,94];
  return (
    <div>
      <div style={{ marginBottom:28 }}>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:34, color:T.white, fontWeight:600 }}>Guten Tag, {profile.name} <span style={{ color:T.gold }}>·</span></div>
        <div style={{ color:T.muted, fontSize:14, marginTop:4 }}>Deine Strategie: <span style={{ color:T.goldLight }}>{strat}</span></div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:24 }}>
        {[
          { label:"Eigenkapital", val:fmt(profile.equity), color:T.gold },
          { label:"Monatl. Budget", val:fmt(profile.budget), color:T.white },
          { label:"Kaufkraft ca.", val:fmt(kaufkraft), color:T.green },
          { label:"Anlagehorizont", val:`${profile.horizon} J.`, color:T.white },
        ].map((s,i)=>(
          <div key={i} style={css.card}>
            <div style={css.label}>{s.label}</div>
            <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, fontWeight:600, color:s.color }}>{s.val}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20, marginBottom:24 }}>
        <div style={css.card}>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:16 }}>Dein Investor-Profil</div>
          {[["Ziel",profile.goal],["Risikobereitschaft",`${riskLabels[profile.risk]} (${profile.risk}/5)`],["Steuerklasse",profile.tax],["Empf. Objektgröße","2–3 Zi · 55–80m²"]].map(([l,v])=>(
            <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"9px 0", borderBottom:`1px solid rgba(255,255,255,0.04)`, fontSize:13 }}>
              <span style={{ color:T.muted }}>{l}</span>
              <span style={{ color:T.white, fontWeight:500 }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={css.card}>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:16 }}>Marktübersicht 2025</div>
          <div style={{ display:"flex", gap:20, marginBottom:16 }}>
            {[["Ø Rendite B-Städte","4,8 %",T.green],["Kaufpreisfaktor","21,3×",T.white],["Zinsniveau","3,7 %",T.amber]].map(([l,v,c])=>(
              <div key={l}><div style={css.label}>{l}</div><div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, color:c, fontWeight:600 }}>{v}</div></div>
            ))}
          </div>
          <div style={{ display:"flex", alignItems:"flex-end", gap:4, height:54 }}>
            {bars.map((h,i)=><div key={i} style={{ flex:1, background:`linear-gradient(180deg,${T.gold},rgba(201,168,76,0.15))`, borderRadius:"3px 3px 0 0", height:`${h}%`, minHeight:3 }}/>)}
          </div>
          <div style={{ fontSize:11, color:T.muted, marginTop:6 }}>Preisindex Wohnimmobilien 2024 → 2025</div>
        </div>
      </div>
    </div>
  );
}

// ─── ANALYZER ─────────────────────────────────────────────
// ─── LEAD CARD ────────────────────────────────────────────────
// Zentrale Kontakt-Komponente. Für Produktion: EmailJS oder
// eigenes Backend unter /api/leads einbinden (siehe Kommentar).
function LeadCard({ objektInfo, typ }) {
  const [nameVal, setNameVal] = useState("");
  const [email, setEmail]     = useState("");
  const [tel, setTel]         = useState("");
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email) return;
    setLoading(true);
    // ── PRODUKTION: hier einkommentieren ──────────────────────
    // await fetch("/api/leads", { method:"POST",
    //   headers:{"Content-Type":"application/json"},
    //   body: JSON.stringify({ nameVal, email, tel, objektInfo, typ })
    // });
    // ─────────────────────────────────────────────────────────
    await new Promise(r => setTimeout(r, 700)); // Demo
    setLoading(false);
    setSent(true);
  };

  const isFinanz = typ === "Finanzierungsberater";
  return (
    <div style={{ background:`linear-gradient(135deg,${T.navy3},${T.navy4})`, border:`1px solid ${T.goldBorder}`, borderRadius:12, padding:22, position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-40, right:-40, width:180, height:180, background:`radial-gradient(circle,rgba(201,168,76,0.07),transparent 70%)`, pointerEvents:"none" }}/>
      {!sent ? (
        <>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:18, color:T.white, fontWeight:600, marginBottom:4 }}>
            {isFinanz ? "🏦 Finanzierung anfragen" : "📞 Makler kontaktieren"}
          </div>
          <div style={{ fontSize:12, color:T.muted, marginBottom:10, lineHeight:1.5 }}>
            {isFinanz
              ? "Ein unabhängiger Finanzierungsberater (Interhyp-Partner / Dr. Klein) aus unserem Netzwerk meldet sich — kostenlos & unverbindlich."
              : "Ein geprüfter Makler aus unserem Netzwerk nimmt Kontakt auf. Du entscheidest ob du weitermachst."}
          </div>
          <div style={{ fontSize:11, color:T.gold, marginBottom:14, padding:"7px 12px", background:T.goldDim, borderRadius:6, lineHeight:1.6 }}>
            📬 Anfragen gehen an: <b>propiq-leads@deine-domain.de</b><br/>
            <span style={{color:T.muted}}>Produktion: direkte API-Integration Interhyp / Dr. Klein</span>
          </div>
          <input style={{...css.input, marginBottom:8}} placeholder="Dein Name" value={nameVal} onChange={e=>setNameVal(e.target.value)}/>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:12 }}>
            <input style={css.input} placeholder="E-Mail *" type="email" value={email} onChange={e=>setEmail(e.target.value)}/>
            <input style={css.input} placeholder="Telefon (optional)" value={tel} onChange={e=>setTel(e.target.value)}/>
          </div>
          {objektInfo && <div style={{ fontSize:11, color:T.muted, marginBottom:10 }}>Objekt: {objektInfo}</div>}
          <button style={{...css.btnGold, width:"100%", padding:11, opacity:loading?0.7:1}} onClick={submit} disabled={loading}>
            {loading ? "Wird gesendet…" : "Kostenlos anfragen →"}
          </button>
          <div style={{ fontSize:10, color:T.muted, marginTop:8, textAlign:"center" }}>DSGVO-konform · Keine Weitergabe an Dritte ohne Zustimmung</div>
        </>
      ) : (
        <div style={{ textAlign:"center", padding:"16px 0" }}>
          <div style={{ fontSize:32, marginBottom:8 }}>✓</div>
          <div style={{ color:T.green, fontWeight:600, fontSize:15, marginBottom:6 }}>Anfrage gesendet!</div>
          <div style={{ fontSize:13, color:T.muted, lineHeight:1.6 }}>
            Ein {typ} meldet sich <b style={{color:T.white}}>innerhalb von 2 Stunden</b>.<br/>
            Schau auch in deinen Spam-Ordner.
          </div>
        </div>
      )}
    </div>
  );
}

function Analyzer({ profile, prefill, onSave }) {
  const [price,setPrice]     = useState(prefill?.price||320000);
  const [sqm,setSqm]         = useState(prefill?.sqm||68);
  const [rent,setRent]       = useState(prefill?.rent||980);
  const [year,setYear]       = useState(prefill?.year||1998);
  const [lage,setLage]       = useState("B-Stadt");
  const [cond,setCond]       = useState(prefill?.condition||"Gut");
  const [eq,setEq]           = useState(profile.equity);
  const [result,setResult]   = useState(null);
  // Finanzierung anpassbar
  const [zinsSatz,setZinsSatz] = useState(3.7);
  const [tilgSatz,setTilgSatz] = useState(2.0);
  const [nkPct,setNkPct]       = useState(10);
  // Steuersatz aus Profil
  const taxRates = {"I":0.33,"II":0.33,"III":0.42,"IV":0.33,"V":0.42};
  const taxRate  = taxRates[profile.tax] || 0.33;
  const taxLabel = profile.tax || "I";

  const analyze = () => {
    const rentYear = rent * 12;
    const gross    = (rentYear / price * 100).toFixed(2);
    const nk       = price * (nkPct / 100);
    const total    = price + nk;
    const fk       = Math.max(total - eq, 0);
    const zinsen   = fk * (zinsSatz / 100);
    const til      = fk * (tilgSatz / 100);
    const rate     = (zinsen + til) / 12;
    const verw     = rent * 0.05;
    const inst     = sqm * 1.0 / 12;
    const net      = rent - verw - inst;
    const cf       = net - rate;
    const netR     = ((net * 12 - zinsen) / total * 100).toFixed(2);
    const fak      = (price / rentYear).toFixed(1);
    const be       = cf > 0 ? Math.round(eq / (cf * 12)) : 99;
    // AfA §7 EStG
    const isNeubau     = year >= 2023;
    const afaRate      = isNeubau ? 0.03 : 0.02;
    const gebaeudewert = price * 0.80;
    const afaJahr      = gebaeudewert * afaRate;
    const afaMonat     = afaJahr / 12;
    // Steuerersparnis
    const absetzJahr      = zinsen + afaJahr + (verw * 12) + (inst * 12);
    const steuerErsparnis = absetzJahr * taxRate;
    const steuerMonat     = steuerErsparnis / 12;
    const cfNachSteuer    = cf + steuerMonat;
    // PropIQ Score
    const lS    = lage.includes("A") ? 85 : lage.includes("B") ? 72 : lage.includes("C") ? 55 : 45;
    const rS    = Math.min(100, Math.max(0, (+gross - 2) / 6 * 100));
    const fS    = Math.min(100, Math.max(0, (35 - +fak) / 20 * 100));
    const pM    = Math.min(100, 50 + (cf > 0 ? 30 : 0) + (profile.risk >= 3 ? 20 : 0));
    const score = Math.round(rS * 0.4 + fS * 0.25 + lS * 0.2 + pM * 0.15);

    setResult({
      price, rent, sqm, year, lage, gross, netR, fak, cf, cfNachSteuer,
      rate, be, nk, fk, verw, inst, score, total, eq,
      afaJahr, afaMonat, steuerErsparnis, steuerMonat, absetzJahr,
      taxRate, taxLabel, zinsSatz, tilgSatz, isNeubau, gebaeudewert
    });
  };

  const ampel = result
    ? (result.score >= 70 ? {c:T.green, t:"KAUFEN"} : result.score >= 45 ? {c:T.amber, t:"PRÜFEN"} : {c:T.red, t:"MEIDEN"})
    : null;

  return (
    <div>
    {prefill && (
      <div style={{ background:"rgba(46,204,143,0.08)", border:"1px solid rgba(46,204,143,0.25)", borderRadius:10, padding:"12px 20px", marginBottom:20, display:"flex", alignItems:"center", gap:12 }}>
        <span style={{ fontSize:18 }}>⊕</span>
        <span style={{ fontSize:13, color:T.text }}>Objekt aus Suche: <b style={{color:T.white}}>{prefill.title}</b> · Daten vorausgefüllt</span>
      </div>
    )}
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
      <div style={css.card}>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:20 }}>Objekt eingeben</div>
        {[
          [["Kaufpreis (€)",price,setPrice,"number"],["Wohnfläche (m²)",sqm,setSqm,"number"]],
          [["Kaltmiete/Monat (€)",rent,setRent,"number"],["Baujahr",year,setYear,"number"]],
        ].map((row,ri)=>(
          <div key={ri} style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
            {row.map(([l,v,sv,t])=><div key={l}><label style={css.label}>{l}</label><input style={css.input} type={t} value={v} onChange={e=>sv(+e.target.value)}/></div>)}
          </div>
        ))}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
          <div><label style={css.label}>Lage</label>
            <select style={css.input} value={lage} onChange={e=>setLage(e.target.value)}>
              {["A-Stadt (München…)","B-Stadt (Leipzig…)","C-Stadt","Randlage"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
          <div><label style={css.label}>Zustand</label>
            <select style={css.input} value={cond} onChange={e=>setCond(e.target.value)}>
              {["Neubau","Gut","Renovierungsbedarf","Sanierungsprojekt"].map(o=><option key={o}>{o}</option>)}
            </select>
          </div>
        </div>
        <label style={css.label}>Eigenkapital-Einsatz (€)</label>
        <input style={{...css.input,marginBottom:16}} type="number" value={eq} onChange={e=>setEq(+e.target.value)}/>

        <div style={{ background:T.navy3, borderRadius:8, padding:"14px 16px", marginBottom:16, border:`1px solid rgba(255,255,255,0.06)` }}>
          <div style={{ fontSize:12, color:T.gold, fontWeight:700, textTransform:"uppercase", letterSpacing:"1px", marginBottom:12 }}>⚙️ Finanzierung anpassen</div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12 }}>
            <div>
              <label style={css.label}>Zinssatz: {zinsSatz.toFixed(1)} %</label>
              <input type="range" min="1.0" max="6.0" step="0.1" value={zinsSatz} onChange={e=>setZinsSatz(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:T.muted }}><span>1,0%</span><span>6,0%</span></div>
            </div>
            <div>
              <label style={css.label}>Tilgung: {tilgSatz.toFixed(1)} %</label>
              <input type="range" min="1.0" max="5.0" step="0.5" value={tilgSatz} onChange={e=>setTilgSatz(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:T.muted }}><span>1,0%</span><span>5,0%</span></div>
            </div>
          </div>
          <div>
            <label style={css.label}>Kaufnebenkosten: {nkPct} % <span style={{color:T.muted,fontWeight:400,textTransform:"none",letterSpacing:0}}>(Grunderwerbsteuer + Notar + Grundbuch)</span></label>
            <input type="range" min="7" max="15" step="0.5" value={nkPct} onChange={e=>setNkPct(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
            <div style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:T.muted }}><span>7% (Bayern)</span><span>15% (max.)</span></div>
          </div>
        </div>

        <button style={{...css.btnGold,width:"100%",padding:14,fontSize:15}} onClick={analyze}>▶ Jetzt analysieren</button>
      </div>

      <div>
        {!result && (
          <div style={{...css.card,textAlign:"center",padding:48,color:T.muted}}>
            <div style={{ fontSize:48, marginBottom:12 }}>◎</div>
            <div style={{ fontSize:16, color:T.text, marginBottom:6 }}>Noch kein Objekt analysiert</div>
            <div style={{ fontSize:13 }}>Füll das Formular aus und klicke Analysieren</div>
          </div>
        )}
        {result && ampel && (
          <div>
            <div style={{...css.cardGold,marginBottom:16}}>
              <div style={{ display:"flex", gap:24, alignItems:"center" }}>
                <ScoreRing score={result.score} color={ampel.c}/>
                <div>
                  <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:26, color:T.white, fontWeight:600, marginBottom:8 }}>{fmt(result.price)}</div>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    <div style={{ width:10, height:10, borderRadius:"50%", background:ampel.c }}/>
                    <div style={{ fontSize:16, fontWeight:700, color:ampel.c }}>{ampel.t}</div>
                  </div>
                  <div style={{ fontSize:13, color:T.muted, marginTop:6 }}>{result.sqm}m² · Bj. {result.year} · {result.lage}</div>
                </div>
              </div>
            </div>

            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
              <div style={css.card}>
                <div style={css.label}>Bruttomietrendite</div>
                <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, fontWeight:600, color:+result.gross>=4.5?T.green:T.amber }}>{result.gross} %</div>
                <div style={{ fontSize:11, color:T.muted, marginTop:4 }}>Richtwert: ≥ 4,5 %</div>
              </div>
              <div style={css.card}>
                <div style={css.label}>Nettomietrendite</div>
                <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, fontWeight:600, color:+result.netR>=3?T.green:T.gold }}>{result.netR} %</div>
                <div style={{ fontSize:11, color:T.muted, marginTop:4 }}>Nach Kosten & Zinsen</div>
              </div>
            </div>

            <div style={{...css.card,marginBottom:12}}>
              <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:18, color:T.white, fontWeight:600, marginBottom:12 }}>Cashflow-Simulation</div>
              {[
                ["Monatliche Mieteinnahme",fmt(result.rent),T.white],
                ["− Verwaltung & Rücklagen",`−${fmt(result.verw+result.inst)}`,T.red],
                [`− Kreditrate (${result.zinsSatz}% / ${result.tilgSatz}% Tilg.)`,`−${fmt(result.rate)}`,T.red],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", borderBottom:`1px solid rgba(255,255,255,0.04)`, fontSize:13 }}>
                  <span style={{ color:T.muted }}>{l}</span><span style={{ color:c, fontWeight:500 }}>{v}</span>
                </div>
              ))}
              <div style={{ display:"flex", justifyContent:"space-between", padding:"10px 0 6px", fontSize:14, fontWeight:700, borderBottom:`1px solid rgba(255,255,255,0.08)` }}>
                <span style={{ color:T.white }}>Cashflow vor Steuer</span>
                <span style={{ color:result.cf>=0?T.green:T.red, fontSize:19, fontFamily:"Cormorant Garamond,serif" }}>{result.cf>=0?"+":""}{fmt(result.cf)}/Mo</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", padding:"7px 0", fontSize:13 }}>
                <span style={{ color:T.muted }}>+ Steuerersparnis/Mo (Steuerkl. {result.taxLabel})</span>
                <span style={{ color:T.green, fontWeight:500 }}>+{fmt(result.steuerMonat)}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", padding:"10px 0 4px", fontSize:14, fontWeight:700 }}>
                <span style={{ color:T.gold }}>Cashflow nach Steuer</span>
                <span style={{ color:result.cfNachSteuer>=0?T.green:T.amber, fontSize:20, fontFamily:"Cormorant Garamond,serif" }}>{result.cfNachSteuer>=0?"+":""}{fmt(result.cfNachSteuer)}/Mo</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:T.muted, paddingTop:4 }}>
                <span>Kaufpreisfaktor: <b style={{ color:T.white }}>{result.fak}×</b></span>
                <span>Break-Even: <b style={{ color:T.white }}>{result.be>0?result.be+" J.":"Sofort positiv"}</b></span>
              </div>
            </div>

            {/* STEUER & AfA BLOCK */}
            <div style={{...css.card,marginBottom:12, borderColor:T.goldBorder}}>
              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
                <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:17, color:T.white, fontWeight:600 }}>Steuer & Abschreibung (AfA)</div>
                <span style={{ fontSize:10, background:T.goldDim, color:T.gold, padding:"2px 8px", borderRadius:10, fontWeight:700 }}>§ 7 EStG</span>
              </div>
              {[
                ["Gebäudewert (80% des Kaufpreises)",fmt(result.gebaeudewert),"Basis für AfA"],
                [`AfA-Satz (${result.isNeubau?"3% Neubau":"2% Altbau"})`,`${fmt(result.afaJahr)}/Jahr`,`${fmt(result.afaMonat)}/Mo`],
                ["Abzugsfähig gesamt/Jahr",fmt(result.absetzJahr),"Zinsen + AfA + Kosten"],
                [`Steuerersparnis (Steuerkl. ${result.taxLabel} · ~${Math.round(result.taxRate*100)}%)`,fmt(result.steuerErsparnis)+"/Jahr",fmt(result.steuerMonat)+"/Mo"],
              ].map(([l,v,s])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"7px 0", borderBottom:`1px solid rgba(255,255,255,0.04)`, fontSize:13 }}>
                  <div><span style={{ color:T.muted }}>{l}</span><div style={{ fontSize:11, color:T.muted, opacity:0.6 }}>{s}</div></div>
                  <span style={{ color:T.gold, fontWeight:600 }}>{v}</span>
                </div>
              ))}
              <div style={{ fontSize:11, color:T.muted, marginTop:8, lineHeight:1.6, padding:"8px 0", borderTop:`1px solid rgba(255,255,255,0.04)` }}>
                ⚠️ Dies ist eine vereinfachte Schätzung. Bitte lass dich von einem Steuerberater individuell beraten.
              </div>
            </div>

            {/* LEAD CARD */}
            <LeadCard objektInfo={`${fmt(result.price)} · ${result.sqm}m² · ${result.lage}`} typ="Finanzierungsberater" />
          </div>
        )}
      </div>
    </div>
    </div>
  );
}

// ─── COMPARE ──────────────────────────────────────────────
const demoProps = [
  {name:"Leipzig-Gohlis",price:280000,rent:950,sqm:65,year:2001,score:78,cf:120},
  {name:"Dresden-Neustadt",price:310000,rent:920,sqm:70,year:1995,score:62,cf:-45},
  {name:"Erfurt-Zentrum",price:220000,rent:780,sqm:58,year:2008,score:71,cf:85},
];

function Compare({ profile }) {
  return (
    <div>
      <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, color:T.white, fontWeight:600, marginBottom:4 }}>3 Objekte im Direktvergleich</div>
      <div style={{ fontSize:13, color:T.muted, marginBottom:20 }}>Basierend auf deinem Profil empfehlen wir Leipzig-Gohlis</div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16, marginBottom:24 }}>
        {demoProps.map((p,i)=>{
          const br=(p.rent*12/p.price*100).toFixed(1), fak=(p.price/(p.rent*12)).toFixed(1);
          const best=i===0;
          return (
            <div key={p.name} style={{ background:T.navy2, border:`1px solid ${best?T.goldBorder:"rgba(255,255,255,0.06)"}`, borderRadius:12, overflow:"hidden" }}>
              <div style={{ padding:16, background:T.navy3, borderBottom:`1px solid rgba(255,255,255,0.06)` }}>
                {best && <div style={{ fontSize:11, color:T.gold, fontWeight:700, letterSpacing:"1px", marginBottom:6 }}>⭐ BESTE WAHL</div>}
                <div style={{ fontSize:16, fontWeight:600, color:T.white }}>{p.name}</div>
                <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, color:T.gold, marginTop:4 }}>{fmt(p.price)}</div>
              </div>
              {[
                ["PropIQ Score", `${p.score}/100`, p.score>=70?T.green:p.score>=50?T.amber:T.red],
                ["Bruttomietrendite", `${br}%`, +br>=4.5?T.green:T.white],
                ["Kaufpreisfaktor", `${fak}×`, T.white],
                ["Monatl. Cashflow", `${p.cf>=0?"+":""}${fmt(p.cf)}`, p.cf>=0?T.green:T.red],
                ["Wohnfläche", `${p.sqm} m²`, T.white],
                ["Baujahr", p.year, T.white],
              ].map(([l,v,c])=>(
                <div key={l} style={{ display:"flex", justifyContent:"space-between", padding:"11px 16px", borderBottom:`1px solid rgba(255,255,255,0.04)`, fontSize:13 }}>
                  <span style={{ color:T.muted }}>{l}</span>
                  <span style={{ color:c, fontWeight:600 }}>{v}</span>
                </div>
              ))}
              <div style={{ padding:16 }}>
                <button style={{...best?css.btnGold:css.btnOutline, width:"100%", fontSize:13, padding:"10px"}} onClick={()=>alert("Berater-Anfrage für "+p.name+" gesendet!")}>
                  {best?"Berater anfragen →":"Details anfragen"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div style={css.card}>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:12 }}>◎ KI-Empfehlung</div>
        <div style={{ fontSize:14, color:T.muted, lineHeight:1.8 }}>
          Basierend auf deinem Profil (<b style={{ color:T.white }}>{profile.goal}</b>, Risikolevel {profile.risk}/5) empfehlen wir{" "}
          <b style={{ color:T.gold }}>Leipzig-Gohlis</b>: Beste Nettomietrendite, positiver Cashflow von +120€/Monat,
          und der Kaufpreisfaktor liegt unter dem Marktwert von 22×. Das Objekt passt optimal zu deiner Strategie.
        </div>
      </div>
    </div>
  );
}

// ─── COACH ────────────────────────────────────────────────
function Coach({ profile }) {
  const [msgs, setMsgs] = useState([{ role:"ai", text:`Hallo ${profile.name}! Ich bin dein PropIQ Coach. Ich kenne dein Profil (${fmt(profile.equity)} Eigenkapital, ${riskLabels[profile.risk]} Risikoprofil) und helfe dir bei allen Fragen rund um Immobilien-Investments. Was möchtest du wissen?` }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs]);

  const send = async (text) => {
    const msg = text || input.trim();
    if(!msg) return;
    setInput("");
    const newMsgs = [...msgs, { role:"user", text:msg }];
    setMsgs(newMsgs);
    setLoading(true);
    const newHist = [...history, { role:"user", content:msg }];
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:400,
          system:`Du bist PropIQ Coach, ein deutschsprachiger Immobilien-Investment-Experte. Nutzerprofil: Name: ${profile.name}, Eigenkapital: ${profile.equity}€, Budget: ${profile.budget}€/Monat, Ziel: ${profile.goal}, Risiko: ${riskLabels[profile.risk]}, Horizont: ${profile.horizon} Jahre. Antworte immer auf Basis dieses Profils. Sei konkret, zahlenbasiert und empfehle die nächste Handlung. Max 3-4 Sätze. Kein Markdown.`,
          messages: newHist,
        })
      });
      const data = await res.json();
      const reply = data.content?.[0]?.text || "Entschuldigung, versuche es erneut.";
      setHistory([...newHist, { role:"assistant", content:reply }]);
      setMsgs([...newMsgs, { role:"ai", text:reply }]);
    } catch {
      setMsgs([...newMsgs, { role:"ai", text:"Verbindungsfehler. Bitte versuche es erneut." }]);
    }
    setLoading(false);
  };

  const quickQ = ["Wie viel Eigenkapital brauche ich?","Was ist ein guter Kaufpreisfaktor?","Lohnt sich Leipzig 2025?","Wie läuft eine Finanzierung ab?"];

  return (
    <div style={{ maxWidth:760 }}>
      <div style={css.card}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20, paddingBottom:16, borderBottom:`1px solid rgba(255,255,255,0.06)` }}>
          <div style={{ width:40, height:40, borderRadius:"50%", background:T.goldDim, border:`1px solid ${T.goldBorder}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>◎</div>
          <div>
            <div style={{ fontSize:15, fontWeight:600, color:T.white }}>PropIQ Coach</div>
            <div style={{ fontSize:12, color:T.green }}>● Online · Powered by Claude AI</div>
          </div>
        </div>
        <div style={{ height:420, overflowY:"auto", display:"flex", flexDirection:"column", gap:12, paddingBottom:8 }}>
          {msgs.map((m,i)=>(
            <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
              <div style={{ maxWidth:"80%", padding:"12px 16px", borderRadius:m.role==="user"?"12px 12px 4px 12px":"12px 12px 12px 4px", background:m.role==="user"?T.goldDim:T.navy3, border:`1px solid ${m.role==="user"?T.goldBorder:"rgba(255,255,255,0.06)"}`, fontSize:14, lineHeight:1.6, color:T.text }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && (
            <div style={{ display:"flex" }}>
              <div style={{ padding:"14px 18px", borderRadius:"12px 12px 12px 4px", background:T.navy3, border:`1px solid rgba(255,255,255,0.06)` }}>
                <div style={{ display:"flex", gap:5 }}>
                  {[0,0.2,0.4].map((d,i)=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:T.muted, animation:"bounce 1.2s infinite", animationDelay:`${d}s` }}/>)}
                </div>
              </div>
            </div>
          )}
          <div ref={endRef}/>
        </div>
        <div style={{ display:"flex", gap:10, marginTop:12 }}>
          <input style={{...css.input,flex:1, border:`1px solid ${T.goldBorder}`}} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Frag den Coach: z.B. 'Ist 4% Rendite gut?'"/>
          <button style={{...css.btnGold,padding:"0 20px",fontSize:18}} onClick={()=>send()}>→</button>
        </div>
        <div style={{ display:"flex", gap:8, marginTop:12, flexWrap:"wrap" }}>
          {quickQ.map(q=><button key={q} style={{...css.btnOutline,fontSize:11,padding:"6px 12px"}} onClick={()=>send(q)}>{q}</button>)}
        </div>
      </div>
      <style>{`@keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-5px)}}`}</style>
    </div>
  );
}

// ─── GUIDE ────────────────────────────────────────────────
// Erklärungen für den Notar-Nachprozess (aufklappbar)
// ══ KAUF-GUIDE DATA ══════════════════════════════════════════════
// Jede Phase hat: Icon, Titel, Erklärtext (was ist das?), Items mit optionalem Tipp

const phaseExplainer = {
  "Vorbereitung & Strategie": "Bevor du irgendetwas kaufst: Definiere was du willst. Viele Erstkäufer schauen erst auf Portalen — das ist falsch. Starte mit deinem Budget, deinem Ziel, und deiner Strategie. PropIQ hilft dir dabei.",
  "Objektsuche": "Jetzt erst gehst du aktiv auf die Suche. Du weißt was du suchst — jetzt findest du es auch. Nutze mehrere Portale gleichzeitig und analysiere jedes Angebot mit PropIQ bevor du zur Besichtigung fährst.",
  "Besichtigung": "Die Besichtigung ist kein Spaziergang — du bist auf der Suche nach Problemen. Schau genau hin, stell Fragen, und lass dich nicht vom Makler unter Druck setzen.",
  "Unterlagen prüfen (Due Diligence)": "Bevor du ein Angebot machst: Prüfe die Unterlagen. Das ist der häufigste Fehler von Erstkäufern — sie kaufen ohne die Dokumente gelesen zu haben. Hier entscheidest du ob das Objekt wirklich gut ist.",
  "Finanzierung klären": "Ohne Finanzierungszusage bist du kein ernsthafter Käufer. Hole mindestens 3 Angebote ein — die Unterschiede können Zehntausende Euro ausmachen. Tu das VOR dem Kaufangebot.",
  "Kaufangebot & Verhandlung": "Du hast dich entschieden — jetzt verhandelst du. Fast immer ist ein Preisnachlass möglich. Wer zuerst einen konkreten Preis nennt, verliert — lass den Verkäufer oder Makler anfangen.",
  "Notartermin": "Der Notar ist neutral — er vertritt weder Käufer noch Verkäufer. Lies den Kaufvertrag VOR dem Termin durch (du bekommst ihn 2 Wochen vorher). Beim Termin selbst: frag bei allem was du nicht verstehst nach.",
  "Nach dem Notar bis zur Fälligkeit": "Das ist die Phase die die meisten verwirrt. Du hast unterschrieben — aber noch nichts gezahlt. Zwischen Unterschrift und Kaufpreis-Überweisung liegen oft 6–10 Wochen. Hier erklärt dir PropIQ jeden einzelnen Schritt.",
  "Übergabe & Start als Vermieter": "Geschafft! Du bist Eigentümer. Jetzt geht es darum, alles ordentlich zu dokumentieren und als Vermieter richtig durchzustarten.",
};

const guideItems = {
  "Vorbereitung & Strategie": [
    {text:"Budget berechnen: Wie viel Eigenkapital habe ich wirklich?", tipp:"Eigenkapital = Ersparnisse minus 3 Monatsgehälter Reserve. Nie alles einsetzen."},
    {text:"Kaufkraft bestimmen: Wie viel Immobilie kann ich mir leisten?", tipp:"Faustregel: Eigenkapital × 5 = Kaufkraft. PropIQ rechnet das im Dashboard für dich aus."},
    {text:"Investmentziel festlegen: Cashflow, Wertsteigerung oder Altersvorsorge?", tipp:"Cashflow = monatliches Plus nach Kosten. Wertsteigerung = du verkaufst später teurer. Beide Ziele schließen sich nicht aus."},
    {text:"Zielregion auswählen (Lage, Lage, Lage)", tipp:"B-Städte (Leipzig, Dresden, Erfurt) bieten oft bessere Renditen als München oder Frankfurt."},
    {text:"PropIQ-Profil vollständig ausfüllen", tipp:"Dein Profil beeinflusst den PropIQ-Score — je genauer, desto besser die Empfehlungen."},
  ],
  "Objektsuche": [
    {text:"Suchagenten auf allen Portalen einrichten (Immoscout, Immowelt, Immonet…)", tipp:"Suchagent = automatische E-Mail wenn ein passendes Objekt neu eingestellt wird. Schnelligkeit zahlt sich aus."},
    {text:"Mindestens 20 Objekte in PropIQ analysieren bevor du besichtigst", tipp:"Die meisten Angebote sind überbewertet. PropIQ filtert für dich — spare dir unnötige Fahrten."},
    {text:"Kaufpreisfaktor prüfen: unter 25× ist gut, über 30× ist teuer", tipp:"Kaufpreisfaktor = Kaufpreis ÷ Jahreskaltmiete. Bei 25 hast du in 25 Jahren die Miete als Kaufpreis kassiert."},
    {text:"Top 3 Objekte auswählen und Besichtigungen anfragen", tipp:"Frage immer nach dem Grund des Verkaufs — die Antwort sagt viel."},
  ],
  "Besichtigung": [
    {text:"Zustand der Heizung prüfen (Alter, Typ, letzte Wartung)", tipp:"Eine neue Heizung kostet 10.000–20.000€. Frag nach dem Einbaujar und ob Wartungsbelege vorhanden sind."},
    {text:"Dach & Fassade auf sichtbare Schäden prüfen", tipp:"Risse, feuchte Flecken, abblätternde Farbe — all das kostet später Geld. Foto machen."},
    {text:"Protokolle der Eigentümerversammlung der letzten 3 Jahre anfordern", tipp:"Hier steht was die anderen Eigentümer beschlossen haben — geplante Sanierungen, Streitigkeiten, alles."},
    {text:"Mieter ansprechen (falls vermietet): Wie lange wohnen sie schon dort?", tipp:"Ein langjähriger Mieter ist Gold — kein Leerstand, keine Suche."},
    {text:"Handwerker-Einschätzung einholen (bei Renovierungsbedarf)", tipp:"Lass einen Handwerker die Wohnung anschauen bevor du kaufst — kostet 100€ und spart Tausende."},
  ],
  "Unterlagen prüfen (Due Diligence)": [
    {text:"Grundbuchauszug anfordern — prüfen ob Schulden oder Lasten eingetragen sind", tipp:"Im Grundbuch stehen Hypotheken, Wegerechte, und andere Belastungen. Darf nichts Unbekanntes drin stehen."},
    {text:"Teilungserklärung lesen — was gehört dir wirklich?", tipp:"Die Teilungserklärung legt fest welche Teile des Gebäudes dir gehören. Keller? Stellplatz? Dachboden?"},
    {text:"Nebenkostenabrechnungen der letzten 3 Jahre prüfen", tipp:"Steigen die Nebenkosten stark? Gibt es offene Forderungen gegen Mieter? Rote Flagge wenn ja."},
    {text:"Mietvertrag prüfen: Mieterhöhungen, Kündigungsfristen, Sonderklauseln", tipp:"Ist die Miete noch weit unter Marktniveau? Das kann ein Vorteil ODER ein Problem sein."},
    {text:"Instandhaltungsrücklage der WEG prüfen (Hausgeld-Abrechnung)", tipp:"Ist die Rücklage niedrig und das Haus alt? Dann kommen bald Sonderumlagen auf dich zu."},
  ],
  "Finanzierung klären": [
    {text:"Mindestens 3 Finanzierungsangebote einholen (Direktbank + Vermittler)", tipp:"Interhyp und Dr. Klein vergleichen Hunderte Banken für dich — oft günstiger als die Hausbank."},
    {text:"Kaufnebenkosten berechnen: Grunderwerbsteuer + Notar + Grundbuch + Makler", tipp:"Je nach Bundesland 7–15% des Kaufpreises. In Hamburg: Grunderwerbsteuer 6,5% + Notar ~1,5% + Grundbuch ~0,5%."},
    {text:"Finanzierungsbestätigung von der Bank einholen (schriftlich)", tipp:"Ohne schriftliche Bestätigung bist du kein ernsthafter Käufer. Viele Verkäufer verlangen sie vor Vertragsunterzeichnung."},
    {text:"Zinsbindung & Tilgung festlegen (empfohlen: 15 Jahre Bindung, 2%+ Tilgung)", tipp:"Je höher die Tilgung, desto schneller bist du schuldenfrei — aber desto höher die monatliche Rate."},
  ],
  "Kaufangebot & Verhandlung": [
    {text:"Angebotspreis auf Basis PropIQ-Analyse festlegen", tipp:"Wenn der PropIQ-Score unter 60 liegt und der Preis hoch ist: Verhandel aktiv runter oder geh weiter."},
    {text:"Kaufangebot schriftlich per E-Mail abgeben (mit Finanzierungsbestätigung)", tipp:"Ein schriftliches Angebot mit Finanzierungsbestätigung wirkt professionell und erhöht deine Chancen."},
    {text:"Übergabezeitpunkt und Inventar klären (Was bleibt in der Wohnung?)", tipp:"Einbauküche, Kellerinhalte, Gartengeräte — was gehört zum Kauf? Vor dem Notartermin schriftlich festhalten."},
  ],
  "Notartermin": [
    {text:"Kaufvertragsentwurf mindestens 2 Wochen vor Termin anfordern", tipp:"Du hast ein Recht auf den Entwurf — besteh darauf. Lies ihn in Ruhe durch und notiere Fragen."},
    {text:"Personalausweis und IBAN mitbringen", tipp:"Ohne Personalausweis kann der Termin nicht stattfinden. Der Notar braucht deine IBAN für die Abwicklung."},
    {text:"Beim Termin: alles nachfragen was du nicht verstehst", tipp:"Der Notar ist gesetzlich verpflichtet zu erklären. Es gibt keine dummen Fragen — nur teure Missverständnisse."},
    {text:"Unterschrift leisten — ab jetzt bist du rechtlich gebunden", tipp:"Nach der Unterschrift gibt es kein Zurück mehr (außer unter sehr strengen Bedingungen). Sei sicher."},
  ],
  "Nach dem Notar bis zur Fälligkeit": [
    {text:"Notar beurkundet den Kaufvertrag"},
    {text:"Notar beantragt Auflassungsvormerkung"},
    {text:"Grundbuchamt trägt Vormerkung ein (ca. 2–6 Wochen)"},
    {text:"Notar holt Genehmigungen ein"},
    {text:"Bank überweist Darlehen (Bereitstellung)"},
    {text:"Kaufpreisfälligkeitsmitteilung kommt vom Notar"},
    {text:"Du überweist den Kaufpreis"},
    {text:"Verkäufer bestätigt Zahlungseingang"},
    {text:"Grunderwerbsteuer zahlen (1 Monat nach Beurkundung)"},
    {text:"Notar trägt dich als Eigentümer ins Grundbuch ein"},
  ],
  "Übergabe & Start als Vermieter": [
    {text:"Übergabeprotokoll erstellen: alle Räume, alle Mängel dokumentieren", tipp:"Ohne Protokoll kannst du am Ende keine Schäden in Rechnung stellen. Fotos von jedem Raum machen."},
    {text:"Zählerstände ablesen und dokumentieren (Strom, Gas, Wasser)", tipp:"Teile die Zählerstände dem Versorger mit — sonst zahlst du für den Verbrauch des Vorgängers."},
    {text:"Gebäude- und Hausratversicherung auf dich umschreiben", tipp:"Frag beim Versicherer ob du die bestehende Versicherung übernehmen kannst — oft günstiger als neu abschließen."},
    {text:"Mieter oder Hausverwaltung über Eigentümerwechsel informieren", tipp:"Der Mieter hat das Recht informiert zu werden. Schreib einen kurzen Brief mit deiner Bankverbindung für künftige Mietzahlungen."},
    {text:"Steuerberater aufsuchen: erste Steuererklärung als Vermieter", tipp:"Als Vermieter musst du Mieteinnahmen versteuern — aber auch viel absetzen. Ein Steuerberater rechnet sich fast immer."},
    {text:"Miete auf dein Konto einziehen — du bist Investor! 🎉", tipp:"Der erste Mietzahlungseingang ist ein besonderer Moment. Willkommen in der Welt der Immobilien-Investoren."},
  ],
};

const notarExplainer = {
  "Notar beurkundet den Kaufvertrag": "Du und der Verkäufer sitzen beim Notar. Der Notar liest den Kaufvertrag laut vor — du kannst jederzeit nachfragen. Am Ende unterschreiben beide. Glückwunsch, du hast rechtswirksam gekauft! Aber: Geld fließt noch nicht.",
  "Notar beantragt Auflassungsvormerkung": "Der Notar schickt sofort nach dem Termin einen Antrag ans Grundbuchamt. Dort wird eine sogenannte Vormerkung eingetragen — das ist eine Schutzmarkierung. Sie verhindert, dass die Immobilie nochmal verkauft oder belastet werden kann, bevor du eingetragen bist.",
  "Grundbuchamt trägt Vormerkung ein (ca. 2–6 Wochen)": "Das Grundbuchamt ist eine Behörde und arbeitet in eigenem Tempo. Du bekommst keine direkte Nachricht — der Notar informiert dich sobald die Vormerkung eingetragen ist. In dieser Zeit läuft alles normal weiter.",
  "Notar holt Genehmigungen ein": "Je nach Objekt braucht der Notar noch Freigaben: z.B. die Zustimmung der Hausverwaltung (Vorkaufsrecht der WEG), oder eine Bescheinigung des Finanzamts (Negativzeugnis). Das passiert automatisch im Hintergrund.",
  "Bank überweist Darlehen (Bereitstellung)": "Deine Bank wartet auf die Vormerkung im Grundbuch als Sicherheit. Sobald die vorliegt, gibt die Bank das Darlehen frei. Du musst dich aktiv bei der Bank melden und die Auszahlung beauftragen — das geht nicht automatisch.",
  "Kaufpreisfälligkeitsmitteilung kommt vom Notar": "Erst wenn ALLE Voraussetzungen erfüllt sind (Vormerkung ✓, Genehmigungen ✓, Lastenfreiheit ✓), schickt der Notar dir das wichtigste Schreiben des gesamten Prozesses: die Fälligkeitsmitteilung. Darin steht der genaue Betrag, das Konto des Verkäufers, und die Frist — meist 14 Tage.",
  "Du überweist den Kaufpreis": "Jetzt erst überweist du den Kaufpreis auf das Konto des Verkäufers — exakt den Betrag aus der Fälligkeitsmitteilung. Niemals vorher! Hebe den Überweisungsbeleg gut auf.",
  "Verkäufer bestätigt Zahlungseingang": "Der Verkäufer informiert den Notar, dass der Kaufpreis eingegangen ist. Danach veranlasst der Notar die endgültige Eigentumsumschreibung im Grundbuch.",
  "Grunderwerbsteuer zahlen (1 Monat nach Beurkundung)": "Das Finanzamt schickt dir einen Bescheid über die Grunderwerbsteuer (je nach Bundesland 3,5–6,5% des Kaufpreises). Diese muss meist innerhalb von 4 Wochen nach Beurkundung bezahlt sein — erst dann stellt das Finanzamt die Unbedenklichkeitsbescheinigung aus.",
  "Notar trägt dich als Eigentümer ins Grundbuch ein": "Sobald Kaufpreis bezahlt, Grunderwerbsteuer beglichen und alle Freigaben da sind, veranlasst der Notar die endgültige Eintragung. Du bist jetzt offiziell Eigentümer.",
};

const phases = Object.entries(guideItems).map(([t,items])=>({
  t,
  icon: {
    "Vorbereitung & Strategie":"🧭",
    "Objektsuche":"🔎",
    "Besichtigung":"🏠",
    "Unterlagen prüfen (Due Diligence)":"🔍",
    "Finanzierung klären":"🏦",
    "Kaufangebot & Verhandlung":"🤝",
    "Notartermin":"✍️",
    "Nach dem Notar bis zur Fälligkeit":"⏳",
    "Übergabe & Start als Vermieter":"🗝️",
  }[t]||"◎",
  isNotarPhase: t==="Nach dem Notar bis zur Fälligkeit",
  items,
}));

function Guide() {
  const [checks, setChecks] = useState({});
  const [openExplainer, setOpenExplainer] = useState(null);
  const [openPhaseInfo, setOpenPhaseInfo] = useState(null);
  const [openTipp, setOpenTipp] = useState(null);
  const total = phases.reduce((a,p)=>a+p.items.length,0);
  const done = Object.values(checks).filter(Boolean).length;
  const pct = Math.round(done/total*100);
  const currentPhase = phases.findIndex((p,pi)=>p.items.some((_,ii)=>!checks[`${pi}-${ii}`]));

  return (
    <div>
      {/* INTRO BANNER */}
      <div style={{ background:`linear-gradient(135deg,rgba(201,168,76,0.08),rgba(201,168,76,0.03))`, border:`1px solid ${T.goldBorder}`, borderRadius:12, padding:"16px 20px", marginBottom:20 }}>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:4 }}>Dein Kauf-Guide — Schritt für Schritt</div>
        <div style={{ fontSize:13, color:T.muted, lineHeight:1.7 }}>
          Du kaufst zum ersten Mal eine Immobilie? Kein Problem. Dieser Guide führt dich von Anfang bis zum ersten Mietzahlungseingang.<br/>
          <span style={{color:T.gold}}>Klicke auf jede Phase um zu verstehen was sie bedeutet · ✓ zum Abhaken · 💡 für Tipps zu einzelnen Aufgaben</span>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14, marginBottom:24 }}>
        <div style={css.cardGold}>
          <div style={css.label}>Fortschritt</div>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:36, color:T.gold, fontWeight:600 }}>{pct} %</div>
          <div style={{ height:4, background:"rgba(255,255,255,0.06)", borderRadius:2, marginTop:10, overflow:"hidden" }}>
            <div style={{ width:`${pct}%`, height:"100%", background:`linear-gradient(90deg,${T.gold},${T.goldLight})`, borderRadius:2, transition:"width 0.6s" }}/>
          </div>
        </div>
        <div style={css.card}>
          <div style={css.label}>Aufgaben</div>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:36, color:T.white, fontWeight:600 }}>{done} / {total}</div>
          <div style={{ fontSize:12, color:T.muted, marginTop:4 }}>Abgehakt</div>
        </div>
        <div style={css.card}>
          <div style={css.label}>Aktuelle Phase</div>
          <div style={{ fontSize:22, marginBottom:4 }}>{phases[currentPhase>=0?currentPhase:0]?.icon}</div>
          <div style={{ fontSize:13, color:T.gold, fontWeight:600, lineHeight:1.3 }}>{phases[currentPhase>=0?currentPhase:phases.length-1]?.t}</div>
        </div>
      </div>

      {phases.map((p,pi)=>{
        const pdone = p.items.filter((_,ii)=>checks[`${pi}-${ii}`]).length;
        const isNotar = !!p.isNotarPhase;
        const allDone = pdone===p.items.length;
        const phaseInfoOpen = openPhaseInfo===pi;
        const phaseExplText = phaseExplainer[p.t];

        return (
          <div key={pi} style={{ ...css.card, marginBottom:14, borderColor: isNotar?T.goldBorder:allDone?"rgba(46,204,143,0.3)":"rgba(255,255,255,0.06)", position:"relative" }}>
            {/* PHASE HEADER */}
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:phaseInfoOpen?12:0, paddingBottom:phaseInfoOpen?10:0, borderBottom:phaseInfoOpen?`1px solid rgba(255,255,255,0.06)`:"none" }}>
              <div style={{ width:34, height:34, borderRadius:"50%", background:allDone?"rgba(46,204,143,0.15)":isNotar?T.goldDim:"rgba(255,255,255,0.05)", border:`1px solid ${allDone?"rgba(46,204,143,0.4)":isNotar?T.goldBorder:"rgba(255,255,255,0.1)"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>
                {allDone?"✓":p.icon}
              </div>
              <div style={{ flex:1, cursor:"pointer" }} onClick={()=>setOpenPhaseInfo(phaseInfoOpen?null:pi)}>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ fontSize:15, fontWeight:600, color:allDone?T.green:T.white }}>{p.t}</div>
                  <span style={{ fontSize:10, color:phaseInfoOpen?T.gold:T.muted }}>{phaseInfoOpen?"▲":"▼ Was ist das?"}</span>
                </div>
                {isNotar && <div style={{ fontSize:11, color:T.gold, marginTop:1 }}>💡 Klicke auf Schritte für Erklärungen</div>}
              </div>
              <div style={{ fontSize:11, color:allDone?T.green:isNotar?T.gold:T.muted, fontWeight:700, background:allDone?"rgba(46,204,143,0.1)":isNotar?T.goldDim:"rgba(255,255,255,0.05)", padding:"3px 10px", borderRadius:20, flexShrink:0 }}>
                {allDone?"✓ Fertig":`${pdone}/${p.items.length}`}
              </div>
            </div>

            {/* PHASE ERKLÄRER */}
            {phaseInfoOpen && phaseExplText && (
              <div style={{ fontSize:13, color:T.text, lineHeight:1.75, marginBottom:12, padding:"10px 14px", background:"rgba(255,255,255,0.03)", borderRadius:8 }}>
                {phaseExplText}
              </div>
            )}

            {/* ITEMS — nur anzeigen wenn Phase geöffnet oder nicht alle done */}
            {(phaseInfoOpen || !allDone || pi===currentPhase) && (
              <div style={{ marginTop: phaseInfoOpen||true ? 8 : 0 }}>
                {p.items.map((item,ii)=>{
                  const k=`${pi}-${ii}`;
                  const isDone = checks[k];
                  const notarExpl = isNotar && notarExplainer[item.text];
                  const hasTipp = item.tipp;
                  const explKey = `${pi}-${ii}`;
                  const isNotarOpen = openExplainer===explKey;
                  const isTippOpen = openTipp===explKey;

                  return (
                    <div key={ii}>
                      <div style={{ display:"flex", alignItems:"flex-start", gap:10, padding:"10px 0", borderBottom:`1px solid rgba(255,255,255,0.03)` }}>
                        <div onClick={()=>setChecks(c=>({...c,[k]:!c[k]}))} style={{ width:18, height:18, borderRadius:4, border:`1px solid ${isDone?T.green:T.goldBorder}`, background:isDone?T.green:"transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, color:T.navy, fontWeight:700, flexShrink:0, transition:"all 0.2s", cursor:"pointer", marginTop:2 }}>{isDone?"✓":""}</div>
                        {isNotar && <div style={{ width:18, height:18, borderRadius:"50%", background:T.goldDim, border:`1px solid ${T.goldBorder}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, color:T.gold, fontWeight:700, flexShrink:0, marginTop:2 }}>{ii+1}</div>}
                        <div onClick={()=>setChecks(c=>({...c,[k]:!c[k]}))} style={{ flex:1, fontSize:13, color:isDone?T.muted:T.text, textDecoration:isDone?"line-through":"none", cursor:"pointer", lineHeight:1.5 }}>{item.text}</div>
                        <div style={{ display:"flex", gap:4, flexShrink:0 }}>
                          {hasTipp && <button onClick={()=>setOpenTipp(isTippOpen?null:explKey)} style={{ background:"transparent", border:`1px solid ${isTippOpen?T.amber:T.goldBorder}`, color:isTippOpen?T.amber:T.muted, borderRadius:5, padding:"2px 8px", fontSize:11, cursor:"pointer" }}>💡</button>}
                          {notarExpl && <button onClick={()=>setOpenExplainer(isNotarOpen?null:explKey)} style={{ background:"transparent", border:`1px solid ${isNotarOpen?T.gold:T.goldBorder}`, color:isNotarOpen?T.gold:T.muted, borderRadius:5, padding:"2px 8px", fontSize:11, cursor:"pointer" }}>?</button>}
                        </div>
                      </div>
                      {isTippOpen && hasTipp && (
                        <div style={{ background:"rgba(240,168,50,0.07)", border:"1px solid rgba(240,168,50,0.25)", borderRadius:7, padding:"10px 14px", margin:"4px 0 6px 28px", fontSize:12, color:T.text, lineHeight:1.65 }}>
                          <b style={{color:T.amber}}>💡 Tipp: </b>{item.tipp}
                        </div>
                      )}
                      {isNotarOpen && notarExpl && (
                        <div style={{ background:T.goldDim, border:`1px solid ${T.goldBorder}`, borderRadius:7, padding:"10px 14px", margin:"4px 0 6px 28px", fontSize:12, color:T.text, lineHeight:1.65 }}>
                          <b style={{color:T.gold}}>Was passiert hier? </b>{notarExpl}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {allDone && !phaseInfoOpen && (
              <div style={{ fontSize:12, color:T.green, marginTop:8, textAlign:"center", opacity:0.8 }}>✓ Phase abgeschlossen</div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── MAKLER PORTAL ────────────────────────────────────────
function Makler({ onUpgrade }) {
  const buyers = [
    {n:"M. S.",eq:"120k€",b:"1.400€/Mo",z:"Cashflow",l:"B-Städte",s:82},
    {n:"T. K.",eq:"60k€",b:"900€/Mo",z:"Altersvorsorge",l:"Leipzig/Dresden",s:74},
    {n:"A. R.",eq:"200k€",b:"2.200€/Mo",z:"Wertsteigerung",l:"Hamburg Randlage",s:88},
  ];
  return (
    <div>
      <div style={{ background:`linear-gradient(135deg,${T.navy3},${T.navy4})`, border:`1px solid ${T.goldBorder}`, borderRadius:12, padding:28, marginBottom:24 }}>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:24, color:T.white, fontWeight:600, marginBottom:4 }}>Makler & Verkäufer-Portal</div>
        <div style={{ fontSize:13, color:T.muted, marginBottom:20 }}>Erreiche qualifizierte Käufer mit bekanntem Budget und Investmentziel</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
          {[["🎯","Ø Lead-Qualität","94%","Käufer mit Finanzierungsabsicht"],["⚡","Ø Reaktionszeit","< 2 Std.","Bis zur ersten Anfrage"],["💰","Provision","250–500€","Pro vermitteltem Abschluss"]].map(([ic,l,v,s])=>(
            <div key={l} style={{...css.card,textAlign:"center"}}>
              <div style={{ fontSize:24, marginBottom:6 }}>{ic}</div>
              <div style={css.label}>{l}</div>
              <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, color:T.gold, fontWeight:600 }}>{v}</div>
              <div style={{ fontSize:11, color:T.muted, marginTop:4 }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <div style={css.card}>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:16 }}>Objekt inserieren</div>
          <label style={css.label}>Objekt-Typ</label>
          <select style={{...css.input,marginBottom:14}}><option>Eigentumswohnung</option><option>Mehrfamilienhaus</option></select>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:14 }}>
            <div><label style={css.label}>Kaufpreis (€)</label><input style={css.input} type="number" placeholder="350000"/></div>
            <div><label style={css.label}>Kaltmiete/Mo.</label><input style={css.input} type="number" placeholder="1100"/></div>
          </div>
          <label style={css.label}>Standort (PLZ / Stadt)</label>
          <input style={{...css.input,marginBottom:14}} placeholder="z.B. 04105 Leipzig"/>
          <label style={css.label}>Kontakt E-Mail</label>
          <input style={{...css.input,marginBottom:20}} placeholder="makler@beispiel.de" type="email"/>
          <button style={{...css.btnGold,width:"100%",padding:12}} onClick={()=>alert("Objekt eingereicht! Wir melden uns innerhalb von 24h.")}>Objekt einreichen →</button>
        </div>
        <div style={css.card}>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.white, fontWeight:600, marginBottom:4 }}>Aktuelle Käufer-Anfragen</div>
          <div style={{ fontSize:13, color:T.muted, marginBottom:16 }}>Verifizierte Investoren suchen aktiv</div>
          {buyers.map(b=>(
            <div key={b.n} style={{...css.card,marginBottom:10,padding:14}}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontWeight:600, color:T.white }}>{b.n} <span style={{ color:T.muted, fontSize:12 }}>· verifiziert</span></span>
                <span style={{ fontSize:11, color:T.green, fontWeight:700, background:"rgba(46,204,143,0.1)", padding:"3px 10px", borderRadius:20 }}>Score {b.s}</span>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:4, fontSize:12 }}>
                {[["Eigenkapital",b.eq],["Rate",b.b],["Ziel",b.z],["Lage",b.l]].map(([l,v])=>(
                  <span key={l} style={{ color:T.muted }}>{l}: <b style={{ color:T.white }}>{v}</b></span>
                ))}
              </div>
              <button style={{...css.btnOutline,width:"100%",marginTop:10,fontSize:12}} onClick={onUpgrade}>✦ Pro: Kontakt freischalten</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── UPGRADE MODAL ────────────────────────────────────────
function UpgradeModal({ onClose, onActivate }) {
  return (
    <div onClick={e=>e.target===e.currentTarget&&onClose()} style={{ position:"fixed", inset:0, background:"rgba(8,13,26,0.95)", zIndex:600, display:"flex", alignItems:"center", justifyContent:"center", backdropFilter:"blur(8px)" }}>
      <div style={{...css.cardGold,width:440,maxWidth:"95vw",textAlign:"center"}}>
        <div style={{ fontSize:40, marginBottom:12 }}>✦</div>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, color:T.gold, fontWeight:600, marginBottom:6 }}>PropIQ Pro</div>
        <div style={{ color:T.muted, fontSize:14, marginBottom:20 }}>Alle Features · Maximale Rendite</div>
        <div style={{ background:T.navy3, borderRadius:10, padding:20, marginBottom:20, textAlign:"left" }}>
          {["✓ Unbegrenzte Objekt-Analysen","✓ Vollständiger PropIQ-Score","✓ KI-Coach ohne Limits","✓ Vergleichs-Dashboard","✓ Steueroptimierungs-Rechner","✓ Makler-Kontakte freischalten","✓ PDF-Report Export","✓ Prioritäts-Support"].map(f=>(
            <div key={f} style={{ fontSize:14, color:T.text, padding:"5px 0" }}>{f}</div>
          ))}
        </div>
        <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:36, color:T.gold, marginBottom:4 }}>19€ <span style={{ fontSize:18, color:T.muted }}>/Monat</span></div>
        <div style={{ fontSize:12, color:T.muted, marginBottom:20 }}>Monatlich kündbar · Keine Mindestlaufzeit</div>
        <button style={{...css.btnGold,width:"100%",padding:14,fontSize:15,marginBottom:8}} onClick={onActivate}>Jetzt upgraden →</button>
        <button style={{...css.btnOutline,width:"100%",fontSize:13}} onClick={onClose}>Später</button>
      </div>
    </div>
  );
}

// ─── OBJEKTE FINDEN ───────────────────────────────────────

// Demo-Daten im exakten Immoscout24-API-Format
// → Wenn du deinen API-Key hast, ersetzt du fetchListings() durch den echten API-Call
const DEMO_LISTINGS = [
  { id:"IS24-001", title:"Helle 3-Zimmer-Wohnung in Leipzig-Gohlis", price:265000, rent:930, sqm:71, rooms:3, year:2003, city:"Leipzig", district:"Gohlis", zip:"04155", lat:51.368, lng:12.368, condition:"Gut gepflegt", energy:"C", img:"🏢", source:"immoscout24", url:"https://www.immobilienscout24.de" },
  { id:"IS24-002", title:"Kapitalanlage: Sanierte ETW in Dresden-Neustadt", price:289000, rent:990, sqm:68, rooms:3, year:1996, city:"Dresden", district:"Neustadt", zip:"01099", lat:51.068, lng:13.748, condition:"Saniert", energy:"B", img:"🏗️", source:"immoscout24", url:"https://www.immobilienscout24.de" },
  { id:"IW-003", title:"Renditestarke 2-Zimmer in Erfurt-Zentrum", price:198000, rent:750, sqm:55, rooms:2, year:2010, city:"Erfurt", district:"Altstadt", zip:"99084", lat:50.978, lng:11.029, condition:"Neuwertig", energy:"A", img:"🏠", source:"immowelt", url:"https://www.immowelt.de" },
  { id:"IS24-004", title:"MFH-Anteil: 4-Zimmer in Halle (Saale)", price:175000, rent:680, sqm:82, rooms:4, year:1998, city:"Halle", district:"Paulusviertel", zip:"06108", lat:51.482, lng:11.969, condition:"Gut", energy:"D", img:"🏘️", source:"immoscout24", url:"https://www.immobilienscout24.de" },
  { id:"EK-005", title:"Privatverkauf: 2-Zimmer ETW Magdeburg", price:142000, rent:590, sqm:52, rooms:2, year:2005, city:"Magdeburg", district:"Sudenburg", zip:"39112", lat:52.108, lng:11.617, condition:"Gut", energy:"C", img:"🏡", source:"ebay-kleinanzeigen", url:"https://www.kleinanzeigen.de" },
  { id:"IS24-006", title:"Neubau-ETW als Kapitalanlage in Leipzig-Schleußig", price:389000, rent:1250, sqm:78, rooms:3, year:2023, city:"Leipzig", district:"Schleußig", zip:"04229", lat:51.328, lng:12.348, condition:"Neubau", energy:"A+", img:"✨", source:"immoscout24", url:"https://www.immobilienscout24.de" },
  { id:"IW-007", title:"Dachgeschoss-ETW mit Terrasse in Rostock", price:245000, rent:870, sqm:65, rooms:3, year:2001, city:"Rostock", district:"Stadtmitte", zip:"18055", lat:54.088, lng:12.138, condition:"Gut", energy:"C", img:"🌅", source:"immowelt", url:"https://www.immowelt.de" },
  { id:"IS24-008", title:"Renditeobjekt: 1-Zimmer Apartment in Jena", price:128000, rent:520, sqm:38, rooms:1, year:2008, city:"Jena", district:"Zentrum", zip:"07743", lat:50.928, lng:11.589, condition:"Sehr gut", energy:"B", img:"🎓", source:"immoscout24", url:"https://www.immobilienscout24.de" },
  { id:"IN-009",  title:"Immonet: Gepflegte 3-Zimmer in Hannover-List", price:255000, rent:880, sqm:72, rooms:3, year:1999, city:"Hannover", district:"List", zip:"30163", lat:52.388, lng:9.748, condition:"Gut gepflegt", energy:"C", img:"🏙️", source:"immonet", url:"https://www.immonet.de" },
  { id:"WB-010",  title:"Wohnungsbörse: Altbau-ETW in Köln-Ehrenfeld", price:318000, rent:1050, sqm:74, rooms:3, year:1928, city:"Köln", district:"Ehrenfeld", zip:"50823", lat:50.958, lng:6.918, condition:"Saniert", energy:"D", img:"🏚️", source:"wohnungsboerse", url:"https://www.wohnungsboerse.net" },
  { id:"NK-011",  title:"Neubaukompass: KfW-55 Neubau in Nürnberg", price:420000, rent:1380, sqm:85, rooms:4, year:2024, city:"Nürnberg", district:"Mitte", zip:"90402", lat:49.448, lng:11.088, condition:"Neubau", energy:"A+", img:"🏗️", source:"neubaukompass", url:"https://www.neubaukompass.de" },
  { id:"PS-012",  title:"Propstack: Renditewohnung Frankfurt-Sachsenhausen", price:398000, rent:1290, sqm:69, rooms:3, year:2005, city:"Frankfurt", district:"Sachsenhausen", zip:"60594", lat:50.098, lng:8.688, condition:"Sehr gut", energy:"B", img:"📊", source:"propstack", url:"https://www.propstack.de" },
  { id:"PV-013",  title:"Privatverkauf: ETW ohne Makler in Dortmund", price:162000, rent:650, sqm:61, rooms:2, year:2002, city:"Dortmund", district:"Innenstadt", zip:"44137", lat:51.508, lng:7.468, condition:"Gut", energy:"C", img:"🤝", source:"privatverkauf", url:"https://www.ebay-kleinanzeigen.de" },
  { id:"IW-014",  title:"Immowelt: Neuwertige 2-Zimmer in Stuttgart-West", price:345000, rent:1100, sqm:58, rooms:2, year:2018, city:"Stuttgart", district:"West", zip:"70178", lat:48.768, lng:9.158, condition:"Neuwertig", energy:"A", img:"🌆", source:"immowelt", url:"https://www.immowelt.de" },

  // ── TESTOBJEKTE Hamburg & Umgebung ──────────────────────────────────────────
  { id:"TEST-HH-001", title:"⭐ TEST: Renditeperle Hamburg-Barmbek — klassische Anlage", price:389000, rent:1290, sqm:74, rooms:3, year:2001, city:"Hamburg", district:"Barmbek-Nord", zip:"22303", lat:53.590, lng:10.030, condition:"Gut gepflegt", energy:"C", img:"🏆", source:"immoscout24", url:"https://www.immobilienscout24.de", isTest:true, testLabel:"Sehr gut · KAUFEN", testColor:"#2ECC8F" },
  { id:"TEST-HH-002", title:"⭐ TEST: Hamburg-Altona, sanierte Gründerzeitwohnung", price:520000, rent:1480, sqm:82, rooms:3, year:1908, city:"Hamburg", district:"Altona-Altstadt", zip:"22765", lat:53.549, lng:9.935, condition:"Saniert", energy:"D", img:"🏛️", source:"immowelt", url:"https://www.immowelt.de", isTest:true, testLabel:"Prüfen · Altbau", testColor:"#F0A832" },
  { id:"TEST-HH-003", title:"⭐ TEST: Harburg — günstige Kapitalanlage Hamburger Randlage", price:248000, rent:890, sqm:65, rooms:3, year:1998, city:"Hamburg", district:"Harburg", zip:"21073", lat:53.461, lng:9.982, condition:"Gut", energy:"C", img:"💎", source:"ebay-kleinanzeigen", url:"https://www.kleinanzeigen.de", isTest:true, testLabel:"Geheimtipp · Randlage", testColor:"#C9A84C" },
  { id:"TEST-HH-004", title:"⭐ TEST: Hamburg-HafenCity Neubau — teuer aber modern", price:780000, rent:2100, sqm:79, rooms:3, year:2022, city:"Hamburg", district:"HafenCity", zip:"20457", lat:53.541, lng:9.999, condition:"Neubau", energy:"A+", img:"✨", source:"neubaukompass", url:"https://www.neubaukompass.de", isTest:true, testLabel:"Prüfen · Prestige", testColor:"#F0A832" },
  { id:"TEST-HH-005", title:"⭐ TEST: Norderstedt — solide 2-Zimmer direkt vor Hamburg", price:285000, rent:980, sqm:58, rooms:2, year:2005, city:"Norderstedt", district:"Garstedt", zip:"22848", lat:53.709, lng:9.998, condition:"Sehr gut", energy:"B", img:"🏡", source:"immonet", url:"https://www.immonet.de", isTest:true, testLabel:"Solide · Speckgürtel", testColor:"#2ECC8F" },
  { id:"TEST-HH-006", title:"⭐ TEST: Hamburg-Wandsbek — 1-Zimmer Studentenappartment", price:175000, rent:680, sqm:32, rooms:1, year:2010, city:"Hamburg", district:"Wandsbek", zip:"22041", lat:53.574, lng:10.074, condition:"Sehr gut", energy:"B", img:"🎓", source:"privatverkauf", url:"https://www.kleinanzeigen.de", isTest:true, testLabel:"Mikro-Invest", testColor:"#4DA8DA" },
  { id:"TEST-HH-007", title:"⭐ TEST: Pinneberg — klassisches MFH als Kapitalanlage", price:620000, rent:2450, sqm:180, rooms:6, year:1985, city:"Pinneberg", district:"Stadtmitte", zip:"25421", lat:53.659, lng:9.798, condition:"Renovierungsbedarf", energy:"E", img:"🏘️", source:"propstack", url:"https://www.propstack.de", isTest:true, testLabel:"MFH · Umbau nötig", testColor:"#E85D5D" },
];

const SOURCE_COLORS = {
  "immoscout24":        { bg:"rgba(0,120,200,0.12)",   color:"#4DA8DA", label:"ImmoScout24" },
  "immowelt":           { bg:"rgba(0,180,120,0.12)",   color:"#2ECC8F", label:"Immowelt" },
  "ebay-kleinanzeigen": { bg:"rgba(240,168,50,0.12)",  color:"#F0A832", label:"eBay Kleinanzeigen" },
  "immonet":            { bg:"rgba(180,80,220,0.12)",  color:"#B45FDC", label:"Immonet" },
  "wohnungsboerse":     { bg:"rgba(220,80,100,0.12)",  color:"#E05575", label:"Wohnungsbörse" },
  "neubaukompass":      { bg:"rgba(80,180,220,0.12)",  color:"#4FC4E8", label:"Neubaukompass" },
  "propstack":          { bg:"rgba(160,200,80,0.12)",  color:"#9DC84A", label:"Propstack" },
  "privatverkauf":      { bg:"rgba(200,160,80,0.12)",  color:"#C8A050", label:"Privatverkauf" },
};

// ── Echte API-Funktion (API-Key eintragen wenn bereit) ────
// const API_KEY = "DEIN_IMMOSCOUT24_API_KEY";
// async function fetchListings(filters) {
//   const url = `https://rest.immobilienscout24.de/restapi/api/search/v1.0/region?
//     realestatetype=apartmentbuy&geocodes=${filters.geocode}&price=-${filters.maxPrice}
//     &numberofrooms=${filters.minRooms}-&pagesize=20`;
//   const res = await fetch(url, { headers: { Authorization: `Bearer ${API_KEY}` } });
//   const data = await res.json();
//   return data.searchResponseModel?.["resultlist.resultlist"]?.resultlistEntries || [];
// }

function calcScore(p, profile) {
  const gross = (p.rent*12/p.price*100);
  const fak = p.price/(p.rent*12);
  const lS = p.city==="Leipzig"||p.city==="Dresden"?72:p.city==="Erfurt"||p.city==="Rostock"?65:55;
  const rS = Math.min(100,Math.max(0,(gross-2)/6*100));
  const fS = Math.min(100,Math.max(0,(35-fak)/20*100));
  const nk = p.price*0.10, total=p.price+nk, fk=total-profile.equity;
  const rate = (fk*0.037+fk*0.02)/12;
  const cf = p.rent - p.rent*0.05 - p.sqm/12 - rate;
  const pM = Math.min(100, 50+(cf>0?30:0)+(profile.risk>=3?20:0));
  return { score:Math.round(rS*0.4+fS*0.25+lS*0.2+pM*0.15), cf:Math.round(cf), gross:gross.toFixed(1), fak:fak.toFixed(1) };
}

function ObjekteSuchen({ profile, onAnalyze }) {
  const [city, setCity]         = useState("");
  const [maxPrice, setMaxPrice] = useState(350000);
  const [minRent, setMinRent]   = useState(0);
  const [minScore, setMinScore] = useState(0);
  const [rooms, setRooms]       = useState(0);
  const [sources, setSources]   = useState({ "immoscout24":true, "immowelt":true, "ebay-kleinanzeigen":true, "immonet":true, "wohnungsboerse":true, "neubaukompass":true, "propstack":true, "privatverkauf":true });
  const [results, setResults]   = useState(null);
  const [loading, setLoading]   = useState(false);
  const [selected, setSelected] = useState(null);
  const [sortBy, setSortBy]     = useState("score");

  const search = () => {
    setLoading(true);
    setSelected(null);
    // Simuliert API-Latenz (wird durch echten fetch ersetzt)
    setTimeout(() => {
      let filtered = DEMO_LISTINGS.filter(p => {
        if(!sources[p.source]) return false;
        if(p.price > maxPrice) return false;
        if(p.rent < minRent) return false;
        if(rooms > 0 && p.rooms < rooms) return false;
        if(city && !p.city.toLowerCase().includes(city.toLowerCase()) && !p.zip.includes(city)) return false;
        const { score } = calcScore(p, profile);
        if(score < minScore) return false;
        return true;
      });
      // Sortierung
      filtered.sort((a,b) => {
        const sa = calcScore(a,profile), sb = calcScore(b,profile);
        if(sortBy==="score") return sb.score - sa.score;
        if(sortBy==="price") return a.price - b.price;
        if(sortBy==="rendite") return +sb.gross - +sa.gross;
        if(sortBy==="cashflow") return sb.cf - sa.cf;
        return 0;
      });
      setResults(filtered);
      setLoading(false);
    }, 900);
  };

  const ampelColor = (score) => score>=70 ? T.green : score>=45 ? T.amber : T.red;
  const ampelLabel = (score) => score>=70 ? "KAUFEN" : score>=45 ? "PRÜFEN" : "MEIDEN";

  return (
    <div>
      {/* API STATUS BANNER */}
      <div style={{ background:`linear-gradient(90deg,rgba(201,168,76,0.08),rgba(201,168,76,0.03))`, border:`1px solid ${T.goldBorder}`, borderRadius:10, padding:"12px 20px", marginBottom:12, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:T.amber, boxShadow:`0 0 6px ${T.amber}` }}/>
          <span style={{ fontSize:13, color:T.text }}>Demo-Modus · Immoscout24 API-Key noch nicht hinterlegt</span>
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {Object.entries(SOURCE_COLORS).map(([k,v])=>(
            <div key={k} onClick={()=>setSources(s=>({...s,[k]:!s[k]}))} style={{ padding:"4px 11px", borderRadius:20, border:`1px solid ${sources[k]?v.color:"rgba(255,255,255,0.08)"}`, background:sources[k]?v.bg:"transparent", color:sources[k]?v.color:T.muted, fontSize:11, fontWeight:600, cursor:"pointer", transition:"all 0.2s" }}>
              {v.label}
            </div>
          ))}
        </div>
      </div>

      {/* TESTOBJEKTE HINWEIS */}
      <div style={{ background:"rgba(46,204,143,0.06)", border:"1px solid rgba(46,204,143,0.2)", borderRadius:10, padding:"12px 20px", marginBottom:24, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:10 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:16 }}>⭐</span>
          <span style={{ fontSize:13, color:T.text }}><b style={{color:T.white}}>5 Testobjekte</b> verfügbar — klicke auf Suchen ohne Filter für alle Objekte · oder such nach "Test" in der Stadtsuche</span>
        </div>
        <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
          {[
            {label:"Renditeperle · Barmbek", color:"#2ECC8F"},
            {label:"Altbau · Altona",        color:"#F0A832"},
            {label:"Geheimtipp · Harburg",   color:"#C9A84C"},
            {label:"Neubau · HafenCity",     color:"#F0A832"},
            {label:"Speckgürtel · Norderstedt", color:"#2ECC8F"},
            {label:"Mikro · Wandsbek",       color:"#4DA8DA"},
            {label:"MFH · Pinneberg",        color:"#E85D5D"},
          ].map(t=>(
            <span key={t.label} style={{ fontSize:11, fontWeight:600, padding:"3px 10px", borderRadius:20, border:`1px solid ${t.color}`, color:t.color, background:`rgba(0,0,0,0.2)` }}>{t.label}</span>
          ))}
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"300px 1fr", gap:24, alignItems:"start" }}>

        {/* FILTER PANEL */}
        <div style={{ position:"sticky", top:90 }}>
          <div style={css.cardGold}>
            <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:18, color:T.white, fontWeight:600, marginBottom:20 }}>🔎 Filter</div>

            <div style={{ marginBottom:16 }}>
              <label style={css.label}>Stadt oder PLZ</label>
              <input style={css.input} placeholder="z.B. Leipzig oder 04155" value={city} onChange={e=>setCity(e.target.value)}/>
            </div>

            <div style={{ marginBottom:16 }}>
              <label style={css.label}>Max. Kaufpreis: {fmt(maxPrice)}</label>
              <input type="range" min="80000" max="800000" step="10000" value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:T.muted }}><span>80k€</span><span>800k€</span></div>
            </div>

            <div style={{ marginBottom:16 }}>
              <label style={css.label}>Min. Kaltmiete: {fmt(minRent)}/Mo</label>
              <input type="range" min="0" max="2000" step="50" value={minRent} onChange={e=>setMinRent(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:T.muted }}><span>0€</span><span>2.000€</span></div>
            </div>

            <div style={{ marginBottom:16 }}>
              <label style={css.label}>Min. PropIQ Score: {minScore}</label>
              <input type="range" min="0" max="90" step="5" value={minScore} onChange={e=>setMinScore(+e.target.value)} style={{ width:"100%", accentColor:T.gold }}/>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:T.muted }}><span>Alle</span><span>Top 90+</span></div>
            </div>

            <div style={{ marginBottom:20 }}>
              <label style={css.label}>Mindest-Zimmer</label>
              <div style={{ display:"flex", gap:6 }}>
                {[0,1,2,3,4].map(r=>(
                  <div key={r} onClick={()=>setRooms(r)} style={{ flex:1, textAlign:"center", padding:"8px 0", borderRadius:6, border:`1px solid ${rooms===r?T.gold:T.goldBorder}`, background:rooms===r?T.goldDim:"transparent", color:rooms===r?T.gold:T.muted, cursor:"pointer", fontSize:13, fontWeight:600 }}>
                    {r===0?"Alle":r+"Zi"}
                  </div>
                ))}
              </div>
            </div>

            <button style={{...css.btnGold,width:"100%",padding:13,fontSize:15}} onClick={search}>
              {loading ? "Suche läuft…" : "▶ Jetzt suchen"}
            </button>

            {results && (
              <div style={{ marginTop:12, textAlign:"center", fontSize:12, color:T.muted }}>
                {results.length} Objekte gefunden · passend zu deinem Profil
              </div>
            )}
          </div>

          {/* PROFIL HINWEIS */}
          <div style={{...css.card,marginTop:16,padding:16}}>
            <div style={{ fontSize:11, color:T.muted, textTransform:"uppercase", letterSpacing:"1px", marginBottom:8 }}>Dein Suchprofil</div>
            <div style={{ fontSize:13, color:T.text, lineHeight:1.7 }}>
              <div>💰 Budget: <b style={{color:T.white}}>{fmt(profile.budget)}/Mo</b></div>
              <div>🏦 Eigenkapital: <b style={{color:T.white}}>{fmt(profile.equity)}</b></div>
              <div>🎯 Ziel: <b style={{color:T.gold}}>{profile.goal}</b></div>
            </div>
          </div>
        </div>

        {/* ERGEBNISLISTE */}
        <div>
          {!results && !loading && (
            <div style={{...css.card,textAlign:"center",padding:64,color:T.muted}}>
              <div style={{ fontSize:56, marginBottom:16 }}>🔎</div>
              <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, color:T.text, marginBottom:8 }}>Immobilien finden</div>
              <div style={{ fontSize:14, maxWidth:360, margin:"0 auto", lineHeight:1.7 }}>
                Setze deine Filter und klicke auf Suchen. PropIQ bewertet jedes Objekt automatisch mit deinem persönlichen Score.
              </div>
            </div>
          )}

          {loading && (
            <div style={{...css.card,textAlign:"center",padding:64}}>
              <div style={{ fontSize:36, marginBottom:16, animation:"spin 1s linear infinite", display:"inline-block" }}>◎</div>
              <div style={{ color:T.muted, fontSize:14 }}>Durchsuche Immoscout24, Immowelt & eBay Kleinanzeigen…</div>
              <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>
            </div>
          )}

          {results && !loading && (
            <div>
              {/* SORTIERUNG */}
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <span style={{ fontSize:13, color:T.muted }}>Sortieren:</span>
                {[["score","PropIQ Score"],["price","Preis"],["rendite","Rendite"],["cashflow","Cashflow"]].map(([k,l])=>(
                  <div key={k} onClick={()=>{setSortBy(k);search();}} style={{ padding:"6px 14px", borderRadius:20, border:`1px solid ${sortBy===k?T.gold:T.goldBorder}`, background:sortBy===k?T.goldDim:"transparent", color:sortBy===k?T.gold:T.muted, cursor:"pointer", fontSize:12, fontWeight:600 }}>{l}</div>
                ))}
                <span style={{ marginLeft:"auto", fontSize:12, color:T.muted }}>{results.length} Treffer</span>
              </div>

              {results.length === 0 && (
                <div style={{...css.card,textAlign:"center",padding:40,color:T.muted}}>
                  <div style={{ fontSize:32, marginBottom:12 }}>😕</div>
                  <div style={{ fontSize:15, color:T.text }}>Keine Objekte gefunden</div>
                  <div style={{ fontSize:13, marginTop:6 }}>Filter anpassen oder Region erweitern</div>
                </div>
              )}

              {results.map(p => {
                const { score, cf, gross, fak } = calcScore(p, profile);
                const ac = ampelColor(score), al = ampelLabel(score);
                const src = SOURCE_COLORS[p.source];
                const isSelected = selected===p.id;

                return (
                  <div key={p.id} style={{ marginBottom:12 }}>
                    <div onClick={()=>setSelected(isSelected?null:p.id)} style={{ ...css.card, cursor:"pointer", borderColor:isSelected?T.goldBorder:"rgba(255,255,255,0.06)", padding:0, overflow:"hidden" }}>
                      
                      {/* CARD HEADER */}
                      <div style={{ display:"flex", alignItems:"center", gap:0 }}>
                        
                        {/* SCORE BAR */}
                        <div style={{ width:6, alignSelf:"stretch", background:ac, borderRadius:"12px 0 0 12px", flexShrink:0 }}/>

                        {/* EMOJI / IMG */}
                        <div style={{ width:72, height:72, background:T.navy3, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>{p.img}</div>

                        {/* INFO */}
                        <div style={{ flex:1, padding:"14px 16px" }}>
                          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12 }}>
                            <div>
                              <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:3, flexWrap:"wrap" }}>
                                <div style={{ fontSize:14, fontWeight:600, color:T.white, lineHeight:1.3 }}>{p.title}</div>
                                {p.isTest && <span style={{ fontSize:10, fontWeight:700, padding:"2px 8px", borderRadius:10, background:"rgba(201,168,76,0.1)", color:p.testColor||T.gold, border:`1px solid ${p.testColor||T.gold}`, flexShrink:0 }}>TEST · {p.testLabel}</span>}
                              </div>
                              <div style={{ fontSize:12, color:T.muted }}>📍 {p.district}, {p.city} · {p.zip} · {p.rooms} Zi · {p.sqm}m² · Bj. {p.year}</div>
                            </div>
                            <div style={{ textAlign:"right", flexShrink:0 }}>
                              <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:20, color:T.gold, fontWeight:600, whiteSpace:"nowrap" }}>{fmt(p.price)}</div>
                              <div style={{ fontSize:12, color:T.muted }}>{fmt(p.rent)}/Mo Miete</div>
                            </div>
                          </div>
                        </div>

                        {/* SCORE BOX */}
                        <div style={{ padding:"14px 20px", borderLeft:`1px solid rgba(255,255,255,0.06)`, textAlign:"center", flexShrink:0 }}>
                          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, fontWeight:700, color:ac, lineHeight:1 }}>{score}</div>
                          <div style={{ fontSize:10, color:ac, fontWeight:700, letterSpacing:"0.5px", marginTop:2 }}>{al}</div>
                        </div>
                      </div>

                      {/* QUICK STATS */}
                      <div style={{ display:"flex", gap:0, borderTop:`1px solid rgba(255,255,255,0.04)` }}>
                        {[
                          ["Rendite", `${gross}%`, +gross>=4.5?T.green:T.amber],
                          ["Faktor", `${fak}×`, +fak<22?T.green:T.white],
                          ["Cashflow", `${cf>=0?"+":""}${fmt(cf)}/Mo`, cf>=0?T.green:T.red],
                          ["Energie", p.energy, T.white],
                          ["Quelle", src.label, src.color],
                        ].map(([l,v,c],i)=>(
                          <div key={l} style={{ flex:1, padding:"8px 12px", borderRight:i<4?`1px solid rgba(255,255,255,0.04)`:"none", textAlign:"center" }}>
                            <div style={{ fontSize:10, color:T.muted, textTransform:"uppercase", letterSpacing:"0.8px", marginBottom:2 }}>{l}</div>
                            <div style={{ fontSize:13, fontWeight:600, color:c }}>{v}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* EXPANDED DETAIL */}
                    {isSelected && (
                      <div style={{ background:T.navy3, border:`1px solid ${T.goldBorder}`, borderTop:"none", borderRadius:"0 0 12px 12px", padding:20, display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
                        <div>
                          <div style={{ fontSize:12, color:T.muted, marginBottom:8, textTransform:"uppercase", letterSpacing:"1px" }}>Finanzierung (Beispiel)</div>
                          {[
                            ["Kaufpreis",fmt(p.price)],
                            ["Kaufnebenkosten ~10%",fmt(p.price*0.10)],
                            ["Fremdkapital",fmt((p.price*1.10)-profile.equity)],
                            ["Monatl. Rate (3,7%/2%)",fmt(((p.price*1.10-profile.equity)*0.057)/12)],
                          ].map(([l,v])=>(
                            <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, padding:"5px 0", borderBottom:`1px solid rgba(255,255,255,0.04)` }}>
                              <span style={{color:T.muted}}>{l}</span><span style={{color:T.white,fontWeight:500}}>{v}</span>
                            </div>
                          ))}
                        </div>
                        <div>
                          <div style={{ fontSize:12, color:T.muted, marginBottom:8, textTransform:"uppercase", letterSpacing:"1px" }}>Objekt-Details</div>
                          {[
                            ["Zustand",p.condition],
                            ["Energieeffizienz",`Klasse ${p.energy}`],
                            ["Kaufpreisfaktor",`${fak}×`],
                            ["Bruttomietrendite",`${gross}%`],
                          ].map(([l,v])=>(
                            <div key={l} style={{ display:"flex", justifyContent:"space-between", fontSize:12, padding:"5px 0", borderBottom:`1px solid rgba(255,255,255,0.04)` }}>
                              <span style={{color:T.muted}}>{l}</span><span style={{color:T.white,fontWeight:500}}>{v}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                          <div style={{ fontSize:12, color:T.muted, marginBottom:2, textTransform:"uppercase", letterSpacing:"1px" }}>Aktionen</div>
                          <button style={{...css.btnGold,width:"100%",padding:"10px",fontSize:13}} onClick={()=>onAnalyze(p)}>
                            ⊕ Im Analyzer öffnen
                          </button>
                          <a href={p.url} target="_blank" rel="noreferrer" style={{...css.btnOutline,width:"100%",padding:"10px",fontSize:13,textAlign:"center",textDecoration:"none",display:"block"}}>
                            → Original-Angebot ansehen
                          </a>
                          <button style={{...css.btnOutline,width:"100%",padding:"10px",fontSize:13}} onClick={()=>alert("Makler-Anfrage gesendet! Du erhältst innerhalb von 2 Stunden eine Rückmeldung.")}>
                            📞 Makler kontaktieren
                          </button>
                          <div style={{ fontSize:11, color:T.muted, textAlign:"center", marginTop:4 }}>
                            ID: {p.id} · Quelle: <span style={{color:src.color}}>{src.label}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────
const views = ["dashboard","suche","analyzer","compare","coach","guide","makler"];
const viewLabels = { dashboard:"Dashboard", suche:"Objekte finden", analyzer:"Angebots-Analyzer", compare:"Vergleich", coach:"KI-Coach", guide:"Kauf-Guide", makler:"Makler-Portal" };
const navItems = [
  {id:"dashboard",icon:"◈",label:"Dashboard"},
  {id:"suche",icon:"🔎",label:"Objekte finden",badge:"NEU"},
  {id:"analyzer",icon:"⊕",label:"Analyzer"},
  {id:"compare",icon:"⇌",label:"Vergleich"},
  {id:"coach",icon:"◎",label:"KI-Coach",badge:"AI"},
  {id:"guide",icon:"✓",label:"Kauf-Guide"},
  {id:"makler",icon:"◉",label:"Makler-Portal"},
];

export default function App() {
  const [profile, setProfile] = useState(null);
  const [view, setView] = useState("dashboard");
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [analyzerPrefill, setAnalyzerPrefill] = useState(null);

  const activatePro = () => { setProfile(p=>({...p,isPro:true})); setShowUpgrade(false); };

  // Bridge: Objekte finden → Analyzer
  const handleAnalyzeFromSearch = (listing) => {
    setAnalyzerPrefill(listing);
    setView("analyzer");
  };

  if(!profile) return <Onboarding onDone={setProfile}/>;

  return (
    <div style={{ display:"flex", minHeight:"100vh", background:T.navy, fontFamily:"DM Sans, sans-serif", color:T.text }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"/>

      {/* SIDEBAR */}
      <div style={{ width:240, minWidth:240, background:T.navy2, borderRight:`1px solid ${T.goldBorder}`, display:"flex", flexDirection:"column", position:"sticky", top:0, height:"100vh", overflowY:"auto" }}>
        <div style={{ padding:"28px 24px 24px", borderBottom:`1px solid ${T.goldBorder}` }}>
          <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:28, color:T.gold, fontWeight:700, letterSpacing:2 }}>PropIQ</div>
          <div style={{ fontSize:10, color:T.muted, letterSpacing:3, textTransform:"uppercase", marginTop:2 }}>Investment Intelligence</div>
        </div>
        <nav style={{ flex:1, padding:"20px 0" }}>
          {navItems.map(n=>(
            <div key={n.id} onClick={()=>setView(n.id)} style={{ display:"flex", alignItems:"center", gap:12, padding:"13px 24px", cursor:"pointer", borderLeft:`3px solid ${view===n.id?T.gold:"transparent"}`, background:view===n.id?T.goldDim:"transparent", color:view===n.id?T.gold:T.muted, fontSize:14, fontWeight:500, transition:"all 0.2s" }}>
              <span style={{ fontSize:15, width:20, textAlign:"center" }}>{n.icon}</span>
              {n.label}
              {n.badge && <span style={{ marginLeft:"auto", background:n.badge==="AI"?T.gold:"rgba(46,204,143,0.8)", color:T.navy, fontSize:9, fontWeight:700, padding:"2px 6px", borderRadius:10 }}>{n.badge}</span>}
            </div>
          ))}
        </nav>
        <div style={{ padding:20, borderTop:`1px solid ${T.goldBorder}` }}>
          <div onClick={()=>setShowUpgrade(true)} style={{ background:`linear-gradient(135deg,${T.gold},#8B6914)`, borderRadius:8, padding:12, textAlign:"center", cursor:"pointer" }}>
            <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:16, color:T.navy, fontWeight:700 }}>✦ PRO upgraden</div>
            <div style={{ fontSize:11, color:"rgba(8,13,26,0.65)", marginTop:2 }}>19€/Monat · Alles freischalten</div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex:1, overflow:"auto" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"18px 36px", borderBottom:`1px solid rgba(255,255,255,0.05)`, background:T.navy2, position:"sticky", top:0, zIndex:10 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            <div style={{ fontFamily:"Cormorant Garamond,serif", fontSize:22, color:T.white, fontWeight:600 }}>{viewLabels[view]}</div>
            {view==="suche" && <span style={{ fontSize:11, background:"rgba(46,204,143,0.12)", color:T.green, padding:"3px 10px", borderRadius:20, fontWeight:600 }}>● Live-Suche</span>}
          </div>
          <div style={{ display:"flex", gap:10, alignItems:"center" }}>
            <span style={{ fontSize:11, fontWeight:700, padding:"4px 12px", borderRadius:20, background:profile.isPro?T.gold:T.goldDim, color:profile.isPro?T.navy:T.gold }}>{profile.name} · {profile.isPro?"✦ PRO":"Free"}</span>
            <button style={css.btnOutline} onClick={()=>setShowUpgrade(true)}>✦ Pro – 19€/Mo</button>
          </div>
        </div>
        <div style={{ padding:36 }}>
          {view==="dashboard" && <Dashboard profile={profile}/>}
          {view==="suche"     && <ObjekteSuchen profile={profile} onAnalyze={handleAnalyzeFromSearch}/>}
          {view==="analyzer"  && <Analyzer profile={profile} prefill={analyzerPrefill} onSave={()=>{}}/>}
          {view==="compare"   && <Compare profile={profile}/>}
          {view==="coach"     && <Coach profile={profile}/>}
          {view==="guide"     && <Guide/>}
          {view==="makler"    && <Makler onUpgrade={()=>setShowUpgrade(true)}/>}
        </div>
      </div>

      {showUpgrade && <UpgradeModal onClose={()=>setShowUpgrade(false)} onActivate={activatePro}/>}
    </div>
  );
}
