import { useState } from "react";

const sections = ["CTO Verdict", "MVP Plan", "Tech Stack", "Cost Map", "HIRA Path", "6M Roadmap"];

const accent = "#00e5ff";

function Badge({ color, children }) {
  return (
    <span style={{
      background: color + "18", border: `1px solid ${color}40`,
      color, borderRadius: "100px", padding: "3px 10px",
      fontSize: "11px", fontWeight: 600, letterSpacing: "1px",
    }}>{children}</span>
  );
}

function Card({ children, accent: ac = "#00e5ff", style = {} }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.03)",
      border: `1px solid rgba(255,255,255,0.07)`,
      borderLeft: `3px solid ${ac}`,
      borderRadius: "12px", padding: "20px",
      ...style,
    }}>
      {children}
    </div>
  );
}

function Label({ children, color = "rgba(255,255,255,0.4)" }) {
  return <div style={{ color, fontSize: "11px", letterSpacing: "2px", marginBottom: "6px", fontWeight: 600 }}>{children}</div>;
}

function H2({ children, color = "#fff" }) {
  return <div style={{ color, fontSize: "16px", fontWeight: 700, marginBottom: "12px" }}>{children}</div>;
}

function Row({ label, value, valueColor = "#fff", warn }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <span style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", flex: 1 }}>{label}</span>
      <span style={{ color: warn ? "#f87171" : valueColor, fontSize: "13px", fontWeight: 600, textAlign: "right", flex: 1 }}>{value}</span>
    </div>
  );
}

function Pill({ text, color }) {
  return (
    <div style={{
      background: color + "15", border: `1px solid ${color}35`,
      color, borderRadius: "8px", padding: "8px 14px",
      fontSize: "12px", fontWeight: 600,
    }}>{text}</div>
  );
}

function WarnBox({ children }) {
  return (
    <div style={{
      background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.3)",
      borderRadius: "10px", padding: "14px 16px",
      color: "#fbbf24", fontSize: "13px", lineHeight: 1.6,
    }}>
      ⚠️ {children}
    </div>
  );
}

function GreenBox({ children }) {
  return (
    <div style={{
      background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.3)",
      borderRadius: "10px", padding: "14px 16px",
      color: "#34d399", fontSize: "13px", lineHeight: 1.6,
    }}>
      ✓ {children}
    </div>
  );
}

function Phase({ num, title, time, features, color, status }) {
  return (
    <div style={{ display: "flex", gap: "16px" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{
          width: "40px", height: "40px", borderRadius: "50%",
          background: color + "20", border: `2px solid ${color}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          color, fontWeight: 700, fontSize: "14px", flexShrink: 0,
        }}>{num}</div>
        {num < 4 && <div style={{ width: "2px", flex: 1, background: "rgba(255,255,255,0.06)", marginTop: "6px" }} />}
      </div>
      <div style={{ flex: 1, paddingBottom: "24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: "15px" }}>{title}</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <Badge color="#94a3b8">{time}</Badge>
            <Badge color={color}>{status}</Badge>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {features.map(f => (
            <span key={f} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "6px", padding: "4px 10px",
              color: "rgba(255,255,255,0.55)", fontSize: "12px",
            }}>{f}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function CtoVerdict() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(168,85,247,0.08))",
        border: "1px solid rgba(0,229,255,0.2)", borderRadius: "14px", padding: "20px",
      }}>
        <Label color={accent}>CTO HONEST ASSESSMENT</Label>
        <p style={{ color: "#fff", fontSize: "15px", lineHeight: 1.7, margin: 0 }}>
          Vision solid hai. Scope bahut bada hai. <span style={{ color: accent }}>Reality check zaroori hai</span> warna 6 mahine mein 0 client hoga.
        </p>
      </div>

      <WarnBox>
        <strong>"Global Day 1" + "No client confirmed" + "50+ hospitals in 6M"</strong> — ye teen cheezein ek saath dangerous combination hai. Global means English UI + compliance + payment gateways — ye sab MVP mein mat dalo.
      </WarnBox>

      <GreenBox>
        Strong decision: HIRA as chatbot core + No-Code First + Cloud SaaS. Ye teen decisions MVP cost 70% reduce kar denge.
      </GreenBox>

      <Card accent="#f472b6">
        <H2 style={{ color: "#f472b6" }}>3 Hard Truths</H2>
        <Row label="Voice agent 'All use cases'" value="Too broad for MVP. Pick 1." warn />
        <Row label="'All channels equally'" value="WhatsApp first, baaki baad mein." warn />
        <Row label="50+ hospitals in 6M" value="Realistic target: 5–10 paid." warn />
      </Card>

      <Card accent="#34d399">
        <H2 style={{ color: "#34d399" }}>CTO Recommended Pivot</H2>
        <Row label="Geography MVP" value="India first → Global Month 4" valueColor="#34d399" />
        <Row label="Voice MVP" value="Inbound Receptionist only" valueColor="#34d399" />
        <Row label="Comms MVP" value="WhatsApp + SMS" valueColor="#34d399" />
        <Row label="6M target (paid)" value="5–10 hospitals ✓ 50 = unrealistic" valueColor="#34d399" />
        <Row label="Pricing start" value="₹8,000–₹15,000/month + ₹20k setup" valueColor="#34d399" />
      </Card>
    </div>
  );
}

function MvpPlan() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card accent={accent}>
        <Label color={accent}>MVP = 3 FEATURES ONLY</Label>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", marginBottom: "16px" }}>
          Tumne sahi choose kiya. Yahi banao pehle.
        </p>
        {[
          { num: "01", title: "AI Chatbot (HIRA)", desc: "Patient queries, FAQs, dept routing", color: accent, time: "Week 1–2" },
          { num: "02", title: "Appointment Booking", desc: "Doctor slots, auto confirm, reminder", color: "#a855f7", time: "Week 3–4" },
          { num: "03", title: "Multi-Hospital Panel", desc: "Super admin → manage all clients", color: "#34d399", time: "Week 5–6" },
        ].map(item => (
          <div key={item.num} style={{
            display: "flex", gap: "14px", alignItems: "flex-start",
            padding: "14px", background: "rgba(255,255,255,0.03)",
            borderRadius: "10px", marginBottom: "10px",
            border: `1px solid ${item.color}20`,
          }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "8px",
              background: item.color + "20", color: item.color,
              fontWeight: 800, fontSize: "13px",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>{item.num}</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: "14px" }}>{item.title}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "2px" }}>{item.desc}</div>
            </div>
            <Badge color={item.color}>{item.time}</Badge>
          </div>
        ))}
      </Card>

      <Card accent="#fbbf24">
        <Label color="#fbbf24">POST-MVP (Month 2–3)</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {["WhatsApp Bot", "Voice Receptionist", "SMS Reminders", "Report Status", "Analytics Dashboard", "Feedback System"].map(f => (
            <Pill key={f} text={f} color="#fbbf24" />
          ))}
        </div>
      </Card>

      <Card accent="#f472b6">
        <Label color="#f472b6">SCALE PHASE (Month 4–6)</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
          {["Voice Outbound", "Emergency Escalation", "CRM Pipeline", "Staff Scheduler", "AI Reports", "White Label", "Global Payments"].map(f => (
            <Pill key={f} text={f} color="#f472b6" />
          ))}
        </div>
      </Card>
    </div>
  );
}

function TechStack() {
  const layers = [
    {
      layer: "FRONTEND", color: accent,
      items: [
        { name: "Lovable.dev", role: "UI Builder — No-code React", cost: "Already have Pro" },
        { name: "Tailwind CSS", role: "Styling", cost: "Free" },
        { name: "Recharts", role: "Analytics graphs", cost: "Free" },
      ]
    },
    {
      layer: "BACKEND", color: "#a855f7",
      items: [
        { name: "Supabase", role: "DB + Auth + Realtime + Storage", cost: "Free → $25/mo" },
        { name: "Supabase Edge Functions", role: "API logic (no server needed)", cost: "Included" },
        { name: "n8n (self-hosted)", role: "Automation workflows", cost: "~$10/mo VPS" },
      ]
    },
    {
      layer: "AI LAYER", color: "#34d399",
      items: [
        { name: "Claude API (claude-sonnet-4)", role: "Chatbot brain (HIRA)", cost: "~$0.003/call" },
        { name: "Gemini Live API", role: "Voice agent (Hindi/Hinglish)", cost: "Free tier generous" },
        { name: "VAPI.ai", role: "Voice call infrastructure", cost: "$0.05–0.10/min" },
      ]
    },
    {
      layer: "COMMUNICATIONS", color: "#fbbf24",
      items: [
        { name: "Twilio / MSG91", role: "SMS (India)", cost: "~₹0.15/SMS" },
        { name: "WhatsApp Business API", role: "WA automation", cost: "₹0.40–0.70/msg" },
        { name: "Resend", role: "Email notifications", cost: "Free 3k/mo" },
      ]
    },
    {
      layer: "INFRA", color: "#f472b6",
      items: [
        { name: "Vercel", role: "Frontend hosting", cost: "Free → $20/mo" },
        { name: "Cloudflare", role: "CDN + Security", cost: "Free" },
        { name: "Supabase Storage", role: "Files, reports, recordings", cost: "Included" },
      ]
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      {layers.map(l => (
        <Card key={l.layer} accent={l.color}>
          <Label color={l.color}>{l.layer}</Label>
          {l.items.map(item => (
            <div key={item.name} style={{
              display: "flex", justifyContent: "space-between",
              padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
            }}>
              <div>
                <span style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{item.name}</span>
                <span style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px", marginLeft: "8px" }}>{item.role}</span>
              </div>
              <span style={{ color: l.color, fontSize: "12px", whiteSpace: "nowrap", marginLeft: "8px" }}>{item.cost}</span>
            </div>
          ))}
        </Card>
      ))}
    </div>
  );
}

function CostMap() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Card accent="#34d399">
        <Label color="#34d399">MVP BUILD COST (6 weeks)</Label>
        <Row label="Lovable Pro (already have)" value="₹0 extra" valueColor="#34d399" />
        <Row label="Supabase Free Tier" value="₹0" valueColor="#34d399" />
        <Row label="Claude API (testing)" value="~₹500" valueColor="#34d399" />
        <Row label="VAPI (voice testing)" value="~₹800" valueColor="#34d399" />
        <Row label="Domain + misc" value="~₹1,500" valueColor="#34d399" />
        <div style={{ borderTop: "1px solid rgba(52,211,153,0.3)", marginTop: "10px", paddingTop: "10px" }}>
          <Row label="TOTAL MVP BUILD" value="~₹3,000–5,000" valueColor="#34d399" />
        </div>
      </Card>

      <Card accent="#fbbf24">
        <Label color="#fbbf24">MONTHLY RUNNING COST (per 10 hospitals)</Label>
        <Row label="Supabase Pro" value="$25 (~₹2,100)" valueColor="#fbbf24" />
        <Row label="Claude API (10 hospitals)" value="~₹3,000–5,000" valueColor="#fbbf24" />
        <Row label="VAPI voice minutes" value="~₹4,000–8,000" valueColor="#fbbf24" />
        <Row label="WhatsApp API msgs" value="~₹2,000–4,000" valueColor="#fbbf24" />
        <Row label="SMS (MSG91)" value="~₹500–1,500" valueColor="#fbbf24" />
        <Row label="Vercel Pro" value="$20 (~₹1,700)" valueColor="#fbbf24" />
        <div style={{ borderTop: "1px solid rgba(251,191,36,0.3)", marginTop: "10px", paddingTop: "10px" }}>
          <Row label="TOTAL RUNNING (10 clients)" value="~₹15,000–22,000/mo" valueColor="#fbbf24" />
        </div>
      </Card>

      <Card accent={accent}>
        <Label color={accent}>REVENUE vs COST (10 hospitals @ ₹10k/mo)</Label>
        <Row label="Revenue" value="₹1,00,000/mo" valueColor="#34d399" />
        <Row label="Running Cost" value="₹18,000/mo" valueColor="#fbbf24" />
        <Row label="Gross Margin" value="~82%" valueColor={accent} />
        <Row label="Break-even" value="2–3 paid clients" valueColor={accent} />
      </Card>

      <Card accent="#a855f7">
        <Label color="#a855f7">PRICING RECOMMENDATION</Label>
        <Row label="Starter (Clinic)" value="₹5,000/mo + ₹10k setup" valueColor="#a855f7" />
        <Row label="Professional (Hospital)" value="₹12,000/mo + ₹25k setup" valueColor="#a855f7" />
        <Row label="Enterprise (Chain)" value="Custom + Revenue Share" valueColor="#a855f7" />
        <Row label="Global (USD)" value="$99–$299/mo" valueColor="#a855f7" />
      </Card>
    </div>
  );
}

function HiraPath() {
  const steps = [
    { step: "01", title: "HIRA stays as-is", desc: "Existing HTML chatbot — no changes yet", color: "#34d399", done: true },
    { step: "02", title: "Claude API connect karo", desc: "Replace static responses with Claude Sonnet 4", color: accent, done: false },
    { step: "03", title: "Supabase database add karo", desc: "Chat history, patient data, hospital config", color: "#a855f7", done: false },
    { step: "04", title: "Hospital config layer", desc: "Each hospital ka alag context, tone, FAQs", color: "#fbbf24", done: false },
    { step: "05", title: "Admin dashboard banana", desc: "Conversations, analytics, settings — Lovable mein", color: "#f472b6", done: false },
    { step: "06", title: "Multi-hospital wrapper", desc: "HIRA becomes Heera — one platform, many hospitals", color: "#00e5ff", done: false },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div style={{
        background: "linear-gradient(135deg, rgba(0,229,255,0.08), rgba(168,85,247,0.08))",
        border: "1px solid rgba(0,229,255,0.15)", borderRadius: "12px", padding: "16px",
      }}>
        <Label color={accent}>HIRA → HEERA EVOLUTION</Label>
        <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", margin: 0 }}>
          HIRA tera existing asset hai. Isko rebrand mat kar — isko Heera ka brain bana. Zero waste.
        </p>
      </div>

      {steps.map((s, i) => (
        <div key={s.step} style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{
              width: "36px", height: "36px", borderRadius: "50%", flexShrink: 0,
              background: s.done ? s.color + "30" : "rgba(255,255,255,0.04)",
              border: `2px solid ${s.done ? s.color : "rgba(255,255,255,0.1)"}`,
              color: s.done ? s.color : "rgba(255,255,255,0.3)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "12px", fontWeight: 700,
            }}>
              {s.done ? "✓" : s.step}
            </div>
            {i < steps.length - 1 && (
              <div style={{ width: "2px", height: "24px", background: "rgba(255,255,255,0.06)", marginTop: "4px" }} />
            )}
          </div>
          <div style={{
            flex: 1, background: "rgba(255,255,255,0.03)",
            border: `1px solid ${s.done ? s.color + "30" : "rgba(255,255,255,0.06)"}`,
            borderRadius: "10px", padding: "12px 14px", marginBottom: "4px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: s.done ? s.color : "#fff", fontWeight: 600, fontSize: "14px" }}>{s.title}</span>
              {s.done && <Badge color={s.color}>DONE</Badge>}
              {!s.done && <Badge color="rgba(255,255,255,0.3)">PENDING</Badge>}
            </div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "4px" }}>{s.desc}</div>
          </div>
        </div>
      ))}

      <WarnBox>
        HIRA mein Claude API + Supabase pehle integrate karo — ye sabse pehla kaam hai. Baaki sab iske upar build hoga.
      </WarnBox>
    </div>
  );
}

function Roadmap() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Phase
        num={1} color={accent} status="START NOW" time="Week 1–6"
        title="MVP — Core 3 Features"
        features={["HIRA + Claude API", "Supabase DB", "Appointment Booking", "Multi-Hospital Panel", "Basic Admin Dashboard"]}
      />
      <Phase
        num={2} color="#a855f7" status="MONTH 2–3" time="Week 7–12"
        title="Communication Layer"
        features={["WhatsApp Bot", "SMS Reminders", "Voice Receptionist (Inbound)", "Report Status Alerts", "Patient Feedback"]}
      />
      <Phase
        num={3} color="#fbbf24" status="MONTH 4" time="Week 13–16"
        title="Analytics + CRM"
        features={["Analytics Dashboard", "Patient CRM", "Lead Pipeline", "Conversation History", "AI Summaries"]}
      />
      <Phase
        num={4} color="#f472b6" status="MONTH 5–6" time="Week 17–24"
        title="Scale + Global"
        features={["Outbound Voice Calls", "Emergency Escalation", "White Label", "USD Billing (Stripe)", "Global Onboarding", "Staff Scheduler"]}
      />

      <Card accent="#34d399">
        <Label color="#34d399">FIRST CLIENT ACQUISITION STRATEGY</Label>
        {[
          "1 hospital ko FREE demo do — HIRA live dikhao",
          "3 mahine free mein chala — data + testimonial lo",
          "Case study banao → Punjab ke hospitals mein distribute karo",
          "LinkedIn + YouTube: 'AI ne hospital ka receptionist replace kiya'",
          "Referral: ek hospital se doosra hospital aayega",
        ].map((t, i) => (
          <div key={i} style={{
            display: "flex", gap: "10px", padding: "8px 0",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
            color: "rgba(255,255,255,0.7)", fontSize: "13px",
          }}>
            <span style={{ color: "#34d399", fontWeight: 700 }}>→</span> {t}
          </div>
        ))}
      </Card>
    </div>
  );
}

export default function HeeraBlueprint() {
  const [active, setActive] = useState(0);

  const views = [<CtoVerdict />, <MvpPlan />, <TechStack />, <CostMap />, <HiraPath />, <Roadmap />];

  return (
    <div style={{
      minHeight: "100vh", background: "#060d14",
      fontFamily: "'DM Mono', monospace", color: "#fff",
    }}>
      {/* Header */}
      <div style={{
        padding: "24px 20px 0",
        background: "linear-gradient(180deg, rgba(0,229,255,0.06) 0%, transparent 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}>
        <div style={{ maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <div style={{
              width: "8px", height: "8px", borderRadius: "50%",
              background: accent, boxShadow: `0 0 10px ${accent}`,
            }} />
            <span style={{ color: accent, fontSize: "11px", letterSpacing: "3px" }}>HEERA AI · BLUEPRINT v1.0</span>
          </div>
          <h1 style={{ fontSize: "clamp(22px, 5vw, 30px)", fontWeight: 800, margin: "0 0 4px" }}>
            Healthcare SaaS Architecture
          </h1>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "13px", margin: "0 0 20px" }}>
            Based on your 13 discovery answers · CTO-reviewed
          </p>

          {/* Nav */}
          <div style={{ display: "flex", gap: "4px", overflowX: "auto", paddingBottom: "0" }}>
            {sections.map((s, i) => (
              <button key={s} onClick={() => setActive(i)} style={{
                padding: "10px 16px", border: "none", cursor: "pointer",
                background: active === i ? accent + "15" : "transparent",
                borderBottom: `2px solid ${active === i ? accent : "transparent"}`,
                color: active === i ? accent : "rgba(255,255,255,0.4)",
                fontSize: "12px", fontWeight: 600, letterSpacing: "1px",
                whiteSpace: "nowrap", transition: "all 0.2s",
                fontFamily: "'DM Mono', monospace",
              }}>{s.toUpperCase()}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "24px 20px 40px" }}>
        {views[active]}
      </div>
    </div>
  );
}
