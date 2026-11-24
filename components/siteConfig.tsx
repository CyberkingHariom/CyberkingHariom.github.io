'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface NavSubItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  subItems?: NavSubItem[];
  enabled: boolean;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  icon: string;
  accent: 'electric' | 'saffron' | 'green' | 'white';
  short: string;
  tags: string[];
  link: string;
  published: boolean;
}

export interface ToolItem {
  id: string;
  name: string;
  badge: string;
  badgeColor: string;
  icon: string;
  desc: string;
  features: string[];
  specs: string;
  buttonText: string;
  toolUrl: string;
  isPrimary?: boolean;
  enabled: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  desc: string;
  tech: string[];
  status: string;
  statusColor: string;
  link?: string;
  published: boolean;
}

export interface SkillCategory {
  cat: string;
  id: string;
  accentColor: string;
  items: { name: string; val: number }[];
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: number;
  type: string;
  uploadedAt: string;
}

export interface SiteConfig {
  settings: {
    siteTitle: string;
    siteDescription: string;
    logoUrl: string;
    founderBranding: string;
    primaryBg: string;
    secondaryBg: string;
    cardBg: string;
    electricBlue: string;
    saffron: string;
    green: string;
  };
  navigation: NavItem[];
  hero: {
    badge: string;
    headingPrefix: string;
    headingHighlight1: string;
    headingHighlight2: string;
    platformTitle: string;
    tagline: string[];
    description: string;
    founder: string;
    activeOperations: string[];
    primaryCtaText: string;
    primaryCtaLink: string;
    secondaryCtaText: string;
    secondaryCtaLink: string;
    stats: { label: string; value: string; color: string }[];
    statusBadge: string;
    videoUrl: string;
    videoPoster: string;
  };
  services: ServiceItem[];
  tools: ToolItem[];
  projects: ProjectItem[];
  capabilities: SkillCategory[];
  founder: {
    name: string;
    role: string;
    location: string;
    bio: string[];
    avatar: string;
    terminalLines: { text: string; color: string }[];
  };
  contact: {
    heading: string;
    subtitle: string;
    email: string;
    socials: { label: string; url: string; handle: string; color: string }[];
  };
  footer: {
    brandName: string;
    tagline: string;
    description: string;
    founderCredit: string;
    portalLinks: { label: string; href: string }[];
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    ogImage: string;
  };
  media: MediaItem[];
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  settings: {
    siteTitle: 'THE CYBER INDIA — India\'s Cyber Intelligence Platform',
    siteDescription: 'LEARN • INVESTIGATE • PROTECT. Sovereign cyber intelligence, Call Detail Record (CDR) analysis, IPDR session forensics, OSINT reconnaissance, and lawful digital investigation platform. Founded by Hariom Singh.',
    logoUrl: '/profile.jpg',
    founderBranding: 'Hariom Singh',
    primaryBg: '#07111F',
    secondaryBg: '#0B1728',
    cardBg: '#101D30',
    electricBlue: '#38BDF8',
    saffron: '#FF9933',
    green: '#138808',
  },
  navigation: [
    { id: 'nav-1', label: 'HOME', href: '/', enabled: true },
    {
      id: 'nav-2',
      label: 'SERVICES',
      href: '/#services',
      enabled: true,
      subItems: [
        { label: 'Android App Development', href: '/services/android-app-development', badge: 'SECURE' },
        { label: 'CDR Analysis', href: '/services/cdr-analysis', badge: 'TELECOM' },
        { label: 'IPDR Analysis', href: '/services/ipdr-analysis', badge: 'NETWORK' },
        { label: 'OSINT Intelligence', href: '/services/osint-intelligence', badge: 'RECON' },
        { label: 'Cyber Cell Support', href: '/services/cyber-cell-support', badge: 'DEFENSE' },
        { label: 'India Cyber Intelligence', href: '/services/india-cyber-intelligence', badge: 'SOVEREIGN' },
      ],
    },
    {
      id: 'nav-3',
      label: 'TOOLS',
      href: '/#tools',
      enabled: true,
      subItems: [
        { label: 'CDR Analyzer', href: '/tools/cdr-analyzer', badge: 'LIVE TOOL' },
        { label: 'IPDR Analyzer', href: '/tools/ipdr-analyzer', badge: 'LIVE TOOL' },
        { label: 'OSINT Tools', href: '/tools/osint-tools', badge: 'INTEL' },
        { label: 'IP Intelligence & STUN', href: '/tools/ip-intelligence', badge: 'STUN' },
        { label: 'Evidence Hash & Integrity', href: '/tools/digital-forensics', badge: 'SEC 65B' },
      ],
    },
    { id: 'nav-4', label: 'PROJECTS', href: '/projects', enabled: true },
    { id: 'nav-5', label: 'ABOUT US', href: '/about', enabled: true },
    { id: 'nav-6', label: 'CONTACT', href: '/contact', enabled: true },
  ],
  hero: {
    badge: 'INDIA\'S CYBER INTELLIGENCE PLATFORM',
    headingPrefix: 'THE ',
    headingHighlight1: 'CYBER ',
    headingHighlight2: 'INDIA',
    platformTitle: 'INDIA\'S CYBER INTELLIGENCE PLATFORM',
    tagline: ['LEARN', 'INVESTIGATE', 'PROTECT'],
    description: 'Pioneering autonomous intelligence, CDR/IPDR telecom analytics, digital forensics, and proactive defense engineering to secure Indian cyberspace. Founded by Hariom Singh.',
    founder: 'Hariom Singh',
    activeOperations: [
      'TELECOM CDR & IPDR CELL ANALYSIS',
      'CYBERCRIME INVESTIGATION & FORENSICS',
      'OSINT & RECONNAISSANCE INTELLIGENCE',
      'STUN PROTOCOL REAL IP DETECTION',
      'PROACTIVE DEFENSE CYBERSECURITY',
    ],
    primaryCtaText: 'EXPLORE SERVICES',
    primaryCtaLink: '/#services',
    secondaryCtaText: 'EXPLORE TOOLS',
    secondaryCtaLink: '/#tools',
    stats: [
      { label: 'CLIENT PRIVACY', value: '100%', color: '#38BDF8' },
      { label: 'FORENSIC ENGINES', value: '2+', color: '#FF9933' },
      { label: 'LEGAL & EVIDENCE SUPPORT', value: 'SEC 65B', color: '#138808' },
    ],
    statusBadge: 'STATUS: VIGILANT',
    videoUrl: '/media/cyber_warrior.mp4',
    videoPoster: '/media/cyber_warrior_poster.jpg',
  },
  services: [
    {
      id: '01',
      code: 'SVC-ANDROID',
      title: 'ANDROID APP DEVELOPMENT',
      icon: '📱',
      accent: 'electric',
      short: 'Custom Android application development focused on secure architecture, modern UI/UX, privacy-conscious development, performance, and authorized mobile security testing.',
      tags: ['Custom Android App', 'Secure Architecture', 'Mobile Security Testing', 'Enterprise Solutions'],
      link: '/services/android-app-development',
      published: true,
    },
    {
      id: '02',
      code: 'SVC-CDR',
      title: 'CDR ANALYSIS & RECON',
      icon: '📊',
      accent: 'saffron',
      short: 'Comprehensive Call Detail Record triangulation, movement sequence reconstruction, and cross-suspect calling network correlation for official case diaries.',
      tags: ['Tower Triangulation', 'Frequency Analysis', 'Common Number Extraction', 'Section 65B Admissible'],
      link: '/services/cdr-analysis',
      published: true,
    },
    {
      id: '03',
      code: 'SVC-IPDR',
      title: 'IPDR SESSION CORRELATION',
      icon: '🌐',
      accent: 'green',
      short: 'Internet Protocol Detail Record timeline analysis. Correlates public NAT IP mappings, ports, and ISP timestamps to identify cyber fraud syndicates.',
      tags: ['NAT Translation Mapping', 'Port Attribution', 'Timeline Reconstruction', 'Telecom Normalization'],
      link: '/services/ipdr-analysis',
      published: true,
    },
    {
      id: '04',
      code: 'SVC-OSINT',
      title: 'OSINT & DIGITAL INTELLIGENCE',
      icon: '🔍',
      accent: 'electric',
      short: 'Open-source intelligence investigations across public domain infrastructure, DNS records, public social footprints, and breach data cross-referencing.',
      tags: ['Domain Intel', 'IP & ASN Recon', 'Username Discovery', 'Entity Graphs'],
      link: '/services/osint-intelligence',
      published: true,
    },
    {
      id: '05',
      code: 'SVC-CYBERCELL',
      title: 'CYBER CELL SUPPORT',
      icon: '🛡️',
      accent: 'saffron',
      short: 'Technical investigation assistance for state Cyber Cells and law enforcement officers. FIR technical breakdowns, evidence preservation, and Section 65B reports.',
      tags: ['FIR Technical Review', 'Evidence Preservation', 'Fraud Ring Profiling', 'Case Dossier Prep'],
      link: '/services/cyber-cell-support',
      published: true,
    },
    {
      id: '06',
      code: 'SVC-INDIA',
      title: 'INDIA CYBER INTELLIGENCE',
      icon: '🇮🇳',
      accent: 'green',
      short: 'National cyber awareness, threat intelligence feeds, fraud prevention research, and defensive security education inspired by Indian sovereign defense doctrine.',
      tags: ['National Threat Intel', 'UPI Fraud Countermeasures', 'Security Education', 'Sovereignty Creed'],
      link: '/services/india-cyber-intelligence',
      published: true,
    },
  ],
  tools: [
    {
      id: 'cdr-analyzer',
      name: 'CDR ANALYZER',
      badge: 'HIGH-SPEED TELECOM ENGINE',
      badgeColor: '#FF9933',
      icon: '📊',
      desc: 'High-speed Call Detail Record parsing & tower triangulation engine. Eliminates telecom format delays to give investigating officers immediate actionable intelligence.',
      features: [
        'CSV & Excel format ingestion (Airtel, Jio, Vi, BSNL)',
        'Supported telecom format auto-normalization',
        'Timeline visualization & geographic cluster mapping',
        'Common number analysis & court-ready report generation',
      ],
      specs: 'CLIENT-SIDE PRIVACY • ZERO SERVER LOGS • 100K+ RECORDS',
      buttonText: 'OPEN CDR TOOL',
      toolUrl: '/tools/cdr-analyzer',
      isPrimary: true,
      enabled: true,
    },
    {
      id: 'ipdr-analyzer',
      name: 'IPDR ANALYZER',
      badge: 'NETWORK FORENSIC ENGINE',
      badgeColor: '#138808',
      icon: '🌐',
      desc: 'Internet Protocol Detail Record analysis system. Correlates public/private NAT IP translations, destination ports, and session timestamps to establish attribution.',
      features: [
        'Massive IPDR log ingestion & fast processing',
        'Dynamic session duration & timeline analysis',
        'ISP, ASN, and port protocol classification',
        'Automated forensic audit trail & report exports',
      ],
      specs: 'CLIENT-SIDE EXECUTION • RAW LOG SUPPORT • HIGH PRECISION',
      buttonText: 'OPEN IPDR TOOL',
      toolUrl: '/tools/ipdr-analyzer',
      isPrimary: true,
      enabled: true,
    },
    {
      id: 'osint-tools',
      name: 'OSINT INVESTIGATION SUITE',
      badge: 'RECONNAISSANCE SUITE',
      badgeColor: '#38BDF8',
      icon: '🔍',
      desc: 'Public-domain intelligence suite across domain registries, DNS hierarchy, and public records for suspect profiling.',
      features: [
        'DNS hierarchy & mail exchange policy verification',
        'Public domain research & WHOIS registrar tracking',
        'Public username research across 100+ services',
      ],
      specs: 'OPEN SOURCE INTELLIGENCE • LAWFUL PUBLIC RECORDS',
      buttonText: 'ACCESS OSINT SUITE',
      toolUrl: '/tools/osint-tools',
      enabled: true,
    },
    {
      id: 'ip-intelligence',
      name: 'IP INTELLIGENCE & STUN',
      badge: 'NETWORK RECON',
      badgeColor: '#2563EB',
      icon: '📡',
      desc: 'Network transport research and STUN protocol telemetry. Resolves transport layers and evaluates proxy routing structures.',
      features: [
        'Network transport research & candidate gathering',
        'STUN/WebRTC analysis & NAT unmasking research',
        'ASN information & network diagnostic utilities',
      ],
      specs: 'NETWORK FORENSICS • RECONNAISSANCE RESEARCH',
      buttonText: 'ACCESS IP INTEL',
      toolUrl: '/tools/ip-intelligence',
      enabled: true,
    },
    {
      id: 'digital-forensics',
      name: 'EVIDENCE HASH & INTEGRITY',
      badge: 'FORENSIC STANDARDS',
      badgeColor: '#F1F5F9',
      icon: '#',
      desc: 'Cryptographic checksum verification tool for digital evidence integrity. Generates Section 65B compliant audit metadata.',
      features: [
        'Simultaneous MD5, SHA-1, SHA-256, and SHA-512 calculation',
        'Zero-write read streaming preserving file access timestamps',
        'Batch processing for seized memory dumps and disk images',
      ],
      specs: 'CRYPTOGRAPHIC INTEGRITY • CHAIN OF CUSTODY',
      buttonText: 'CALCULATE HASHES',
      toolUrl: '/tools/digital-forensics',
      enabled: true,
    },
  ],
  projects: [
    {
      id: 'P-001',
      name: 'VAJAR INTEL BOT',
      desc: 'AI-powered cybercrime investigation Telegram bot. Performs phone, email, and social OSINT in seconds. Deployed to assist authorized Cyber Cell units across India.',
      tech: ['Python', 'Telegram API', 'OSINT APIs', 'AI/ML'],
      status: 'ACTIVE DEPLOYMENT',
      statusColor: '#38BDF8',
      published: true,
    },
    {
      id: 'P-002',
      name: 'VAJAR IP FORENSIC',
      desc: 'Advanced IP investigation GUI using STUN protocol for real IP detection behind VPN/proxy layers. Engineered for cyber forensic units.',
      tech: ['Python', 'STUN Protocol', 'Network APIs', 'GUI'],
      status: 'ACTIVE DEPLOYMENT',
      statusColor: '#38BDF8',
      published: true,
    },
    {
      id: 'P-003',
      name: 'CDR & IPDR ANALYZER',
      desc: 'Forensic toolkit for telecom Call Detail Records and IPDR logs. Eliminates the 15–30 day telecom delay with instant client-side intelligence.',
      tech: ['JavaScript', 'Leaflet', 'PapaParse', 'SheetJS'],
      status: 'OPEN SOURCE',
      statusColor: '#FF9933',
      link: 'https://github.com/TheCyberIndia/cdr-and-ipdr',
      published: true,
    },
    {
      id: 'P-004',
      name: 'THE CYBER INDIA PLATFORM',
      desc: 'Sovereign cyber intelligence platform offering web-based forensic workbenches, OSINT recon suites, and community cybersecurity education.',
      tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Crypto'],
      status: 'LIVE PLATFORM',
      statusColor: '#138808',
      published: true,
    },
  ],
  capabilities: [
    {
      cat: 'INVESTIGATION & OSINT',
      id: 'intel',
      accentColor: '#FF9933',
      items: [
        { name: 'OSINT & Reconnaissance', val: 92 },
        { name: 'SOCMINT & Social Profiling', val: 85 },
        { name: 'GEOINT & Location Tracing', val: 80 },
        { name: 'Cybercrime Investigation', val: 90 },
        { name: 'Digital Evidence Preservation', val: 82 },
        { name: 'Financial & Crypto Tracking', val: 75 },
      ],
    },
    {
      cat: 'TECHNICAL FORENSICS',
      id: 'tech',
      accentColor: '#38BDF8',
      items: [
        { name: 'Python Automation & Scripting', val: 85 },
        { name: 'Linux & Forensic Toolkits', val: 88 },
        { name: 'Networking & STUN Protocols', val: 82 },
        { name: 'MITRE ATT&CK Framework', val: 80 },
        { name: 'Malware Traffic Analysis', val: 70 },
        { name: 'Threat Intelligence Feeds', val: 78 },
      ],
    },
    {
      cat: 'ANALYTICAL PLATFORMS',
      id: 'tools',
      accentColor: '#138808',
      items: [
        { name: 'CDR & IPDR Analyzers', val: 95 },
        { name: 'Shodan / Censys Recon', val: 88 },
        { name: 'Wireshark Packet Analysis', val: 80 },
        { name: 'OpenCTI Threat Modeling', val: 75 },
        { name: 'ExifTool Metadata Extraction', val: 85 },
        { name: 'Hashcalc Evidence Integrity', val: 90 },
      ],
    },
  ],
  founder: {
    name: 'HARIOM SINGH',
    role: 'LEAD CYBERCRIME INVESTIGATOR & FOUNDER',
    location: 'Gorakhpur, Uttar Pradesh, India 🇮🇳',
    bio: [
      'An independent cyber intelligence and technology initiative focused on OSINT research, digital investigation, telecom analytics, cybersecurity education and development of privacy-conscious investigation utilities.',
      'Experienced in digital forensics and law enforcement casework, solving complex telecom format bottlenecks through client-side automation tools.',
      'Committed to India\'s sovereign digital defense, lawful casework assistance, and high-standard forensic tools.',
    ],
    avatar: '/profile.jpg',
    terminalLines: [
      { text: '> LOADING OPERATOR DOSSIER...', color: '#8B9BB0' },
      { text: '> NAME: HARIOM SINGH', color: '#F1F5F9' },
      { text: '> ROLE: LEAD CYBERCRIME INVESTIGATOR & FOUNDER', color: '#38BDF8' },
      { text: '> MISSION: SOVEREIGN CYBER DEFENSE & TELECOM FORENSICS', color: '#FF9933' },
      { text: '> LOCATION: GORAKHPUR, UTTAR PRADESH, INDIA 🇮🇳', color: '#F1F5F9' },
      { text: '> EDUCATION: BCA — COMPUTER APPLICATIONS', color: '#B8C4D6' },
      { text: '> LEA CASEWORK: DEFRONIX & POLICE CASE ASSISTANCE', color: '#FF9933' },
      { text: '> STATUS: 🟢 ACTIVE FOR LAWFUL DEFENSIVE COLLABORATION', color: '#138808' },
    ],
  },
  contact: {
    heading: 'SECURE CHANNEL',
    subtitle: 'FOR LAW ENFORCEMENT CASEWORK • TELECOM ANALYSIS • OSINT INQUIRIES • DEFENSE RESEARCH',
    email: 'thecyberindia.official@gmail.com',
    socials: [
      { label: 'YOUTUBE', url: 'https://youtube.com/@thecyberindia', handle: '@thecyberindia', color: '#FF003C' },
      { label: 'INSTAGRAM', url: 'https://instagram.com/thecyberindia', handle: '@thecyberindia', color: '#FF9933' },
      { label: 'GITHUB', url: 'https://github.com/TheCyberIndia', handle: 'TheCyberIndia', color: '#38BDF8' },
      { label: 'LINKEDIN', url: 'https://linkedin.com/in/hariom-singh-', handle: 'Hariom Singh', color: '#2563EB' },
    ],
  },
  footer: {
    brandName: 'THE CYBER INDIA',
    tagline: 'DEFENSE INTELLIGENCE PLATFORM — INDIA',
    description: 'Independent cybersecurity and intelligence initiative providing lawful investigation utilities, telecom analytics, digital forensics, cybersecurity research and education. Founded by Hariom Singh.',
    founderCredit: 'FOUNDED BY HARIOM SINGH',
    portalLinks: [
      { label: 'About the Founder', href: '/about' },
      { label: 'Contact Desk', href: '/contact' },
      { label: 'Legal Disclaimer', href: '/disclaimer' },
      { label: 'Admin Gateway', href: '/admin' },
    ],
  },
  seo: {
    metaTitle: 'THE CYBER INDIA — India\'s Cyber Intelligence Platform',
    metaDescription: 'LEARN • INVESTIGATE • PROTECT. Sovereign cyber intelligence, Call Detail Record (CDR) analysis, IPDR session forensics, and OSINT platform. Founded by Hariom Singh.',
    keywords: [
      'The Cyber India',
      'Hariom Singh',
      'Cyber Intelligence Platform',
      'CDR Analyzer',
      'IPDR Analyzer',
      'Digital Forensics India',
      'OSINT Investigation',
      'Cybercrime Investigation',
    ],
    ogImage: '/profile.jpg',
  },
  media: [
    {
      id: 'med-1',
      name: 'official_profile_emblem.jpg',
      url: '/profile.jpg',
      size: 145000,
      type: 'image/jpeg',
      uploadedAt: '2026-11-20',
    },
    {
      id: 'med-2',
      name: 'cyber_warrior_poster.jpg',
      url: '/media/cyber_warrior_poster.jpg',
      size: 280000,
      type: 'image/jpeg',
      uploadedAt: '2026-11-20',
    },
    {
      id: 'med-3',
      name: 'mr_cyberking_hariom.jpg',
      url: '/hariom.jpg',
      size: 210000,
      type: 'image/jpeg',
      uploadedAt: '2026-11-20',
    },
  ],
};

const STORAGE_KEY = 'tci_site_config_v2';

interface SiteConfigContextType {
  config: SiteConfig;
  updateConfig: (newConfig: Partial<SiteConfig>) => void;
  resetConfig: () => void;
  exportConfigJson: () => string;
  importConfigJson: (jsonStr: string) => boolean;
}

const SiteConfigContext = createContext<SiteConfigContextType>({
  config: DEFAULT_SITE_CONFIG,
  updateConfig: () => {},
  resetConfig: () => {},
  exportConfigJson: () => '',
  importConfigJson: () => false,
});

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setConfig((prev) => ({
          ...prev,
          ...parsed,
          settings: { ...prev.settings, ...parsed.settings },
          hero: { ...prev.hero, ...parsed.hero },
          founder: { ...prev.founder, ...parsed.founder },
          contact: { ...prev.contact, ...parsed.contact },
          footer: { ...prev.footer, ...parsed.footer },
          seo: { ...prev.seo, ...parsed.seo },
        }));
      }
    } catch (e) {
      console.warn('Failed to load site config from storage:', e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  const updateConfig = (newPartial: Partial<SiteConfig>) => {
    setConfig((prev) => {
      const updated = { ...prev, ...newPartial };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to persist site config:', err);
      }
      return updated;
    });
  };

  const resetConfig = () => {
    setConfig(DEFAULT_SITE_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const exportConfigJson = () => {
    return JSON.stringify(config, null, 2);
  };

  const importConfigJson = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed && typeof parsed === 'object') {
        updateConfig(parsed);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  return (
    <SiteConfigContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        exportConfigJson,
        importConfigJson,
      }}
    >
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}
