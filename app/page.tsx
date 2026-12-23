const services = [
  { icon: '◎', title: 'OSINT & Digital Intelligence', text: 'Open-source investigations across public infrastructure, DNS records, and public social footprints — mapped, verified, documented.', tags: ['Domain Intel', 'Username Research', 'Entity Graphs'] },
  { icon: '☎', title: 'CDR Analysis', text: 'Analysis of lawfully obtained Call Detail Records — timelines, common numbers, and clear, court-ready reporting.', tags: ['Timeline Mapping', 'Common Number', '65B Reports'] },
  { icon: '⬡', title: 'IPDR Correlation', text: 'Session correlation on lawfully obtained IPDR logs — NAT mapping, ports, and ISP timestamp analysis.', tags: ['NAT Mapping', 'Port Attribution', 'Timelines'] },
  { icon: '🛡', title: 'Cyber Cell Support', text: 'Technical investigation assistance — FIR technical breakdowns, evidence preservation, and documentation support.', tags: ['FIR Review', 'Evidence Care', 'Case Dossiers'] },
  { icon: '▣', title: 'Android App Development', text: 'Secure, modern Android applications with privacy-conscious architecture and authorized security testing.', tags: ['Secure Architecture', 'Modern UI/UX', 'Testing'] },
  { icon: '🇮🇳', title: 'India Cyber Intelligence', text: 'Cyber awareness, fraud-prevention research, and defensive security education for the public.', tags: ['UPI Fraud Awareness', 'Threat Intel', 'Education'] },
];

const clients = [
  { name: 'Client 01', work: 'Investigation support' },
  { name: 'Client 02', work: 'OSINT research' },
  { name: 'Client 03', work: 'Telecom record analysis' },
  { name: 'Client 04', work: 'Security awareness' },
];

const tools = [
  { icon: '▦', title: 'CDR Analyzer', text: 'Fast parsing of lawfully obtained CDR files from major Indian operators, with timeline and common-number views.' },
  { icon: '🧭', title: 'IPDR Analyzer', text: 'IPDR log ingestion, NAT translation mapping, and attribution timelines for investigators.' },
  { icon: '⌖', title: 'OSINT Investigation Suite', text: 'Public-domain research across DNS, WHOIS, and public username records.' },
  { icon: '🌍', title: 'IP Intelligence', text: 'ASN, ISP, and network diagnostics for public IP infrastructure.' },
  { icon: '🔐', title: 'Evidence Hash & Integrity', text: 'MD5, SHA-1, SHA-256 and SHA-512 hashing with Section 65B audit metadata.' },
  { icon: '⚖', title: 'Responsible Use', text: 'Every tool works only on lawfully obtained records and public data. Unauthorized access is strictly prohibited.' },
];

const projects = [
  { icon: '🤖', title: 'VAJAR Intel Bot', text: 'Telegram-based OSINT assistant for public phone, email, and social footprint checks.', tags: ['Python', 'Telegram API', 'OSINT'] },
  { icon: '📡', title: 'VAJAR IP Forensic', text: 'IP investigation utility using STUN protocol research for network attribution.', tags: ['Python', 'STUN', 'Networking'] },
  { icon: '🧰', title: 'CDR & IPDR Analyzer', text: 'Open forensic toolkit that removes telecom-format delays with instant client-side analysis.', tags: ['JavaScript', 'Client-Side', 'Open Source'] },
];

const stats = [
  { value: '4+', label: 'CLIENTS SERVED' },
  { value: '6', label: 'SERVICE LINES' },
  { value: '5', label: 'FORENSIC TOOLS' },
  { value: '100%', label: 'LAWFUL & PUBLIC-SOURCE' },
];

export default function Home() {
  return (
    <main className="tci">
      <div className="tci-tri" />
      <header className="tci-header">
        <div className="tci-wrap tci-nav">
          <a className="tci-logo" href="#top">
            THE CYBER <span>INDIA</span>
            <small>LEARN • INVESTIGATE • PROTECT</small>
          </a>
          <nav className="tci-links">
            <a href="#services">Services</a>
            <a href="#clients">Clients</a>
            <a href="#tools">Tools</a>
            <a href="#projects">Projects</a>
            <a href="#founder">Founder</a>
          </nav>
          <a className="tci-btn tci-btn-primary tci-btn-sm" href="#contact">Work With Us</a>
        </div>
      </header>

      <section className="tci-hero" id="top">
        <div className="tci-radar" aria-hidden="true"><i /><i /><i /></div>
        <div className="tci-wrap tci-hero-inner">
          <span className="tci-badge">● INDIA&apos;S CYBER INTELLIGENCE PLATFORM</span>
          <h1>
            Cyber Intelligence.
            <span className="tci-grad">Lawful. Public-Source. Precise.</span>
          </h1>
          <p>
            OSINT research, digital investigation support, and analysis of lawfully
            obtained telecom records — built for investigators, businesses, and a
            safer digital India.
          </p>
          <div className="tci-cta-row">
            <a className="tci-btn tci-btn-primary" href="#contact">Start a Conversation →</a>
            <a className="tci-btn tci-btn-ghost" href="#services">Explore Services</a>
          </div>
          <div className="tci-stats">
            {stats.map((s) => (
              <div className="tci-stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="tci-ticker" aria-hidden="true">
        <div className="tci-ticker-track">
          <span>OSINT ✦ CDR ANALYSIS ✦ IPDR CORRELATION ✦ CYBER CELL SUPPORT ✦ EVIDENCE INTEGRITY ✦ FRAUD PREVENTION ✦ PUBLIC-SOURCE ONLY ✦&nbsp;</span>
          <span>OSINT ✦ CDR ANALYSIS ✦ IPDR CORRELATION ✦ CYBER CELL SUPPORT ✦ EVIDENCE INTEGRITY ✦ FRAUD PREVENTION ✦ PUBLIC-SOURCE ONLY ✦&nbsp;</span>
        </div>
      </div>

      <section className="tci-section" id="services">
        <div className="tci-wrap">
          <div className="tci-kicker">// WHAT WE DO</div>
          <h2>Mission Services</h2>
          <p className="tci-sub">
            High-precision investigation support and secure development — always within
            the law, always on public sources or lawfully obtained records.
          </p>
          <div className="tci-grid">
            {services.map((s) => (
              <article className="tci-card" key={s.title}>
                <div className="tci-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="tci-tags">
                  {s.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tci-section tci-alt" id="clients">
        <div className="tci-wrap tci-center">
          <div className="tci-kicker">// TRUSTED BY</div>
          <h2>4+ Clients and Growing</h2>
          <p className="tci-sub">
            Businesses and investigation teams trust The Cyber India for careful,
            lawful, public-source work. Client names are shown here with their permission.
          </p>
          <div className="tci-client-row">
            {clients.map((c) => (
              <div className="tci-client" key={c.name}>
                <div className="tci-client-mark">🤝</div>
                <h3>{c.name}</h3>
                <p>{c.work}</p>
              </div>
            ))}
          </div>
          <p className="tci-note">
            Your logo could be next — <a href="#contact">talk to us</a> about your requirement.
          </p>
        </div>
      </section>

      <section className="tci-section" id="tools">
        <div className="tci-wrap">
          <div className="tci-kicker">// BUILT IN-HOUSE</div>
          <h2>Intelligence &amp; Forensic Tools</h2>
          <p className="tci-sub">
            Privacy-first utilities that run client-side — your records never leave your machine.
          </p>
          <div className="tci-grid">
            {tools.map((t) => (
              <article className="tci-card" key={t.title}>
                <div className="tci-icon">{t.icon}</div>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tci-section tci-alt" id="projects">
        <div className="tci-wrap">
          <div className="tci-kicker">// ACTIVE BUILDS</div>
          <h2>Featured Projects</h2>
          <p className="tci-sub">Original tools and platforms engineered by The Cyber India.</p>
          <div className="tci-grid">
            {projects.map((p) => (
              <article className="tci-card" key={p.title}>
                <div className="tci-icon">{p.icon}</div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="tci-tags">
                  {p.tags.map((t) => <span key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="tci-section" id="founder">
        <div className="tci-wrap">
          <div className="tci-founder">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/profile.jpg" alt="Hariom Singh, Founder of The Cyber India" />
            <div>
              <div className="tci-kicker tci-left">// FOUNDER</div>
              <h2 className="tci-left">Hariom Singh</h2>
              <p>
                Lead cybercrime investigator and founder of The Cyber India, based in
                Gorakhpur, Uttar Pradesh. Hariom builds privacy-conscious investigation
                utilities and helps clients make sense of public-source intelligence —
                legally, carefully, and with evidence-grade documentation.
              </p>
              <ul>
                <li>Cybercrime investigation &amp; OSINT research</li>
                <li>Telecom record analysis (CDR / IPDR), lawfully obtained records only</li>
                <li>Digital evidence preservation &amp; Section 65B reporting</li>
                <li>Cyber awareness content — daily on Instagram @the.cyberindia</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="tci-section tci-cta" id="contact">
        <div className="tci-wrap tci-center">
          <div className="tci-kicker">// SECURE CHANNEL</div>
          <h2>Have a Case or a Project?</h2>
          <p className="tci-sub">
            Tell us what you need — investigation support, OSINT research, or a secure
            app. We reply on Instagram and LinkedIn.
          </p>
          <div className="tci-cta-row">
            <a className="tci-btn tci-btn-primary" href="https://www.instagram.com/the.cyberindia" target="_blank" rel="noopener noreferrer">
              Message on Instagram
            </a>
            <a className="tci-btn tci-btn-ghost" href="https://www.linkedin.com/in/hariom-singh-" target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer className="tci-footer">
        <div className="tci-wrap tci-foot">
          <div>
            <b>THE CYBER INDIA</b> · thecyberindia.me
            <br />
            Gorakhpur, Uttar Pradesh, India 🇮🇳
          </div>
          <div>
            <a href="#services">Services</a> · <a href="#clients">Clients</a> ·{' '}
            <a href="#tools">Tools</a> · <a href="#founder">Founder</a>
            <br />
            <a href="https://www.instagram.com/the.cyberindia" target="_blank" rel="noopener noreferrer">Instagram</a>
            {' · '}
            <a href="https://www.linkedin.com/in/hariom-singh-" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
          <div>
            Independent platform, inspired by India&apos;s defenders.
            <br />
            Public-source &amp; lawful work only. Jai Hind 🇮🇳
          </div>
        </div>
      </footer>
      <div className="tci-tri" />
    </main>
  );
}
