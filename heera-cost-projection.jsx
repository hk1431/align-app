import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart, CartesianGrid } from "recharts";

const ACCENT = "#00e5ff";

// ─── DATA ────────────────────────────────────────────────────────────────────

const phases = [
  {
    id: 1,
    name: "MVP Core",
    color: "#00e5ff",
    weeks: "Week 1–6",
    duration: 6,
    effort: "40 hrs/week",
    status: "START NOW",
    devCost: 0,
    features: [
      { name: "HIRA + Claude API integration", days: 5, cost: 0, tool: "Lovable + Claude API" },
      { name: "Supabase DB setup + Auth", days: 4, cost: 0, tool: "Supabase Free" },
      { name: "Appointment Booking system", days: 8, cost: 0, tool: "Lovable + Supabase" },
      { name: "Multi-Hospital Panel (Super Admin)", days: 7, cost: 0, tool: "Lovable" },
      { name: "Basic Admin Dashboard", days: 4, cost: 0, tool: "Lovable" },
      { name: "Hospital onboarding flow", days: 3, cost: 0, tool: "Lovable + Supabase" },
    ],
    runningCost: { min: 2000, max: 5000 },
    milestones: ["HIRA live on Claude API", "First demo-ready product", "1 free hospital pilot"],
  },
  {
    id: 2,
    name: "Communication Layer",
    color: "#a855f7",
    weeks: "Week 7–12",
    duration: 6,
    effort: "35 hrs/week",
    status: "MONTH 2–3",
    devCost: 0,
    features: [
      { name: "WhatsApp Business API integration", days: 6, cost: 3000, tool: "MSG91 / Interakt" },
      { name: "SMS reminder automation", days: 3, cost: 1000, tool: "MSG91" },
      { name: "VAPI Voice Receptionist (Inbound)", days: 8, cost: 2000, tool: "VAPI + Gemini" },
      { name: "Report status notification engine", days: 4, cost: 0, tool: "Supabase Functions" },
      { name: "Patient feedback collection", days: 3, cost: 0, tool: "Lovable + Supabase" },
      { name: "Email notification system", days: 2, cost: 0, tool: "Resend (free)" },
    ],
    runningCost: { min: 12000, max: 22000 },
    milestones: ["WhatsApp bot live", "Voice receptionist working", "First paid client possible"],
  },
  {
    id: 3,
    name: "Analytics + CRM",
    color: "#fbbf24",
    weeks: "Week 13–16",
    duration: 4,
    effort: "30 hrs/week",
    status: "MONTH 4",
    devCost: 0,
    features: [
      { name: "Analytics dashboard (charts, KPIs)", days: 6, cost: 0, tool: "Lovable + Recharts" },
      { name: "Patient CRM + pipeline", days: 5, cost: 0, tool: "Lovable + Supabase" },
      { name: "AI conversation history + search", days: 4, cost: 0, tool: "Supabase + Claude" },
      { name: "AI call summaries", days: 3, cost: 0, tool: "Claude API" },
      { name: "Lead management system", days: 4, cost: 0, tool: "Lovable + Supabase" },
    ],
    runningCost: { min: 18000, max: 30000 },
    milestones: ["Full analytics live", "CRM operational", "Target: 3–5 paid hospitals"],
  },
  {
    id: 4,
    name: "Scale + Global",
    color: "#f472b6",
    weeks: "Week 17–24",
    duration: 8,
    effort: "30 hrs/week",
    status: "MONTH 5–6",
    devCost: 0,
    features: [
      { name: "Outbound voice calling (follow-ups)", days: 7, cost: 3000, tool: "VAPI outbound" },
      { name: "Emergency escalation system", days: 5, cost: 0, tool: "VAPI + Supabase" },
      { name: "White label + custom branding", days: 5, cost: 0, tool: "Lovable" },
      { name: "Stripe / Razorpay billing", days: 5, cost: 2000, tool: "Stripe + Razorpay" },
      { name: "Staff scheduling assistant", days: 6, cost: 0, tool: "Claude + Supabase" },
      { name: "Global multilingual support", days: 5, cost: 0, tool: "Claude API" },
      { name: "HIPAA-style audit logs", days: 4, cost: 0, tool: "Supabase" },
      { name: "API documentation + webhooks", days: 4, cost: 0, tool: "Custom" },
    ],
    runningCost: { min: 25000, max: 45000 },
    milestones: ["White label ready", "Global payment working", "Target: 8–12 paid hospitals"],
  },
];

const monthlyRunning = [
  { month: "M1", infra: 1200, ai: 800, comms: 0, total: 2000, rev: 0 },
  { month: "M2", infra: 2000, ai: 2000, comms: 3000, total: 7000, rev: 0 },
  { month: "M3", infra: 2500, ai: 3000, comms: 5000, total: 10500, rev: 10000 },
  { month: "M4", infra: 3000, ai: 5000, comms: 8000, total: 16000, rev: 30000 },
  { month: "M5", infra: 4000, ai: 8000, comms: 10000, total: 22000, rev: 60000 },
  { month: "M6", infra: 5000, ai: 12000, comms: 13000, total: 30000, rev: 100000 },
];

const toolCosts = [
  { tool: "Lovable Pro", type: "Already paid", monthly: 0, annual: 0, color: "#34d399" },
  { tool: "Supabase Free → Pro", type: "Infra", monthly: 2100, annual: 25200, color: "#00e5ff" },
  { tool: "Claude API (Sonnet 4)", type: "AI", monthly: 3000, annual: 36000, color: "#a855f7", note: "~10 hospitals, 500 msgs/day" },
  { tool: "VAPI Voice", type: "Voice", monthly: 5000, annual: 60000, color: "#fbbf24", note: "~2000 min/mo" },
  { tool: "Gemini Live API", type: "AI Voice", monthly: 1000, annual: 12000, color: "#34d399", note: "Backup / Hindi" },
  { tool: "MSG91 WhatsApp", type: "Comms", monthly: 3000, annual: 36000, color: "#f472b6", note: "~5000 msgs/mo" },
  { tool: "MSG91 SMS", type: "Comms", monthly: 1000, annual: 12000, color: "#f472b6" },
  { tool: "Resend Email", type: "Comms", monthly: 0, annual: 0, color: "#34d399", note: "Free 3k/mo" },
  { tool: "Vercel Pro", type: "Infra", monthly: 1700, annual: 20400, color: "#00e5ff" },
  { tool: "Cloudflare", type: "Infra", monthly: 0, annual: 0, color: "#34d399", note: "Free" },
  { tool: "n8n (VPS)", type: "Automation", monthly: 800, annual: 9600, color: "#94a3b8" },
  { tool: "Stripe / Razorpay", type: "Billing", monthly: 0, annual: 0, color: "#94a3b8", note: "2–3% per transaction" },
];

const revenueScenarios = [
  {
    name: "Conservative",
    color: "#94a3b8",
    desc: "2–3 paid hospitals by M6",
    m3: 10000, m6: 30000, m12: 80000,
    hospitals6m: 3,
  },
  {
    name: "Realistic",
    color: "#fbbf24",
    desc: "5–8 paid hospitals by M6",
    m3: 20000, m6: 80000, m12: 200000,
    hospitals6m: 8,
  },
  {
    name: "Optimistic",
    color: "#34d399",
    desc: "10–15 hospitals by M6",
    m3: 40000, m6: 150000, m12: 400000,
    hospitals6m: 15,
  },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

const tt = (v) => `₹${v.toLocaleString("en-IN")}`;

function Tab({ label, active, onClick, color = ACCENT }) {
  return (
    <button onClick={onClick} style={{
      padding: "9px 16px", border: "none", cursor: "pointer", fontFamily: "'DM Mono', monospace",
      background: active ? color + "15" : "transparent",
      borderBottom: `2px solid ${active ? color : "transparent"}`,
      color: active ? color : "rgba(255,255,255,0.35)",
      fontSize: "11px", fontWeight: 700, letterSpacing: "1.5px", whiteSpace: "nowrap",
      transition: "all 0.2s",
    }}>{label}</button>
  );
}

function Badge({ children, color }) {
  return (
    <span style={{
      background: color + "18", border: `1px solid ${color}40`,
      color, borderRadius: "100px", padding: "3px 10px",
      fontSize: "10px", fontWeight: 700, letterSpacing: "1px", whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

function StatCard({ label, value, sub, color = ACCENT }) {
  return (
    <div style={{
      flex: "1 1 140px",
      background: "rgba(255,255,255,0.03)", border: `1px solid ${color}25`,
      borderRadius: "12px", padding: "16px",
    }}>
      <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "10px", letterSpacing: "2px", marginBottom: "8px" }}>{label}</div>
      <div style={{ color, fontSize: "20px", fontWeight: 800 }}>{value}</div>
      {sub && <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px", marginTop: "4px" }}>{sub}</div>}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0f1923", border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "10px", padding: "12px 16px", fontSize: "12px",
    }}>
      <div style={{ color: "rgba(255,255,255,0.5)", marginBottom: "6px" }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ color: p.color, marginBottom: "3px" }}>
          {p.name}: ₹{Number(p.value).toLocaleString("en-IN")}
        </div>
      ))}
    </div>
  );
};

// ─── VIEWS ───────────────────────────────────────────────────────────────────

function TimelineView() {
  const [open, setOpen] = useState(null);
  const totalWeeks = 24;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Summary stats */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <StatCard label="TOTAL DURATION" value="24 Weeks" sub="6 months to full product" color={ACCENT} />
        <StatCard label="MVP READY" value="6 Weeks" sub="Demo + pilot possible" color="#34d399" />
        <StatCard label="PAID CLIENT READY" value="Week 10–12" sub="After comms layer" color="#fbbf24" />
        <StatCard label="FULL SCALE" value="Week 24" sub="Global ready" color="#f472b6" />
      </div>

      {/* Gantt-style timeline */}
      <div style={{
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
        borderRadius: "14px", padding: "20px", overflowX: "auto",
      }}>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px", letterSpacing: "2px", marginBottom: "16px" }}>
          24-WEEK GANTT TIMELINE
        </div>

        {/* Week markers */}
        <div style={{ display: "flex", marginBottom: "12px", marginLeft: "130px" }}>
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} style={{
              flex: 1, textAlign: "center",
              color: "rgba(255,255,255,0.2)", fontSize: "9px",
              borderLeft: i % 4 === 0 ? "1px solid rgba(255,255,255,0.06)" : "none",
              paddingLeft: i % 4 === 0 ? "2px" : 0,
            }}>
              {i % 4 === 0 ? `W${i + 1}` : ""}
            </div>
          ))}
        </div>

        {phases.map(ph => {
          const startWeek = ph.id === 1 ? 0 : ph.id === 2 ? 6 : ph.id === 3 ? 12 : 16;
          const endWeek = startWeek + ph.duration;
          return (
            <div key={ph.id} style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
              <div style={{ width: "120px", flexShrink: 0, color: "rgba(255,255,255,0.6)", fontSize: "11px", paddingRight: "10px" }}>
                {ph.name}
              </div>
              <div style={{ flex: 1, position: "relative", height: "28px" }}>
                {/* Background track */}
                <div style={{
                  position: "absolute", inset: "8px 0",
                  background: "rgba(255,255,255,0.03)", borderRadius: "4px",
                }} />
                {/* Phase bar */}
                <div style={{
                  position: "absolute",
                  left: `${(startWeek / 24) * 100}%`,
                  width: `${(ph.duration / 24) * 100}%`,
                  top: "4px", bottom: "4px",
                  background: `linear-gradient(90deg, ${ph.color}cc, ${ph.color}66)`,
                  borderRadius: "6px",
                  display: "flex", alignItems: "center", paddingLeft: "10px",
                }}>
                  <span style={{ color: "#fff", fontSize: "10px", fontWeight: 700, whiteSpace: "nowrap" }}>
                    {ph.weeks}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Milestones */}
        <div style={{ display: "flex", alignItems: "center", marginTop: "16px" }}>
          <div style={{ width: "120px", flexShrink: 0, color: "rgba(255,255,255,0.3)", fontSize: "10px" }}>MILESTONES</div>
          <div style={{ flex: 1, position: "relative", height: "20px" }}>
            {[
              { week: 6, label: "Demo Ready", color: ACCENT },
              { week: 12, label: "First Paid", color: "#a855f7" },
              { week: 16, label: "CRM Live", color: "#fbbf24" },
              { week: 24, label: "Global", color: "#f472b6" },
            ].map(m => (
              <div key={m.week} style={{
                position: "absolute",
                left: `${((m.week - 0.5) / 24) * 100}%`,
                top: 0, bottom: 0,
                display: "flex", flexDirection: "column", alignItems: "center",
              }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: m.color, flexShrink: 0 }} />
                <div style={{ color: m.color, fontSize: "8px", whiteSpace: "nowrap", marginTop: "2px" }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Phase cards */}
      {phases.map(ph => (
        <div key={ph.id} style={{
          background: "rgba(255,255,255,0.02)", border: `1px solid ${ph.color}25`,
          borderRadius: "14px", overflow: "hidden",
        }}>
          <div
            onClick={() => setOpen(open === ph.id ? null : ph.id)}
            style={{
              display: "flex", alignItems: "center", justifyContent: "space-between",
              padding: "16px 20px", cursor: "pointer",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                width: "32px", height: "32px", borderRadius: "8px",
                background: ph.color + "20", color: ph.color,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontWeight: 800, fontSize: "14px",
              }}>{ph.id}</div>
              <div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "14px" }}>Phase {ph.id}: {ph.name}</div>
                <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "11px" }}>{ph.weeks} · {ph.duration} weeks · {ph.effort}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <Badge color={ph.color}>{ph.status}</Badge>
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "16px" }}>{open === ph.id ? "▲" : "▼"}</span>
            </div>
          </div>

          {open === ph.id && (
            <div style={{ borderTop: `1px solid ${ph.color}20`, padding: "16px 20px" }}>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "14px" }}>
                <StatCard label="RUNNING COST" value={`₹${ph.runningCost.min.toLocaleString()}–${ph.runningCost.max.toLocaleString()}/mo`} color={ph.color} />
                <StatCard label="FEATURES" value={ph.features.length} sub="deliverables" color={ph.color} />
              </div>

              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px", letterSpacing: "2px", marginBottom: "10px" }}>FEATURE BREAKDOWN</div>
              {ph.features.map(f => (
                <div key={f.name} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)",
                }}>
                  <div>
                    <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "12px" }}>{f.name}</div>
                    <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "11px" }}>{f.tool}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: ph.color, fontSize: "12px", fontWeight: 600 }}>{f.days} days</div>
                    {f.cost > 0 && <div style={{ color: "#fbbf24", fontSize: "11px" }}>+₹{f.cost.toLocaleString()} setup</div>}
                  </div>
                </div>
              ))}

              <div style={{ marginTop: "14px" }}>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px", letterSpacing: "2px", marginBottom: "8px" }}>MILESTONES</div>
                {ph.milestones.map(m => (
                  <div key={m} style={{ display: "flex", gap: "8px", padding: "5px 0", color: "rgba(255,255,255,0.55)", fontSize: "12px" }}>
                    <span style={{ color: ph.color }}>✓</span> {m}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function CostView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* One-time costs */}
      <div style={{
        background: "rgba(52,211,153,0.05)", border: "1px solid rgba(52,211,153,0.2)",
        borderRadius: "14px", padding: "20px",
      }}>
        <div style={{ color: "#34d399", fontSize: "10px", letterSpacing: "2px", marginBottom: "12px" }}>ONE-TIME / SETUP COSTS</div>
        {[
          ["Lovable Pro", "Already subscribed", "₹0"],
          ["WhatsApp API registration", "One-time setup", "₹3,000"],
          ["VAPI setup + testing", "First month credits", "₹2,000"],
          ["Razorpay / Stripe setup", "Payment gateway", "₹1,000"],
          ["Domain + SSL", "heera.ai or similar", "₹1,500"],
          ["Logo + branding assets", "Canva / AI tools", "₹500"],
          ["Beta testing budget", "API calls during dev", "₹2,000"],
        ].map(([name, note, cost]) => (
          <div key={name} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px" }}>{name}</div>
              <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "11px" }}>{note}</div>
            </div>
            <div style={{ color: cost === "₹0" ? "#34d399" : "#fbbf24", fontWeight: 700, fontSize: "13px" }}>{cost}</div>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgba(52,211,153,0.3)" }}>
          <span style={{ color: "#34d399", fontWeight: 700 }}>TOTAL ONE-TIME</span>
          <span style={{ color: "#34d399", fontWeight: 800, fontSize: "18px" }}>₹10,000</span>
        </div>
      </div>

      {/* Tool monthly breakdown */}
      <div style={{
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "14px", padding: "20px",
      }}>
        <div style={{ color: ACCENT, fontSize: "10px", letterSpacing: "2px", marginBottom: "14px" }}>MONTHLY TOOL COSTS (at 10 hospitals)</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
            <thead>
              <tr style={{ color: "rgba(255,255,255,0.3)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Tool", "Type", "Monthly", "Annual"].map(h => (
                  <th key={h} style={{ textAlign: "left", padding: "6px 8px", fontWeight: 600, letterSpacing: "1px", fontSize: "10px" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {toolCosts.map(t => (
                <tr key={t.tool} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                  <td style={{ padding: "9px 8px" }}>
                    <div style={{ color: "rgba(255,255,255,0.7)" }}>{t.tool}</div>
                    {t.note && <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "10px" }}>{t.note}</div>}
                  </td>
                  <td style={{ padding: "9px 8px" }}><Badge color={t.color}>{t.type}</Badge></td>
                  <td style={{ padding: "9px 8px", color: t.monthly === 0 ? "#34d399" : "#fff", fontWeight: 600 }}>
                    {t.monthly === 0 ? "FREE" : `₹${t.monthly.toLocaleString()}`}
                  </td>
                  <td style={{ padding: "9px 8px", color: "rgba(255,255,255,0.4)" }}>
                    {t.annual === 0 ? "—" : `₹${t.annual.toLocaleString()}`}
                  </td>
                </tr>
              ))}
              <tr style={{ borderTop: "1px solid rgba(0,229,255,0.3)" }}>
                <td colSpan={2} style={{ padding: "12px 8px", color: ACCENT, fontWeight: 700 }}>TOTAL (10 hospitals)</td>
                <td style={{ padding: "12px 8px", color: ACCENT, fontWeight: 800, fontSize: "16px" }}>₹17,600/mo</td>
                <td style={{ padding: "12px 8px", color: ACCENT, fontWeight: 700 }}>₹2,11,200/yr</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Cost vs Revenue chart */}
      <div style={{
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "14px", padding: "20px",
      }}>
        <div style={{ color: "#fbbf24", fontSize: "10px", letterSpacing: "2px", marginBottom: "16px" }}>COST vs REVENUE PROJECTION (6 MONTHS)</div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={monthlyRunning} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 11 }} />
            <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 10 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="total" name="Running Cost" stroke="#f87171" fill="rgba(248,113,113,0.1)" strokeWidth={2} />
            <Area type="monotone" dataKey="rev" name="Revenue" stroke="#34d399" fill="rgba(52,211,153,0.1)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", marginTop: "10px" }}>
          <div style={{ display: "flex", gap: "6px", alignItems: "center", color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>
            <div style={{ width: "24px", height: "2px", background: "#34d399" }} /> Revenue
          </div>
          <div style={{ display: "flex", gap: "6px", alignItems: "center", color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>
            <div style={{ width: "24px", height: "2px", background: "#f87171" }} /> Running Cost
          </div>
        </div>
      </div>

      {/* Per-hospital cost */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <StatCard label="COST PER HOSPITAL/MO" value="₹1,760" sub="at 10 hospitals scale" color={ACCENT} />
        <StatCard label="CHARGE PER HOSPITAL" value="₹10,000+" sub="recommended minimum" color="#34d399" />
        <StatCard label="GROSS MARGIN" value="82%" sub="at ₹10k/hospital" color="#a855f7" />
        <StatCard label="BREAK-EVEN" value="2 clients" sub="to cover all costs" color="#fbbf24" />
      </div>
    </div>
  );
}

function RevenueView() {
  const chartData = [
    { month: "M1", cons: 0, real: 0, opt: 0 },
    { month: "M2", cons: 0, real: 0, opt: 0 },
    { month: "M3", cons: 10000, real: 20000, opt: 40000 },
    { month: "M4", cons: 15000, real: 40000, opt: 80000 },
    { month: "M5", cons: 22000, real: 60000, opt: 120000 },
    { month: "M6", cons: 30000, real: 80000, opt: 150000 },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "14px", padding: "20px",
      }}>
        <div style={{ color: "#34d399", fontSize: "10px", letterSpacing: "2px", marginBottom: "16px" }}>3 REVENUE SCENARIOS (6 MONTHS)</div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 11 }} />
            <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fontSize: 10 }} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="cons" name="Conservative" stroke="#94a3b8" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="real" name="Realistic" stroke="#fbbf24" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="opt" name="Optimistic" stroke="#34d399" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {revenueScenarios.map(s => (
        <div key={s.name} style={{
          background: s.color + "08", border: `1px solid ${s.color}25`,
          borderRadius: "14px", padding: "18px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
            <div>
              <span style={{ color: s.color, fontWeight: 700, fontSize: "15px" }}>{s.name}</span>
              <div style={{ color: "rgba(255,255,255,0.35)", fontSize: "12px", marginTop: "2px" }}>{s.desc}</div>
            </div>
            <Badge color={s.color}>{s.hospitals6m} hospitals</Badge>
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {[["M3 Revenue", tt(s.m3)], ["M6 Revenue", tt(s.m6)], ["M12 Revenue", tt(s.m12)]].map(([l, v]) => (
              <div key={l} style={{
                flex: "1 1 80px", background: "rgba(255,255,255,0.03)",
                borderRadius: "8px", padding: "10px 12px",
              }}>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "10px", letterSpacing: "1px" }}>{l}</div>
                <div style={{ color: s.color, fontWeight: 700, fontSize: "14px", marginTop: "4px" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Pricing table */}
      <div style={{
        background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: "14px", padding: "20px",
      }}>
        <div style={{ color: "#a855f7", fontSize: "10px", letterSpacing: "2px", marginBottom: "14px" }}>RECOMMENDED PRICING TIERS</div>
        {[
          { tier: "Starter", target: "Small Clinic 1–2 docs", setup: "₹10,000", monthly: "₹5,000/mo", features: "Chatbot + Appointments + SMS", color: "#94a3b8" },
          { tier: "Professional", target: "Mid-size Hospital", setup: "₹25,000", monthly: "₹12,000/mo", features: "+ Voice + WhatsApp + Analytics", color: ACCENT },
          { tier: "Enterprise", target: "Hospital Chain / Global", setup: "Custom", monthly: "Custom / $199+", features: "Full suite + White label + API", color: "#a855f7" },
        ].map(t => (
          <div key={t.tier} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", gap: "10px", flexWrap: "wrap",
          }}>
            <div style={{ flex: 2 }}>
              <div style={{ color: t.color, fontWeight: 700, fontSize: "13px" }}>{t.tier}</div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px" }}>{t.target}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px", marginTop: "2px" }}>{t.features}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ color: "#fff", fontWeight: 600 }}>{t.monthly}</div>
              <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px" }}>Setup: {t.setup}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryView() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{
        background: `linear-gradient(135deg, ${ACCENT}10, rgba(168,85,247,0.1))`,
        border: `1px solid ${ACCENT}25`, borderRadius: "14px", padding: "20px",
      }}>
        <div style={{ color: ACCENT, fontSize: "10px", letterSpacing: "2px", marginBottom: "10px" }}>CTO FINAL SUMMARY</div>
        <div style={{ color: "#fff", fontSize: "15px", fontWeight: 700, lineHeight: 1.6 }}>
          ₹10k invest karo. 6 weeks mein MVP ready hoga.<br />
          <span style={{ color: ACCENT }}>2 clients = break-even.</span> 10 clients = ₹82k/mo profit.
        </div>
      </div>

      {[
        { label: "One-Time Build Cost", value: "~₹10,000", color: "#34d399", sub: "With no-code stack" },
        { label: "Monthly Cost (MVP stage)", value: "₹2,000–5,000", color: ACCENT, sub: "0–2 hospitals" },
        { label: "Monthly Cost (10 hospitals)", value: "₹17,600", color: "#fbbf24", sub: "Full stack running" },
        { label: "Monthly Cost (50 hospitals)", value: "₹65,000–80,000", color: "#a855f7", sub: "Scale infra" },
        { label: "Revenue at 10 hospitals", value: "₹1,00,000/mo", color: "#34d399", sub: "₹10k/hospital avg" },
        { label: "Revenue at 50 hospitals", value: "₹5,00,000/mo", color: "#34d399", sub: "₹10k avg" },
        { label: "Gross Margin", value: "82%", color: ACCENT, sub: "After all costs" },
        { label: "Break-even", value: "2 Paid Clients", color: "#fbbf24", sub: "Month 3 possible" },
        { label: "MVP Timeline", value: "6 Weeks", color: "#34d399", sub: "HIRA + Booking + Panel" },
        { label: "Full Product Timeline", value: "24 Weeks", color: "#a855f7", sub: "All 20+ features" },
        { label: "First Demo", value: "Week 2", color: ACCENT, sub: "HIRA on Claude API" },
        { label: "First Paid Client", value: "Week 10–12", color: "#fbbf24", sub: "After comms layer" },
      ].map(item => (
        <div key={item.label} style={{
          display: "flex", justifyContent: "space-between", alignItems: "center",
          padding: "12px 16px",
          background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
          borderLeft: `3px solid ${item.color}`, borderRadius: "10px",
        }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "12px" }}>{item.label}</div>
            <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "10px" }}>{item.sub}</div>
          </div>
          <div style={{ color: item.color, fontWeight: 800, fontSize: "15px" }}>{item.value}</div>
        </div>
      ))}

      <div style={{
        background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.25)",
        borderRadius: "12px", padding: "16px",
        color: "#fbbf24", fontSize: "13px", lineHeight: 1.7,
      }}>
        ⚡ <strong>Next Action:</strong> HIRA mein Claude API + Supabase integrate karo. Ye pehla kaam hai — iske baad sab build hoga. Ready ho toh bol.
      </div>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────

const tabs = ["Timeline", "Cost Breakdown", "Revenue", "Summary"];
const views = [TimelineView, CostView, RevenueView, SummaryView];

export default function HeeraCostProjection() {
  const [active, setActive] = useState(0);
  const View = views[active];

  return (
    <div style={{
      minHeight: "100vh", background: "#060d14",
      fontFamily: "'DM Mono', monospace", color: "#fff",
    }}>
      {/* Header */}
      <div style={{
        background: "rgba(0,229,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "20px 20px 0",
      }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
            <span style={{ color: ACCENT, fontSize: "10px", letterSpacing: "3px" }}>HEERA AI · COST + TIME PROJECTION</span>
          </div>
          <h1 style={{ fontSize: "clamp(18px, 4vw, 26px)", fontWeight: 800, margin: "0 0 4px" }}>
            Full Projection Dashboard
          </h1>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px", margin: "0 0 18px" }}>
            24-week roadmap · ₹10k build · 82% margin · Break-even at 2 clients
          </p>
          <div style={{ display: "flex", gap: "2px", overflowX: "auto" }}>
            {tabs.map((t, i) => <Tab key={t} label={t.toUpperCase()} active={active === i} onClick={() => setActive(i)} />)}
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: "700px", margin: "0 auto", padding: "24px 20px 60px" }}>
        <View />
      </div>
    </div>
  );
}
