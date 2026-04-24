import { useState } from "react";

const phases = [
  {
    id: 1,
    month: "Month 1",
    label: "FOUNDATION",
    color: "#00B4D8",
    bg: "#001B2E",
    accent: "#00B4D8",
    icon: "⬡",
    tagline: "Build the base everything else stands on",
    skills: [
      "Linux CLI — navigation, permissions, processes, users",
      "Networking — OSI model, TCP/IP, DNS, HTTP/S, DHCP",
      "Python basics — loops, functions, file I/O, requests library",
      "Git & GitHub — commit, branch, pull requests, README",
      "Virtualization — VirtualBox + Kali Linux + Ubuntu VM",
      "CIA Triad — confidentiality, integrity, availability",
    ],
    tools: ["VirtualBox", "Kali Linux", "Ubuntu Server", "Git", "VS Code", "TryHackMe"],
    resources: ["TryHackMe Pre-Security path", "OverTheWire: Bandit", "Professor Messer YouTube"],
    checkpoint: "You can navigate Linux CLI confidently, explain OSI model, write a Python port scanner, and have a public GitHub repo.",
  },
  {
    id: 2,
    month: "Month 2",
    label: "CLOUD CORE",
    color: "#7B2FBE",
    bg: "#120B1E",
    accent: "#A855F7",
    icon: "◈",
    tagline: "Own the cloud environment",
    skills: [
      "AWS Free Tier — EC2, S3, IAM, VPC, CloudTrail",
      "IAM — users, roles, policies, least privilege principle",
      "VPC — subnets, security groups, NACLs, internet gateway",
      "Terraform basics — resources, variables, state, plan/apply",
      "Shared Responsibility Model — what AWS vs. you secure",
      "Encryption at rest and in transit (KMS, TLS)",
    ],
    tools: ["AWS Free Tier", "Terraform", "AWS CLI", "IAM Policy Simulator", "AWS Config"],
    resources: ["AWS Skill Builder (free)", "Terraform docs (terraform.io)", "A Cloud Guru"],
    checkpoint: "You can deploy a VPC + EC2 + S3 using Terraform, configure IAM with least privilege, and explain the shared responsibility model.",
  },
];

export default function DevSecOpsRoadmap() {
  const [activePhase, setActivePhase] = useState(1);

  const phase = phases.find((p) => p.id === activePhase);

  return (
    <div style={{
      minHeight: "100vh",
      background: "#050A0F",
      color: "#E2E8F0",
      fontFamily: "'DM Mono', 'Fira Code', 'Courier New', monospace",
      overflowX: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0A0F16; }
        ::-webkit-scrollbar-thumb { background: #1E3A5F; border-radius: 2px; }
        .phase-btn { cursor: pointer; transition: all 0.2s; border: none; background: none; }
        .phase-btn:hover { opacity: 0.85; transform: translateY(-1px); }
        .tag { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 11px; letter-spacing: 0.05em; font-weight: 500; }
        .fade-in { animation: fadeIn 0.3s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .phase-nav { display: flex; gap: 8px; flex-wrap: wrap; }
        @media (max-width: 600px) { .phase-nav { gap: 6px; } }
      `}</style>

      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #050A0F 0%, #0A1628 50%, #050A0F 100%)",
        borderBottom: "1px solid #0E2340",
        padding: "48px 24px 40px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 16 }}>
            <span className="tag" style={{ background: "#001B2E", color: "#00B4D8", border: "1px solid #00B4D820" }}>Cloud Security</span>
            <span className="tag" style={{ background: "#1A0A00", color: "#FB923C", border: "1px solid #FB923C20" }}>DevSecOps</span>
            <span className="tag" style={{ background: "#0A001A", color: "#A855F7", border: "1px solid #A855F720" }}>6 Months</span>
          </div>
          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(28px, 5vw, 52px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#F1F5F9",
            marginBottom: 12,
          }}>
            Your 6-Month DevSecOps Roadmap
          </h1>
          <p style={{ color: "#64748B", fontSize: 15, maxWidth: 520, margin: "0 auto", lineHeight: 1.6 }}>
            Phase-by-phase plan to land your first Cloud Security / DevSecOps role.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 16px 80px" }}>

        {/* PHASE NAVIGATOR */}
        <div style={{ padding: "32px 0 24px" }}>
          <p style={{ fontSize: 11, color: "#475569", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>Select Phase</p>
          <div className="phase-nav">
            {phases.map((p) => (
              <button
                key={p.id}
                className="phase-btn"
                onClick={() => setActivePhase(p.id)}
                style={{
                  padding: "10px 18px",
                  borderRadius: 8,
                  border: activePhase === p.id ? `1.5px solid ${p.color}` : "1.5px solid #0E2340",
                  background: activePhase === p.id ? `${p.color}18` : "#080E16",
                  color: activePhase === p.id ? p.color : "#475569",
                  fontSize: 12,
                  fontFamily: "inherit",
                  fontWeight: activePhase === p.id ? 600 : 400,
                  letterSpacing: "0.04em",
                }}
              >
                {p.month} — {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* PHASE DETAIL */}
        {phase && (
          <div className="fade-in" style={{
            background: "#080E16",
            border: `1px solid ${phase.color}22`,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 32,
          }}>
            {/* phase header band */}
            <div style={{
              background: `linear-gradient(135deg, ${phase.color}22 0%, ${phase.bg} 60%)`,
              borderBottom: `1px solid ${phase.color}30`,
              padding: "28px 28px 24px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              flexWrap: "wrap",
              gap: 12,
            }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <span style={{ fontSize: 24, color: phase.color }}>{phase.icon}</span>
                  <span style={{ fontSize: 12, color: phase.color, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>
                    Phase {phase.id} · {phase.month}
                  </span>
                </div>
                <h2 style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 26,
                  fontWeight: 700,
                  color: "#F1F5F9",
                  letterSpacing: "-0.01em",
                  marginBottom: 6,
                }}>
                  {phase.label}
                </h2>
                <p style={{ color: "#64748B", fontSize: 13 }}>{phase.tagline}</p>
              </div>
            </div>

            <div style={{ padding: 28 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
                {/* skills */}
                <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                  <p style={{ fontSize: 11, color: phase.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>Skills</p>
                  {phase.skills.map((s, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{ color: phase.color, fontSize: 14, marginTop: 1, flexShrink: 0 }}>›</span>
                      <span style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.5 }}>{s}</span>
                    </div>
                  ))}
                </div>

                {/* tools + resources */}
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                    <p style={{ fontSize: 11, color: phase.color, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>Tools</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {phase.tools.map((t, i) => (
                        <span key={i} className="tag" style={{
                          background: `${phase.color}12`,
                          color: phase.color,
                          border: `1px solid ${phase.color}30`,
                          fontSize: 12,
                          padding: "4px 12px",
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                    <p style={{ fontSize: 11, color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Resources</p>
                    {phase.resources.map((r, i) => (
                      <div key={i} style={{ fontSize: 13, color: "#64748B", marginBottom: 6 }}>· {r}</div>
                    ))}
                  </div>
                </div>
              </div>

              {/* checkpoint */}
              <div style={{
                background: `${phase.color}0C`,
                border: `1px solid ${phase.color}30`,
                borderRadius: 10,
                padding: "16px 20px",
                display: "flex",
                gap: 14,
                alignItems: "flex-start",
              }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>✓</span>
                <div>
                  <p style={{ fontSize: 11, color: phase.color, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>Month-End Checkpoint</p>
                  <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6 }}>{phase.checkpoint}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
