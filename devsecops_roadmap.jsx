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
  {
    id: 3,
    month: "Month 3",
    label: "CONTAINERS",
    color: "#0D9488",
    bg: "#001714",
    accent: "#2DD4BF",
    icon: "▣",
    tagline: "Containerize, orchestrate, and secure",
    skills: [
      "Docker — images, containers, Dockerfiles, docker-compose",
      "Kubernetes — pods, services, deployments, namespaces",
      "RBAC — role-based access control in Kubernetes",
      "Container scanning — CVE identification and remediation",
      "Network policies in Kubernetes",
      "CIS Benchmarks for Docker and Kubernetes",
    ],
    tools: ["Docker", "Minikube", "kubectl", "Trivy", "kube-bench", "Lens IDE"],
    resources: ["Docker Docs", "Kubernetes.io tutorials", "Killer.sh practice"],
    checkpoint: "You can containerize an app, deploy it on Minikube with RBAC, scan for CVEs with Trivy, and run kube-bench.",
  },
  {
    id: 4,
    month: "Month 4",
    label: "DEVSECOPS PIPELINE",
    color: "#DC6B19",
    bg: "#1A0E00",
    accent: "#FB923C",
    icon: "⬡",
    tagline: "Security shifts left into every commit",
    skills: [
      "CI/CD concepts — stages, triggers, artifacts, environments",
      "GitHub Actions — workflow YAML, secrets, environments",
      "SAST — static code analysis integrated into pipelines",
      "SCA — scanning open-source dependencies for CVEs",
      "IaC security scanning — Terraform misconfiguration detection",
      "DAST — dynamic scanning of running web applications",
    ],
    tools: ["GitHub Actions", "Snyk", "Checkov", "tfsec", "OWASP ZAP", "Bandit", "Semgrep"],
    resources: ["GitHub Skills (skills.github.com)", "Snyk Learn (learn.snyk.io)", "OWASP docs"],
    checkpoint: "You have a fully automated pipeline: code push → SAST → container scan → IaC scan → DAST → deploy only if clean.",
  },
  {
    id: 5,
    month: "Month 5",
    label: "THREAT DETECTION",
    color: "#BE1A3A",
    bg: "#1A0007",
    accent: "#F43F5E",
    icon: "◈",
    tagline: "See threats before they become incidents",
    skills: [
      "AWS GuardDuty — machine learning threat detection",
      "AWS Security Hub — aggregating findings across services",
      "CloudWatch Logs — log ingestion, metric filters, alarms",
      "ELK Stack — Elasticsearch, Logstash, Kibana for SIEM",
      "Incident response — detection → containment → eradication",
      "Secrets management — HashiCorp Vault, AWS Secrets Manager",
    ],
    tools: ["AWS GuardDuty", "AWS Security Hub", "CloudWatch", "ELK Stack", "HashiCorp Vault", "Falco"],
    resources: ["AWS Security docs", "Falco.org", "Elastic SIEM guide"],
    checkpoint: "GuardDuty alerts on simulated credential leak, CloudWatch dashboard live, Vault serving secrets to a containerized app.",
  },
  {
    id: 6,
    month: "Month 6",
    label: "JOB-READY",
    color: "#15803D",
    bg: "#001208",
    accent: "#4ADE80",
    icon: "▣",
    tagline: "Ship the portfolio. Get the offer.",
    skills: [
      "Polish all GitHub repos — READMEs, architecture diagrams",
      "Write 2 technical articles on Medium or Dev.to",
      "CompTIA Security+ exam prep (or AWS Security Specialty)",
      "Mock interviews — explain all projects out loud",
      "Apply to: Junior Cloud Security, DevSecOps, AppSec roles",
      "Network — LinkedIn, local security meetups, CTF teams",
    ],
    tools: ["LinkedIn", "GitHub", "Medium", "Hack The Box", "LeetCode (light)", "Notion"],
    resources: ["Professor Messer Security+ (free)", "TryHackMe SOC path", "HackTheBox"],
    checkpoint: "5 polished GitHub projects, 1 certification in hand, resume sent to 30+ companies.",
  },
];

const mainProjects = [
  {
    id: "P1",
    name: "SecurePipe",
    subtitle: "End-to-End Secure CI/CD Pipeline",
    phase: "Months 3–4",
    difficulty: "Intermediate",
    color: "#7B2FBE",
    accent: "#A855F7",
    impact: "Resume centerpiece. Shows the full DevSecOps philosophy in one project.",
    description:
      "Build a real CI/CD pipeline that automatically blocks deployment if any security gate fails. This is the most important DevSecOps project you can have on your GitHub.",
    architecture: [
      "Developer pushes code to GitHub",
      "GitHub Actions triggers the pipeline",
      "Stage 1 — SAST: Snyk scans source code for vulnerabilities",
      "Stage 2 — SCA: Snyk checks open-source dependencies",
      "Stage 3 — Build: Docker image is built from Dockerfile",
      "Stage 4 — Container Scan: Trivy scans image for CVEs",
      "Stage 5 — IaC Scan: Checkov scans Terraform for misconfigs",
      "Stage 6 — DAST: OWASP ZAP scans the running app",
      "Stage 7 — Deploy: only if ALL stages pass (no CRITICAL findings)",
      "Notifications: Slack/email alert on any failure",
    ],
    stack: ["GitHub Actions", "Python Flask app (target)", "Docker", "Trivy", "Snyk", "Checkov", "OWASP ZAP", "AWS EC2 (deploy target)", "Terraform"],
    deliverables: [
      "Working .github/workflows/secure-pipeline.yml",
      "Terraform scripts to provision the EC2 deploy target",
      "A deliberately vulnerable app version to test the gates",
      "A fixed app version that passes all gates",
      "README with pipeline diagram (draw.io) and findings report",
    ],
    resume: "Reduced deployment of vulnerable code by 100% through automated 6-stage security pipeline using GitHub Actions, Snyk, Trivy, Checkov, and OWASP ZAP.",
  },
  {
    id: "P2",
    name: "CloudWatch",
    subtitle: "AWS Cloud Threat Detection & SIEM Dashboard",
    phase: "Months 5–6",
    difficulty: "Advanced",
    color: "#BE1A3A",
    accent: "#F43F5E",
    impact: "Proves you can detect, alert on, and respond to real cloud threats.",
    description:
      "Build a production-grade threat detection system on AWS. Simulate real attacks (credential leak, S3 public exposure, SSH brute force) and prove you can detect and alert on each one.",
    architecture: [
      "AWS account with GuardDuty + Security Hub + Inspector enabled",
      "CloudTrail logs all API calls → stored in S3",
      "CloudWatch Logs ingests VPC flow logs + CloudTrail",
      "Metric filters detect: failed logins, root account usage, public S3",
      "CloudWatch Alarms trigger SNS → email/Slack alerts",
      "ELK Stack (on EC2) ingests all logs for visualization",
      "Kibana dashboard: threat map, top offenders, alert timeline",
      "GuardDuty findings → Security Hub → SNS notification",
      "Incident runbook: detection → triage → remediation steps",
    ],
    stack: ["AWS GuardDuty", "AWS Security Hub", "AWS CloudTrail", "AWS CloudWatch", "AWS SNS", "ELK Stack", "Terraform (to provision everything)", "Python (attack simulation scripts)"],
    deliverables: [
      "Terraform code to provision the entire detection stack",
      "Python scripts to simulate 3 attack scenarios",
      "Kibana dashboard screenshots and config export",
      "Incident response runbook (Markdown)",
      "README with architecture diagram and findings",
    ],
    resume: "Built AWS threat detection system detecting credential leaks, S3 misconfigurations, and brute force attacks using GuardDuty, Security Hub, and ELK Stack SIEM.",
  },
];

const miniProjects = [
  {
    id: "M1",
    name: "TerraShield",
    subtitle: "Hardened Terraform AWS Infrastructure",
    phase: "Month 2",
    difficulty: "Beginner–Intermediate",
    color: "#0D9488",
    accent: "#2DD4BF",
    description: "Write Terraform code to provision a secure AWS environment — not just infrastructure, but infrastructure that passes security scans.",
    whatYouBuild: [
      "VPC with public + private subnets, NAT gateway",
      "EC2 in private subnet, bastion host in public subnet",
      "S3 bucket: versioning ON, public access OFF, encryption ON, logging ON",
      "IAM role with least-privilege policy for EC2",
      "Security groups with deny-all default + specific allow rules",
      "Checkov + tfsec integrated in GitHub Actions to scan on every commit",
    ],
    resume: "Provisioned secure AWS infrastructure using Terraform, enforcing CIS benchmarks via automated Checkov and tfsec scanning in CI/CD.",
  },
  {
    id: "M2",
    name: "VaultApp",
    subtitle: "Zero Hardcoded Credentials App",
    phase: "Month 5",
    difficulty: "Intermediate",
    color: "#DC6B19",
    accent: "#FB923C",
    description: "Build a Python web app that retrieves ALL its secrets (database passwords, API keys) from HashiCorp Vault at runtime — demonstrating zero hardcoded credentials.",
    whatYouBuild: [
      "HashiCorp Vault running in Docker",
      "Python Flask app that authenticates to Vault using AppRole",
      "Vault stores: DB password, API key, JWT secret",
      "App reads secrets at startup — nothing in .env or code",
      "GitHub Actions pipeline scans for hardcoded secrets with truffleHog",
      "README demonstrates the before (insecure) vs after (Vault) pattern",
    ],
    resume: "Eliminated hardcoded credentials across a multi-service application by integrating HashiCorp Vault with AppRole authentication and automated secret scanning.",
  },
];

const certifications = [
  { name: "AWS Cloud Practitioner", month: "Month 2", cost: "~$100", priority: "Quick Win" },
  { name: "CompTIA Security+", month: "Month 4–5", cost: "~$400", priority: "Essential" },
  { name: "HashiCorp Terraform Associate", month: "Month 4", cost: "~$70", priority: "Recommended" },
  { name: "AWS Security Specialty", month: "Month 6+", cost: "~$300", priority: "Advanced" },
];

export default function App() {
  const [activePhase, setActivePhase] = useState(1);
  const [activeProject, setActiveProject] = useState("P1");
  const [activeMini, setActiveMini] = useState("M1");
  const [expandedArch, setExpandedArch] = useState(false);

  const phase = phases.find((p) => p.id === activePhase);
  const mainProject = mainProjects.find((p) => p.id === activeProject);
  const miniProject = miniProjects.find((p) => p.id === activeMini);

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
        .tab-btn { cursor: pointer; transition: all 0.2s; border: none; }
        .tab-btn:hover { opacity: 0.9; }
        .tag { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 11px; letter-spacing: 0.05em; font-weight: 500; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 700px) { .grid-2 { grid-template-columns: 1fr; } }
        .fade-in { animation: fadeIn 0.3s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .glow-dot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; }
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
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "radial-gradient(circle at 1px 1px, #00B4D8 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }} />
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
            Your 6-Month Career Roadmap
          </h1>
          <p style={{ color: "#64748B", fontSize: 15, maxWidth: 520, margin: "0 auto", lineHeight: 1.6 }}>
            Phase-by-phase plan with 2 main projects + 2 mini projects to land your first Cloud Security / DevSecOps role.
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "0 16px 80px" }}>

        {/* ── PHASE NAVIGATOR ── */}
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

        {/* ── PHASE DETAIL ── */}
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
              <div className="grid-2" style={{ gap: 20, marginBottom: 20 }}>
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

        {/* ── MAIN PROJECTS ── */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <span style={{
              background: "#0A1628",
              border: "1px solid #1E3A5F",
              color: "#38BDF8",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: 4,
            }}>2 Main Projects</span>
            <div style={{ flex: 1, height: 1, background: "#0E2340" }} />
          </div>
          <p style={{ fontSize: 13, color: "#475569", marginBottom: 20 }}>
            These are your portfolio anchors — each one takes 3–4 weeks and showcases real production-grade DevSecOps thinking.
          </p>
        </div>

        {/* project tabs */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {mainProjects.map((p) => (
            <button
              key={p.id}
              className="tab-btn"
              onClick={() => setActiveProject(p.id)}
              style={{
                flex: 1,
                padding: "14px 20px",
                borderRadius: 10,
                border: activeProject === p.id ? `1.5px solid ${p.accent}` : "1.5px solid #0E2340",
                background: activeProject === p.id ? `${p.color}18` : "#080E16",
                color: activeProject === p.id ? p.accent : "#475569",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: activeProject === p.id ? 600 : 400,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div style={{ fontSize: 16, marginBottom: 4 }}>{p.id === "P1" ? "⬡" : "◈"}</div>
              <div>{p.name}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{p.subtitle}</div>
            </button>
          ))}
        </div>

        {mainProject && (
          <div className="fade-in" style={{
            background: "#080E16",
            border: `1px solid ${mainProject.accent}25`,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 36,
          }}>
            <div style={{
              background: `linear-gradient(135deg, ${mainProject.color}20, #080E16)`,
              borderBottom: `1px solid ${mainProject.accent}20`,
              padding: "28px 28px 24px",
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                    <span className="tag" style={{ background: `${mainProject.color}20`, color: mainProject.accent, border: `1px solid ${mainProject.accent}30` }}>{mainProject.phase}</span>
                    <span className="tag" style={{ background: "#0A1628", color: "#64748B", border: "1px solid #0E2340" }}>{mainProject.difficulty}</span>
                  </div>
                  <h3 style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 24,
                    fontWeight: 700,
                    color: "#F1F5F9",
                    marginBottom: 4,
                  }}>{mainProject.name}</h3>
                  <p style={{ color: mainProject.accent, fontSize: 14 }}>{mainProject.subtitle}</p>
                </div>
              </div>
              <p style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.65, marginTop: 16, maxWidth: 640 }}>{mainProject.description}</p>
            </div>

            <div style={{ padding: 28 }}>
              <div className="grid-2" style={{ marginBottom: 20 }}>
                {/* architecture */}
                <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                  <p style={{ fontSize: 11, color: mainProject.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>
                    Pipeline / Architecture
                  </p>
                  {mainProject.architecture.map((step, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{
                        flexShrink: 0,
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: `${mainProject.color}30`,
                        border: `1px solid ${mainProject.accent}40`,
                        color: mainProject.accent,
                        fontSize: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                      }}>{i + 1}</span>
                      <span style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.5 }}>{step}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {/* stack */}
                  <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                    <p style={{ fontSize: 11, color: mainProject.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>Tech Stack</p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {mainProject.stack.map((t, i) => (
                        <span key={i} className="tag" style={{
                          background: `${mainProject.color}12`,
                          color: mainProject.accent,
                          border: `1px solid ${mainProject.accent}25`,
                          fontSize: 11,
                          padding: "4px 10px",
                        }}>{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* deliverables */}
                  <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                    <p style={{ fontSize: 11, color: "#64748B", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>GitHub Deliverables</p>
                    {mainProject.deliverables.map((d, i) => (
                      <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 8 }}>
                        <span style={{ color: "#22C55E", fontSize: 12, flexShrink: 0, marginTop: 1 }}>✓</span>
                        <span style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* resume bullet */}
              <div style={{
                background: "#050A0F",
                border: `1px solid ${mainProject.accent}30`,
                borderRadius: 10,
                padding: "16px 20px",
              }}>
                <p style={{ fontSize: 11, color: "#22C55E", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontWeight: 600 }}>📄 Resume Bullet</p>
                <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6, fontStyle: "italic" }}>"{mainProject.resume}"</p>
              </div>
            </div>
          </div>
        )}

        {/* ── MINI PROJECTS ── */}
        <div style={{ marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <span style={{
              background: "#0A1628",
              border: "1px solid #1E3A5F",
              color: "#94A3B8",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: 4,
            }}>2 Mini Projects</span>
            <div style={{ flex: 1, height: 1, background: "#0E2340" }} />
          </div>
          <p style={{ fontSize: 13, color: "#475569", marginBottom: 20 }}>
            Tightly scoped, 1–2 week builds. Each teaches a critical DevSecOps concept and adds a strong talking point to your resume.
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
          {miniProjects.map((p) => (
            <button
              key={p.id}
              className="tab-btn"
              onClick={() => setActiveMini(p.id)}
              style={{
                flex: 1,
                padding: "14px 20px",
                borderRadius: 10,
                border: activeMini === p.id ? `1.5px solid ${p.accent}` : "1.5px solid #0E2340",
                background: activeMini === p.id ? `${p.color}18` : "#080E16",
                color: activeMini === p.id ? p.accent : "#475569",
                fontFamily: "inherit",
                fontSize: 13,
                fontWeight: activeMini === p.id ? 600 : 400,
                cursor: "pointer",
                textAlign: "left",
              }}
            >
              <div style={{ fontSize: 16, marginBottom: 4 }}>{p.id === "M1" ? "▣" : "⬡"}</div>
              <div>{p.name}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 2 }}>{p.subtitle}</div>
            </button>
          ))}
        </div>

        {miniProject && (
          <div className="fade-in" style={{
            background: "#080E16",
            border: `1px solid ${miniProject.accent}25`,
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 40,
          }}>
            <div style={{
              background: `linear-gradient(135deg, ${miniProject.color}18, #080E16)`,
              borderBottom: `1px solid ${miniProject.accent}20`,
              padding: "24px 28px 20px",
            }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                <span className="tag" style={{ background: `${miniProject.color}18`, color: miniProject.accent, border: `1px solid ${miniProject.accent}30` }}>{miniProject.phase}</span>
                <span className="tag" style={{ background: "#0A1628", color: "#64748B", border: "1px solid #0E2340" }}>{miniProject.difficulty}</span>
              </div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 22,
                fontWeight: 700,
                color: "#F1F5F9",
                marginBottom: 4,
              }}>{miniProject.name}</h3>
              <p style={{ color: miniProject.accent, fontSize: 13, marginBottom: 12 }}>{miniProject.subtitle}</p>
              <p style={{ color: "#94A3B8", fontSize: 13, lineHeight: 1.65, maxWidth: 600 }}>{miniProject.description}</p>
            </div>

            <div style={{ padding: 28 }}>
              <div className="grid-2" style={{ marginBottom: 20 }}>
                <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340" }}>
                  <p style={{ fontSize: 11, color: miniProject.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14, fontWeight: 600 }}>What You Build</p>
                  {miniProject.whatYouBuild.map((item, i) => (
                    <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                      <span style={{ color: miniProject.accent, fontSize: 13, flexShrink: 0, marginTop: 1 }}>›</span>
                      <span style={{ fontSize: 12, color: "#94A3B8", lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
                <div style={{ background: "#050A0F", borderRadius: 10, padding: 20, border: "1px solid #0E2340", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
                  <span style={{ fontSize: 40, marginBottom: 16 }}>{miniProject.id === "M1" ? "🛡" : "🔐"}</span>
                  <p style={{ fontSize: 11, color: miniProject.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Core Skill Proven</p>
                  <p style={{ fontSize: 13, color: "#64748B", lineHeight: 1.6 }}>
                    {miniProject.id === "M1"
                      ? "Infrastructure as Code security — your cloud never ships misconfigured."
                      : "Secrets management — your applications never expose credentials."}
                  </p>
                </div>
              </div>

              <div style={{ background: "#050A0F", border: `1px solid ${miniProject.accent}30`, borderRadius: 10, padding: "16px 20px" }}>
                <p style={{ fontSize: 11, color: "#22C55E", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8, fontWeight: 600 }}>📄 Resume Bullet</p>
                <p style={{ fontSize: 13, color: "#94A3B8", lineHeight: 1.6, fontStyle: "italic" }}>"{miniProject.resume}"</p>
              </div>
            </div>
          </div>
        )}

        {/* ── CERTIFICATIONS ── */}
        <div style={{ marginBottom: 40 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span style={{
              background: "#0A1628",
              border: "1px solid #1E3A5F",
              color: "#FBBF24",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              padding: "4px 12px",
              borderRadius: 4,
            }}>Certifications</span>
            <div style={{ flex: 1, height: 1, background: "#0E2340" }} />
          </div>
          <div className="grid-2">
            {certifications.map((c, i) => (
              <div key={i} style={{
                background: "#080E16",
                border: "1px solid #0E2340",
                borderRadius: 10,
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}>
                <div>
                  <p style={{ fontSize: 13, color: "#F1F5F9", fontWeight: 500, marginBottom: 4 }}>{c.name}</p>
                  <p style={{ fontSize: 11, color: "#475569" }}>{c.month} · {c.cost}</p>
                </div>
                <span className="tag" style={{
                  background: c.priority === "Essential" ? "#15803D18" : c.priority === "Quick Win" ? "#1E3A5F" : "#1A0A00",
                  color: c.priority === "Essential" ? "#4ADE80" : c.priority === "Quick Win" ? "#38BDF8" : "#FB923C",
                  border: `1px solid ${c.priority === "Essential" ? "#4ADE8030" : c.priority === "Quick Win" ? "#38BDF830" : "#FB923C30"}`,
                  flexShrink: 0,
                }}>{c.priority}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── FOOTER SUMMARY ── */}
        <div style={{
          background: "linear-gradient(135deg, #080E16, #0A1628)",
          border: "1px solid #0E2340",
          borderRadius: 16,
          padding: "28px 28px 24px",
          textAlign: "center",
        }}>
          <p style={{ fontSize: 11, color: "#38BDF8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>Your 6-Month Outcome</p>
          <p style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 20,
            fontWeight: 600,
            color: "#F1F5F9",
            marginBottom: 16,
            lineHeight: 1.4,
          }}>
            2 main projects · 2 mini projects · 1–2 certifications · 5 GitHub repos · job applications open
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 24, flexWrap: "wrap" }}>
            {["Cloud Security Engineer", "DevSecOps Engineer", "AppSec Engineer", "Cloud Security Analyst"].map((role, i) => (
              <span key={i} style={{ fontSize: 12, color: "#64748B" }}>→ {role}</span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
