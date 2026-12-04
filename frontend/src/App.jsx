
import { useState } from "react";
import {
  ShieldCheck,
  Search,
  LockKeyhole,
  ScanEye,
  ShieldAlert,
  Menu,
  X,
  ArrowRight,
  Globe,
} from "lucide-react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleScan(e) {
    e.preventDefault();
    setResult(null);

    if (!url.trim()) {
      setMessage("Please enter a website URL.");
      return;
    }

    let parsed;

    try {
      parsed = new URL(
        /^https?:\/\//i.test(url.trim())
          ? url.trim()
          : `https://${url.trim()}`
      );

      if (!parsed.hostname.includes(".")) {
        throw new Error("Invalid URL");
      }
    } catch {
      setMessage("Please enter a valid website URL.");
      return;
    }

    setLoading(true);
    setMessage("Analysing website... Please wait.");

    try {
      const response = await fetch("http://127.0.0.1:5000/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: parsed.href }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Scan failed");
      }

      setResult(data);
      setMessage("Website analysis completed.");
    } catch (error) {
      setMessage(
        error.message === "Failed to fetch"
          ? "Cannot connect to VERA backend. Check whether Flask is running."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="app">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <ShieldCheck size={29} />
          V.E.R.A.
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#scanner" onClick={closeMenu}>Scanner</a>
          <a href="#features" onClick={closeMenu}>Features</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#scanner" className="nav-button" onClick={closeMenu}>
            Scan a Website
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="status-label">
            <span className="status-dot"></span>
            CYBERSECURITY · THREAT INTELLIGENCE
          </div>

          <h1>
            Verify Before <span>You Trust.</span>
          </h1>

          <p>
            Protect yourself from suspicious links, phishing websites
            and potential online fraud. Analyse a website before
            sharing your personal or financial information.
          </p>

          <a href="#scanner" className="primary-button">
            Analyse a Website
            <ArrowRight size={19} />
          </a>

          <div className="hero-trust">
            <LockKeyhole size={17} />
            Your first step towards safer browsing
          </div>
        </div>

        <div className="hero-visual">
          <div className="glow"></div>

          <div className="shield-card">
            <ShieldCheck size={105} strokeWidth={1.3} />
            <h3>Digital Protection</h3>
            <p>Verify before you interact.</p>
            <div className="visual-line"></div>
            <span>V.E.R.A. SECURITY SYSTEM</span>
          </div>
        </div>
      </section>

      {/* SCANNER */}
      <section className="scanner-section" id="scanner">
        <div className="section-heading">
          <span className="eyebrow">WEBSITE SECURITY ANALYSIS</span>
          <h2>Check Before You Click.</h2>
          <p>
            Enter a website URL below to analyse potential
            security risks using the V.E.R.A. detection prototype.
          </p>
        </div>

        <form className="scanner-form" onSubmit={handleScan}>
          <Search size={23} />

          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Enter a website URL..."
            aria-label="Website URL"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Scanning..." : "Scan Website"}
          </button>
        </form>

        {message && (
          <p className="scan-message" role="status">
            {message}
          </p>
        )}

        {result && (
          <div className="scan-result">
            <h3>Analysis Result</h3>

            <p>
              <strong>Domain:</strong> {result.domain || "Unavailable"}
            </p>
            <p>
              <strong>Status:</strong> {result.status}
            </p>
            <p>
              <strong>Risk Score:</strong> {result.risk_score}/100
            </p>

            <h4>Detected Indicators</h4>

            {result.reasons?.length > 0 ? (
              <ul>
                {result.reasons.map((reason, index) => (
                  <li key={index}>{reason}</li>
                ))}
              </ul>
            ) : (
              <p>No indicators were detected by the current checks.</p>
            )}

            <p className="result-warning">
              This experimental result is not proof that a website
              is safe. Do not share passwords, OTPs or banking
              information based on this result.
            </p>
          </div>
        )}

        <div className="privacy-note">
          <LockKeyhole size={15} />
          Never enter passwords, OTPs or banking details into this scanner.
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">WHAT V.E.R.A. DOES</span>
          <h2>Smarter Website Awareness.</h2>
          <p>
            Understand potential website threats through
            structured security analysis.
          </p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Globe size={31} />
            </div>
            <h3>URL Analysis</h3>
            <p>
              Examine website addresses for suspicious patterns
              and potentially risky characteristics.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ScanEye size={31} />
            </div>
            <h3>Risk Assessment</h3>
            <p>
              Present detected indicators and a prototype risk
              score to help users understand potential threats.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ShieldAlert size={31} />
            </div>
            <h3>Fraud Awareness</h3>
            <p>
              Encourage users to identify suspicious websites
              before sharing sensitive information.
            </p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about-section" id="about">
        <div>
          <span className="eyebrow">ABOUT THE PROJECT</span>
          <h2>Verification Engine for Risk Assessment.</h2>
          <p>
            V.E.R.A. is a cybersecurity project designed to
            identify potential website risks and raise awareness
            about phishing, suspicious links and online fraud.
            Its goal is to help users make more informed decisions
            before interacting with unfamiliar websites.
          </p>
        </div>

        <ShieldCheck size={145} strokeWidth={1.1} />
      </section>

      {/* FOOTER */}
      <footer>
        <div className="brand">
          <ShieldCheck size={24} />
          V.E.R.A.
        </div>

        <p>Verification Engine for Risk Assessment</p>
      </footer>
    </div>
  );
}

export default App;
