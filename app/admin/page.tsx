'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  useSiteConfig,
  NavItem,
  ServiceItem,
  ToolItem,
  ProjectItem,
  MediaItem,
} from '@/components/siteConfig';
import {
  verifyAdminPassword,
  checkAdminSession,
  destroyAdminSession,
  changeAdminPassword,
  recoverAdminPassword,
  isLockedOut,
} from '@/components/adminAuth';
import {
  Settings,
  Compass,
  Layout,
  Briefcase,
  Wrench,
  FolderGit2,
  User,
  Mail,
  PanelBottom,
  Globe,
  Image as ImageIcon,
  ShieldAlert,
  LogOut,
  Save,
  CheckCircle2,
  Trash2,
  Plus,
  RefreshCw,
  Download,
  Upload,
  Eye,
  Key,
  Copy,
  Check,
  Menu,
  X,
  ExternalLink,
} from 'lucide-react';

const ADMIN_TABS = [
  { id: 'settings', label: 'WEBSITE SETTINGS', icon: Settings },
  { id: 'navigation', label: 'NAVIGATION', icon: Compass },
  { id: 'hero', label: 'HOME PAGE', icon: Layout },
  { id: 'services', label: 'SERVICES', icon: Briefcase },
  { id: 'tools', label: 'TOOLS & ARSENAL', icon: Wrench },
  { id: 'projects', label: 'PROJECTS', icon: FolderGit2 },
  { id: 'founder', label: 'FOUNDER PROFILE', icon: User },
  { id: 'contact', label: 'CONTACT INFO', icon: Mail },
  { id: 'footer', label: 'FOOTER', icon: PanelBottom },
  { id: 'seo', label: 'SEO & METADATA', icon: Globe },
  { id: 'media', label: 'MEDIA MANAGER', icon: ImageIcon },
  { id: 'security', label: 'SECURITY & USERS', icon: ShieldAlert },
];

export default function AdminPage() {
  const { config, updateConfig, resetConfig, exportConfigJson, importConfigJson } = useSiteConfig();

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [lockoutSec, setLockoutSec] = useState(0);
  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryKeyInput, setRecoveryKeyInput] = useState('');
  const [newPassInput, setNewPassInput] = useState('');
  const [recoverySuccess, setRecoverySuccess] = useState('');

  // Admin Dashboard State
  const [activeTab, setActiveTab] = useState('settings');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [saveToast, setSaveToast] = useState(false);

  // Draft local copy of config for active editing
  const [draft, setDraft] = useState(config);

  // Sync draft whenever global config changes
  useEffect(() => {
    setDraft(config);
  }, [config]);

  // Check existing session & lockouts on mount
  useEffect(() => {
    if (checkAdminSession()) {
      setIsAuthenticated(true);
    }
    const lo = isLockedOut();
    if (lo.locked) {
      setLockoutSec(lo.remainingSec);
    }
  }, []);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutSec <= 0) return;
    const t = setInterval(() => {
      setLockoutSec((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [lockoutSec]);

  const triggerSaveNotification = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2500);
  };

  // Login handler
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const lo = isLockedOut();
    if (lo.locked) {
      setLockoutSec(lo.remainingSec);
      setLoginError(`Rate-limited. Security lockout active for ${lo.remainingSec}s.`);
      return;
    }

    const verified = await verifyAdminPassword(passwordInput);
    if (verified) {
      setIsAuthenticated(true);
      setPasswordInput('');
    } else {
      const checkLo = isLockedOut();
      if (checkLo.locked) {
        setLockoutSec(checkLo.remainingSec);
        setLoginError(`Too many failed attempts. Temporary lockout for ${checkLo.remainingSec}s.`);
      } else {
        setLoginError('Authentication denied. Invalid master credentials.');
      }
    }
  };

  // Recovery handler
  const handleRecovery = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setRecoverySuccess('');
    const res = await recoverAdminPassword(recoveryKeyInput, newPassInput);
    if (res.success) {
      setRecoverySuccess('Password successfully reset! You can now log in.');
      setShowRecovery(false);
      setRecoveryKeyInput('');
      setNewPassInput('');
    } else {
      setLoginError(res.error || 'Password reset failed.');
    }
  };

  // Logout handler
  const handleLogout = () => {
    destroyAdminSession();
    setIsAuthenticated(false);
  };

  // Global Save
  const handleSaveAll = () => {
    updateConfig(draft);
    triggerSaveNotification();
  };

  // ══════════ LOGIN / AUTH GATEWAY SCREEN ══════════
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] flex items-center justify-center p-4 relative selection:bg-[#38BDF8]/30 selection:text-white">
        <div className="w-full max-w-md card-cyber p-8 sm:p-10 bg-[#0B1728]/95 border-[#38BDF8]/30 shadow-2xl relative z-10">
          <div className="text-center mb-8 space-y-2">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#38BDF8]/40 bg-[#101D30] mx-auto shadow-[0_0_20px_rgba(56,189,248,0.25)] flex items-center justify-center">
              <img
                src="/profile.jpg"
                alt="THE CYBER INDIA"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/profile.jpg';
                }}
              />
            </div>
            <h1 className="font-orbitron font-black text-xl text-white tracking-wider pt-2">
              THE CYBER INDIA
            </h1>
            <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase font-semibold">
              ADMIN COMMAND CENTER
            </div>
          </div>

          {showRecovery ? (
            <form onSubmit={handleRecovery} className="space-y-4">
              <div className="font-mono text-xs text-[#FF9933] pb-1 font-semibold flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5" />
                <span>// AUTHORIZED OWNER PASSWORD RECOVERY</span>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">
                  Recovery Passphrase / Master Key:
                </label>
                <input
                  type="password"
                  required
                  value={recoveryKeyInput}
                  onChange={(e) => setRecoveryKeyInput(e.target.value)}
                  placeholder="Enter authorized recovery key"
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">
                  New Admin Password (min 8 chars):
                </label>
                <input
                  type="password"
                  required
                  value={newPassInput}
                  onChange={(e) => setNewPassInput(e.target.value)}
                  placeholder="Enter new strong password"
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              {loginError && (
                <div className="p-3 rounded-lg bg-[#FF003C]/10 border border-[#FF003C]/30 font-mono text-xs text-[#FF003C]">
                  ✕ {loginError}
                </div>
              )}

              <button
                type="submit"
                className="btn-electric w-full py-3 text-xs font-bold"
              >
                [ RESET PASSWORD & RESTORE ACCESS ]
              </button>

              <button
                type="button"
                onClick={() => setShowRecovery(false)}
                className="w-full text-center font-mono text-xs text-[#8B9BB0] hover:text-white pt-2 cursor-pointer"
              >
                ← Back to standard login
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="font-mono text-xs text-[#8B9BB0] flex items-center justify-between">
                <span>root@thecyberindia:~$ auth</span>
                <span className="text-[#138808] font-bold">SHA-256 SALT</span>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#B8C4D6] mb-2 uppercase font-semibold">
                  Administrator Master Key:
                </label>
                <input
                  type="password"
                  required
                  disabled={lockoutSec > 0}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter master password"
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white focus:outline-none focus:border-[#38BDF8] disabled:opacity-50"
                />
              </div>

              {loginError && (
                <div className="p-3 rounded-lg bg-[#FF003C]/10 border border-[#FF003C]/30 font-mono text-xs text-[#FF003C] animate-in fade-in">
                  ✕ {loginError}
                </div>
              )}

              {recoverySuccess && (
                <div className="p-3 rounded-lg bg-[#138808]/15 border border-[#138808]/40 font-mono text-xs text-[#4ADE80] animate-in fade-in">
                  ✓ {recoverySuccess}
                </div>
              )}

              {lockoutSec > 0 && (
                <div className="p-3 rounded-lg bg-[#FF9933]/10 border border-[#FF9933]/30 font-mono text-xs text-[#FF9933]">
                  ⏱ Brute-force protection: Locked for {lockoutSec}s
                </div>
              )}

              <button
                type="submit"
                disabled={lockoutSec > 0}
                className="btn-electric w-full py-3.5 text-xs font-bold tracking-wider disabled:opacity-50"
              >
                [ AUTHENTICATE COMMAND CONSOLE ]
              </button>

              <div className="flex items-center justify-between pt-3 text-[11px] font-mono text-[#8B9BB0]">
                <button
                  type="button"
                  onClick={() => setShowRecovery(true)}
                  className="hover:text-[#38BDF8] transition-colors cursor-pointer"
                >
                  Forgot or recover password?
                </button>
                <Link href="/" className="hover:text-white transition-colors">
                  ← Website
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ══════════ AUTHENTICATED COMMAND CONSOLE DASHBOARD ══════════
  return (
    <div className="min-h-screen bg-[#07111F] text-[#F1F5F9] flex flex-col selection:bg-[#38BDF8]/30 selection:text-white">
      {/* Save Notification Toast */}
      {saveToast && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 px-5 py-3 rounded-xl bg-[#101D30] border border-[#38BDF8] text-[#F1F5F9] shadow-[0_10px_35px_rgba(7,17,31,0.9)] animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="w-5 h-5 text-[#38BDF8]" />
          <div className="font-mono text-xs font-bold">
            ✓ CHANGES SAVED & PERSISTED TO LIVE WEBSITE!
          </div>
        </div>
      )}

      {/* Top Console Navigation Bar */}
      <header className="h-16 bg-[#0B1728] border-b border-white/[0.08] px-4 sm:px-6 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="p-2 rounded-lg bg-[#101D30] border border-white/[0.08] text-white lg:hidden"
            aria-label="Toggle sidebar"
          >
            {mobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg overflow-hidden border border-[#38BDF8]/40 bg-[#101D30]">
              <img
                src={draft.settings.logoUrl || '/profile.jpg'}
                alt="Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-orbitron font-bold text-xs sm:text-sm text-white tracking-wider flex items-center gap-2">
                <span>THE CYBER INDIA</span>
                <span className="badge-pill-electric text-[9px] py-0.5 px-2">CMS v2.5</span>
              </div>
              <div className="font-mono text-[9px] text-[#8B9BB0] hidden sm:block">
                OPERATOR: {draft.settings.founderBranding || 'Hariom Singh'} [ROOT]
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline py-1.5 px-3.5 text-[11px] rounded-lg hidden sm:flex items-center gap-1.5"
          >
            <span>PREVIEW SITE</span>
            <ExternalLink className="w-3 h-3" />
          </Link>

          <button
            type="button"
            onClick={handleSaveAll}
            className="btn-electric py-1.5 px-4 text-[11px] rounded-lg flex items-center gap-1.5 shadow-md"
          >
            <Save className="w-3.5 h-3.5" />
            <span>SAVE LIVE</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="p-2 rounded-lg bg-[#FF003C]/10 border border-[#FF003C]/30 text-[#FF003C] hover:bg-[#FF003C]/20 transition-colors"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Workspace with Sidebar & Editor */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside
          className={`w-64 bg-[#0B1728]/95 border-r border-white/[0.08] flex flex-col shrink-0 overflow-y-auto transition-all duration-300 z-20 ${
            mobileSidebarOpen
              ? 'fixed inset-y-16 left-0 shadow-2xl'
              : 'hidden lg:flex'
          }`}
        >
          <div className="p-3 space-y-1">
            <div className="font-mono text-[10px] text-[#8B9BB0] px-3 py-2 uppercase tracking-widest font-semibold">
              // MANAGEMENT MODULES
            </div>
            {ADMIN_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-mono text-xs tracking-wider transition-all text-left cursor-pointer ${
                    isActive
                      ? 'bg-[#38BDF8]/15 border border-[#38BDF8]/40 text-[#38BDF8] font-bold shadow-[0_0_15px_rgba(56,189,248,0.15)]'
                      : 'text-[#B8C4D6] hover:bg-[#101D30] hover:text-white border border-transparent'
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-auto p-4 border-t border-white/[0.08] space-y-2 font-mono text-[10px] text-[#8B9BB0]">
            <div className="flex items-center justify-between">
              <span>Persistence:</span>
              <span className="text-[#4ADE80]">LOCAL + JSON</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Security:</span>
              <span className="text-[#38BDF8]">SHA-256 SALT</span>
            </div>
          </div>
        </aside>

        {/* Content Editor Panel */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Header of Active Section */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
            <div>
              <div className="font-mono text-xs text-[#38BDF8] tracking-widest uppercase">
                root@thecyberindia:~$ manage --module {activeTab}
              </div>
              <h2 className="font-orbitron font-black text-2xl text-white tracking-wide mt-1">
                {ADMIN_TABS.find((t) => t.id === activeTab)?.label}
              </h2>
            </div>

            <button
              type="button"
              onClick={handleSaveAll}
              className="btn-electric py-2 px-5 text-xs font-bold self-start sm:self-auto flex items-center gap-2"
            >
              <Save className="w-3.5 h-3.5" />
              <span>APPLY CHANGES</span>
            </button>
          </div>

          {/* ══════════ TAB 1: WEBSITE SETTINGS ══════════ */}
          {activeTab === 'settings' && (
            <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                    Website Title:
                  </label>
                  <input
                    type="text"
                    value={draft.settings.siteTitle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, siteTitle: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                    Founder / Operator Branding Name:
                  </label>
                  <input
                    type="text"
                    value={draft.settings.founderBranding}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, founderBranding: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                  Website Global Description:
                </label>
                <textarea
                  rows={3}
                  value={draft.settings.siteDescription}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      settings: { ...draft.settings, siteDescription: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                    Emblem / Logo URL:
                  </label>
                  <input
                    type="text"
                    value={draft.settings.logoUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, logoUrl: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-2 uppercase font-semibold">
                    Electric Blue Accent Color:
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={draft.settings.electricBlue}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          settings: { ...draft.settings, electricBlue: e.target.value },
                        })
                      }
                      className="w-12 h-11 bg-transparent cursor-pointer rounded"
                    />
                    <input
                      type="text"
                      value={draft.settings.electricBlue}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          settings: { ...draft.settings, electricBlue: e.target.value },
                        })
                      }
                      className="flex-1 bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              {/* Color Palette Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Primary Background:</label>
                  <input
                    type="text"
                    value={draft.settings.primaryBg}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, primaryBg: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-2.5 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Card Background:</label>
                  <input
                    type="text"
                    value={draft.settings.cardBg}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, cardBg: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-2.5 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Saffron Accent:</label>
                  <input
                    type="text"
                    value={draft.settings.saffron}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        settings: { ...draft.settings, saffron: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-2.5 font-mono text-xs text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ══════════ TAB 2: NAVIGATION MANAGEMENT ══════════ */}
          {activeTab === 'navigation' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="font-mono text-xs text-[#8B9BB0]">
                  Configure main menu links, ordering, visibility, and sub-item dropdown catalogs.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const newItem: NavItem = {
                      id: `nav-${Date.now()}`,
                      label: 'NEW LINK',
                      href: '/new-link',
                      enabled: true,
                    };
                    setDraft({ ...draft, navigation: [...draft.navigation, newItem] });
                  }}
                  className="btn-electric py-2 px-4 text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ADD MENU ITEM</span>
                </button>
              </div>

              <div className="space-y-4">
                {draft.navigation.map((item, idx) => (
                  <div
                    key={item.id}
                    className="card-cyber p-5 bg-[#0B1728] space-y-4 border-white/[0.08]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#8B9BB0]">#{idx + 1}</span>
                        <input
                          type="text"
                          value={item.label}
                          onChange={(e) => {
                            const updated = [...draft.navigation];
                            updated[idx].label = e.target.value;
                            setDraft({ ...draft, navigation: updated });
                          }}
                          className="bg-[#07111F] border border-white/[0.1] rounded-lg px-3 py-1.5 font-orbitron font-bold text-sm text-white"
                        />
                        <input
                          type="text"
                          value={item.href}
                          onChange={(e) => {
                            const updated = [...draft.navigation];
                            updated[idx].href = e.target.value;
                            setDraft({ ...draft, navigation: updated });
                          }}
                          className="bg-[#07111F] border border-white/[0.1] rounded-lg px-3 py-1.5 font-mono text-xs text-[#B8C4D6]"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...draft.navigation];
                            updated[idx].enabled = !updated[idx].enabled;
                            setDraft({ ...draft, navigation: updated });
                          }}
                          className={`px-3 py-1 rounded font-mono text-xs font-bold ${
                            item.enabled
                              ? 'bg-[#138808]/20 text-[#4ADE80] border border-[#138808]/40'
                              : 'bg-white/[0.05] text-[#8B9BB0] border border-white/[0.1]'
                          }`}
                        >
                          {item.enabled ? 'ENABLED' : 'DISABLED'}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const filtered = draft.navigation.filter((_, i) => i !== idx);
                            setDraft({ ...draft, navigation: filtered });
                          }}
                          className="p-1.5 rounded text-[#FF003C] hover:bg-[#FF003C]/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* SubItems / Dropdown items if any */}
                    {item.subItems && (
                      <div className="pl-6 border-l border-[#38BDF8]/20 space-y-2 pt-2">
                        <div className="font-mono text-[10px] text-[#38BDF8] uppercase tracking-wider">
                          Dropdown Sub-Items:
                        </div>
                        {item.subItems.map((sub, sIdx) => (
                          <div key={sIdx} className="flex items-center gap-2">
                            <input
                              type="text"
                              value={sub.label}
                              onChange={(e) => {
                                const updated = [...draft.navigation];
                                if (updated[idx].subItems) {
                                  updated[idx].subItems![sIdx].label = e.target.value;
                                }
                                setDraft({ ...draft, navigation: updated });
                              }}
                              className="bg-[#07111F] border border-white/[0.06] rounded px-2.5 py-1 font-sans text-xs text-white"
                            />
                            <input
                              type="text"
                              value={sub.href}
                              onChange={(e) => {
                                const updated = [...draft.navigation];
                                if (updated[idx].subItems) {
                                  updated[idx].subItems![sIdx].href = e.target.value;
                                }
                                setDraft({ ...draft, navigation: updated });
                              }}
                              className="bg-[#07111F] border border-white/[0.06] rounded px-2.5 py-1 font-mono text-xs text-[#B8C4D6]"
                            />
                            {sub.badge && (
                              <input
                                type="text"
                                value={sub.badge}
                                onChange={(e) => {
                                  const updated = [...draft.navigation];
                                  if (updated[idx].subItems) {
                                    updated[idx].subItems![sIdx].badge = e.target.value;
                                  }
                                  setDraft({ ...draft, navigation: updated });
                                }}
                                className="bg-[#07111F] border border-white/[0.06] rounded px-2 py-1 font-mono text-[10px] text-[#38BDF8] w-20 text-center"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════ TAB 3: HOME PAGE (HERO) MANAGEMENT ══════════ */}
          {activeTab === 'hero' && (
            <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Prefix:
                  </label>
                  <input
                    type="text"
                    value={draft.hero.headingPrefix}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, headingPrefix: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Highlight 1 (Electric Blue):
                  </label>
                  <input
                    type="text"
                    value={draft.hero.headingHighlight1}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, headingHighlight1: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-[#38BDF8]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Highlight 2:
                  </label>
                  <input
                    type="text"
                    value={draft.hero.headingHighlight2}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, headingHighlight2: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Hero Tagline / Subtitle:
                </label>
                <input
                  type="text"
                  value={draft.hero.platformTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, platformTitle: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-[#FF9933]"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Hero Mission Description:
                </label>
                <textarea
                  rows={3}
                  value={draft.hero.description}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      hero: { ...draft.hero, description: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white"
                />
              </div>

              {/* CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Primary CTA Button Text:</label>
                  <input
                    type="text"
                    value={draft.hero.primaryCtaText}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, primaryCtaText: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Secondary CTA Button Text:</label>
                  <input
                    type="text"
                    value={draft.hero.secondaryCtaText}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, secondaryCtaText: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                  />
                </div>
              </div>

              {/* Video URL & Poster */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Cyber Warrior Video URL:</label>
                  <input
                    type="text"
                    value={draft.hero.videoUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, videoUrl: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#B8C4D6] mb-1.5">Video Poster Image URL:</label>
                  <input
                    type="text"
                    value={draft.hero.videoPoster}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, videoPoster: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ══════════ TAB 4: SERVICES MANAGEMENT ══════════ */}
          {activeTab === 'services' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="font-mono text-xs text-[#8B9BB0]">
                  Add, edit, reorder, or publish/unpublish mission services.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const newSvc: ServiceItem = {
                      id: `svc-${Date.now()}`,
                      code: 'SVC-CUSTOM',
                      title: 'NEW SERVICE TITLE',
                      icon: '🛡️',
                      accent: 'electric',
                      short: 'Detailed overview of the cybersecurity engineering service.',
                      tags: ['Security', 'Forensics'],
                      link: '/services',
                      published: true,
                    };
                    setDraft({ ...draft, services: [...draft.services, newSvc] });
                  }}
                  className="btn-electric py-2 px-4 text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ADD SERVICE</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {draft.services.map((svc, idx) => (
                  <div key={svc.id} className="card-cyber p-5 bg-[#0B1728] space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={svc.code}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[idx].code = e.target.value;
                            setDraft({ ...draft, services: updated });
                          }}
                          className="bg-[#07111F] border border-white/[0.1] rounded px-2.5 py-1 font-mono text-xs text-[#38BDF8]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...draft.services];
                            updated[idx].published = !updated[idx].published;
                            setDraft({ ...draft, services: updated });
                          }}
                          className={`font-mono text-[10px] px-2.5 py-1 rounded font-bold ${
                            svc.published
                              ? 'bg-[#138808]/20 text-[#4ADE80] border border-[#138808]/40'
                              : 'bg-white/[0.05] text-[#8B9BB0] border border-white/[0.1]'
                          }`}
                        >
                          {svc.published ? 'PUBLISHED' : 'DRAFT'}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const filtered = draft.services.filter((_, i) => i !== idx);
                          setDraft({ ...draft, services: filtered });
                        }}
                        className="text-[#FF003C] hover:bg-[#FF003C]/10 p-1.5 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Title:</label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => {
                          const updated = [...draft.services];
                          updated[idx].title = e.target.value;
                          setDraft({ ...draft, services: updated });
                        }}
                        className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-orbitron font-bold text-xs text-white"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Description:</label>
                      <textarea
                        rows={2}
                        value={svc.short}
                        onChange={(e) => {
                          const updated = [...draft.services];
                          updated[idx].short = e.target.value;
                          setDraft({ ...draft, services: updated });
                        }}
                        className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-sans text-xs text-[#B8C4D6]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Route Link:</label>
                        <input
                          type="text"
                          value={svc.link}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[idx].link = e.target.value;
                            setDraft({ ...draft, services: updated });
                          }}
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-[#38BDF8]"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Tags (comma-separated):</label>
                        <input
                          type="text"
                          value={svc.tags.join(', ')}
                          onChange={(e) => {
                            const updated = [...draft.services];
                            updated[idx].tags = e.target.value.split(',').map((t) => t.trim());
                            setDraft({ ...draft, services: updated });
                          }}
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════ TAB 5: TOOLS MANAGEMENT ══════════ */}
          {activeTab === 'tools' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="font-mono text-xs text-[#8B9BB0]">
                  Manage CDR, IPDR, OSINT, and cryptographic forensic tools.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const newTool: ToolItem = {
                      id: `tool-${Date.now()}`,
                      name: 'NEW TOOL ENGINE',
                      badge: 'NEW FORENSIC TOOL',
                      badgeColor: '#38BDF8',
                      icon: '🔍',
                      desc: 'Tool description and forensic utility details.',
                      features: ['Automated parsing', 'Instant export'],
                      specs: 'CLIENT PRIVACY • ZERO SERVER LOGS',
                      buttonText: 'OPEN TOOL',
                      toolUrl: '/tools',
                      enabled: true,
                    };
                    setDraft({ ...draft, tools: [...draft.tools, newTool] });
                  }}
                  className="btn-electric py-2 px-4 text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ADD TOOL</span>
                </button>
              </div>

              <div className="space-y-4">
                {draft.tools.map((tool, idx) => (
                  <div key={tool.id} className="card-cyber p-5 bg-[#0B1728] space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <input
                          type="text"
                          value={tool.name}
                          onChange={(e) => {
                            const updated = [...draft.tools];
                            updated[idx].name = e.target.value;
                            setDraft({ ...draft, tools: updated });
                          }}
                          className="bg-[#07111F] border border-white/[0.1] rounded px-3 py-1 font-orbitron font-bold text-sm text-white"
                        />
                        <input
                          type="text"
                          value={tool.badge}
                          onChange={(e) => {
                            const updated = [...draft.tools];
                            updated[idx].badge = e.target.value;
                            setDraft({ ...draft, tools: updated });
                          }}
                          className="bg-[#07111F] border border-white/[0.1] rounded px-2.5 py-1 font-mono text-[10px] text-[#38BDF8]"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...draft.tools];
                            updated[idx].enabled = !updated[idx].enabled;
                            setDraft({ ...draft, tools: updated });
                          }}
                          className={`font-mono text-xs px-3 py-1 rounded font-bold ${
                            tool.enabled
                              ? 'bg-[#138808]/20 text-[#4ADE80] border border-[#138808]/40'
                              : 'bg-white/[0.05] text-[#8B9BB0] border border-white/[0.1]'
                          }`}
                        >
                          {tool.enabled ? 'ACTIVE' : 'DISABLED'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const filtered = draft.tools.filter((_, i) => i !== idx);
                            setDraft({ ...draft, tools: filtered });
                          }}
                          className="text-[#FF003C] hover:bg-[#FF003C]/10 p-1.5 rounded"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Description:</label>
                      <textarea
                        rows={2}
                        value={tool.desc}
                        onChange={(e) => {
                          const updated = [...draft.tools];
                          updated[idx].desc = e.target.value;
                          setDraft({ ...draft, tools: updated });
                        }}
                        className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-sans text-xs text-[#B8C4D6]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Tool URL:</label>
                        <input
                          type="text"
                          value={tool.toolUrl}
                          onChange={(e) => {
                            const updated = [...draft.tools];
                            updated[idx].toolUrl = e.target.value;
                            setDraft({ ...draft, tools: updated });
                          }}
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Button Text:</label>
                        <input
                          type="text"
                          value={tool.buttonText}
                          onChange={(e) => {
                            const updated = [...draft.tools];
                            updated[idx].buttonText = e.target.value;
                            setDraft({ ...draft, tools: updated });
                          }}
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Privacy Specs:</label>
                        <input
                          type="text"
                          value={tool.specs}
                          onChange={(e) => {
                            const updated = [...draft.tools];
                            updated[idx].specs = e.target.value;
                            setDraft({ ...draft, tools: updated });
                          }}
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-[#8B9BB0]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════ TAB 6: PROJECTS MANAGEMENT ══════════ */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <p className="font-mono text-xs text-[#8B9BB0]">
                  Manage open-source and active deployment projects.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const newProj: ProjectItem = {
                      id: `P-${Date.now().toString().slice(-3)}`,
                      name: 'NEW PROJECT',
                      desc: 'Project description and operational details.',
                      tech: ['Python', 'Next.js'],
                      status: 'ACTIVE DEPLOYMENT',
                      statusColor: '#38BDF8',
                      published: true,
                    };
                    setDraft({ ...draft, projects: [...draft.projects, newProj] });
                  }}
                  className="btn-electric py-2 px-4 text-xs font-bold flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>ADD PROJECT</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {draft.projects.map((proj, idx) => (
                  <div key={proj.id} className="card-cyber p-5 bg-[#0B1728] space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#38BDF8] font-bold">{proj.id}</span>
                        <input
                          type="text"
                          value={proj.name}
                          onChange={(e) => {
                            const updated = [...draft.projects];
                            updated[idx].name = e.target.value;
                            setDraft({ ...draft, projects: updated });
                          }}
                          className="bg-[#07111F] border border-white/[0.1] rounded px-2.5 py-1 font-orbitron font-bold text-xs text-white"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const filtered = draft.projects.filter((_, i) => i !== idx);
                          setDraft({ ...draft, projects: filtered });
                        }}
                        className="text-[#FF003C] hover:bg-[#FF003C]/10 p-1.5 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Description:</label>
                      <textarea
                        rows={2}
                        value={proj.desc}
                        onChange={(e) => {
                          const updated = [...draft.projects];
                          updated[idx].desc = e.target.value;
                          setDraft({ ...draft, projects: updated });
                        }}
                        className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-sans text-xs text-[#B8C4D6]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">GitHub Link:</label>
                        <input
                          type="text"
                          value={proj.link || ''}
                          onChange={(e) => {
                            const updated = [...draft.projects];
                            updated[idx].link = e.target.value;
                            setDraft({ ...draft, projects: updated });
                          }}
                          placeholder="https://github.com/..."
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[10px] text-[#8B9BB0] mb-1">Status Badge:</label>
                        <input
                          type="text"
                          value={proj.status}
                          onChange={(e) => {
                            const updated = [...draft.projects];
                            updated[idx].status = e.target.value;
                            setDraft({ ...draft, projects: updated });
                          }}
                          className="w-full bg-[#07111F] border border-white/[0.1] rounded-lg p-2 font-mono text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════ TAB 7: FOUNDER PROFILE MANAGEMENT ══════════ */}
          {activeTab === 'founder' && (
            <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Founder Name:
                  </label>
                  <input
                    type="text"
                    value={draft.founder.name}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        founder: { ...draft.founder, name: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Founder Role:
                  </label>
                  <input
                    type="text"
                    value={draft.founder.role}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        founder: { ...draft.founder, role: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-[#38BDF8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Location:
                  </label>
                  <input
                    type="text"
                    value={draft.founder.location}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        founder: { ...draft.founder, location: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Avatar Image URL:
                  </label>
                  <input
                    type="text"
                    value={draft.founder.avatar}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        founder: { ...draft.founder, avatar: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Biography Summary:
                </label>
                <textarea
                  rows={4}
                  value={draft.founder.bio.join('\n\n')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      founder: {
                        ...draft.founder,
                        bio: e.target.value.split('\n\n').filter(Boolean),
                      },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-[#B8C4D6]"
                />
              </div>
            </div>
          )}

          {/* ══════════ TAB 8: CONTACT MANAGEMENT ══════════ */}
          {activeTab === 'contact' && (
            <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Official Contact Email:
                  </label>
                  <input
                    type="email"
                    value={draft.contact.email}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, email: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-sm text-[#38BDF8]"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Section Heading:
                  </label>
                  <input
                    type="text"
                    value={draft.contact.heading}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        contact: { ...draft.contact, heading: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Subtitle / Scope:
                </label>
                <input
                  type="text"
                  value={draft.contact.subtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      contact: { ...draft.contact, subtitle: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                />
              </div>

              <div className="space-y-3 pt-2">
                <div className="font-mono text-xs text-[#38BDF8] uppercase font-semibold">
                  Verified Social Channels:
                </div>
                {draft.contact.socials.map((s, idx) => (
                  <div key={s.label} className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 rounded-xl bg-[#07111F] border border-white/[0.06]">
                    <div className="font-orbitron font-bold text-xs text-white self-center">
                      {s.label}
                    </div>
                    <input
                      type="text"
                      value={s.handle}
                      onChange={(e) => {
                        const updated = [...draft.contact.socials];
                        updated[idx].handle = e.target.value;
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, socials: updated },
                        });
                      }}
                      className="bg-[#0B1728] border border-white/[0.1] rounded px-3 py-1.5 font-mono text-xs text-white"
                    />
                    <input
                      type="text"
                      value={s.url}
                      onChange={(e) => {
                        const updated = [...draft.contact.socials];
                        updated[idx].url = e.target.value;
                        setDraft({
                          ...draft,
                          contact: { ...draft.contact, socials: updated },
                        });
                      }}
                      className="bg-[#0B1728] border border-white/[0.1] rounded px-3 py-1.5 font-mono text-xs text-[#38BDF8]"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════ TAB 9: FOOTER MANAGEMENT ══════════ */}
          {activeTab === 'footer' && (
            <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Brand Name:
                  </label>
                  <input
                    type="text"
                    value={draft.footer.brandName}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, brandName: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-orbitron text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                    Tagline:
                  </label>
                  <input
                    type="text"
                    value={draft.footer.tagline}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        footer: { ...draft.footer, tagline: e.target.value },
                      })
                    }
                    className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-[#38BDF8]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Footer Description:
                </label>
                <textarea
                  rows={3}
                  value={draft.footer.description}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      footer: { ...draft.footer, description: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white"
                />
              </div>
            </div>
          )}

          {/* ══════════ TAB 10: SEO MANAGEMENT ══════════ */}
          {activeTab === 'seo' && (
            <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-6">
              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Default Meta Title:
                </label>
                <input
                  type="text"
                  value={draft.seo.metaTitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      seo: { ...draft.seo, metaTitle: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Meta Description:
                </label>
                <textarea
                  rows={3}
                  value={draft.seo.metaDescription}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      seo: { ...draft.seo, metaDescription: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-sans text-sm text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Keywords (comma-separated):
                </label>
                <input
                  type="text"
                  value={draft.seo.keywords.join(', ')}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      seo: {
                        ...draft.seo,
                        keywords: e.target.value.split(',').map((k) => k.trim()),
                      },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                />
              </div>

              <div>
                <label className="block font-mono text-xs text-[#F1F5F9] mb-1.5 uppercase font-semibold">
                  Open Graph Share Image:
                </label>
                <input
                  type="text"
                  value={draft.seo.ogImage}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      seo: { ...draft.seo, ogImage: e.target.value },
                    })
                  }
                  className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-white"
                />
              </div>
            </div>
          )}

          {/* ══════════ TAB 11: MEDIA MANAGEMENT ══════════ */}
          {activeTab === 'media' && (
            <div className="space-y-6">
              <div className="card-cyber p-6 bg-[#0B1728] border-dashed border-[#38BDF8]/40 space-y-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-orbitron font-bold text-sm text-white">
                      UPLOAD MEDIA ASSETS
                    </h3>
                    <p className="font-sans text-xs text-[#8B9BB0]">
                      Accepts PNG, JPG, JPEG, SVG, WEBP up to 5MB. Converted securely to local image records.
                    </p>
                  </div>
                  <label className="btn-electric py-2.5 px-6 text-xs cursor-pointer flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    <span>SELECT IMAGE FILE</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        if (file.size > 5 * 1024 * 1024) {
                          alert('File size exceeds 5MB limit.');
                          return;
                        }

                        const reader = new FileReader();
                        reader.onload = (uploadEvent) => {
                          const dataUrl = uploadEvent.target?.result as string;
                          const newMedia: MediaItem = {
                            id: `med-${Date.now()}`,
                            name: file.name,
                            url: dataUrl,
                            size: file.size,
                            type: file.type,
                            uploadedAt: new Date().toISOString().split('T')[0],
                          };
                          setDraft({
                            ...draft,
                            media: [newMedia, ...draft.media],
                          });
                          triggerSaveNotification();
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Media Gallery */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {draft.media.map((med) => (
                  <div
                    key={med.id}
                    className="card-cyber p-4 bg-[#0B1728] space-y-3 group"
                  >
                    <div className="h-40 rounded-xl overflow-hidden bg-[#07111F] border border-white/[0.08] relative flex items-center justify-center">
                      <img
                        src={med.url}
                        alt={med.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="truncate font-mono text-xs text-white max-w-[150px]">
                        {med.name}
                      </div>
                      <div className="font-mono text-[10px] text-[#8B9BB0]">
                        {(med.size / 1024).toFixed(0)} KB
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(med.url);
                          alert('Media path/data copied to clipboard!');
                        }}
                        className="flex-1 py-1.5 px-3 rounded bg-[#07111F] border border-white/[0.08] hover:border-[#38BDF8] text-[11px] font-mono text-[#38BDF8] flex items-center justify-center gap-1.5"
                      >
                        <Copy className="w-3 h-3" />
                        <span>COPY URL</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`Delete media item "${med.name}"?`)) {
                            const filtered = draft.media.filter((m) => m.id !== med.id);
                            setDraft({ ...draft, media: filtered });
                          }
                        }}
                        className="p-1.5 rounded bg-[#FF003C]/10 border border-[#FF003C]/30 text-[#FF003C] hover:bg-[#FF003C]/20"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══════════ TAB 12: SECURITY & USERS ══════════ */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Change Password Card */}
              <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-5">
                <h3 className="font-orbitron font-bold text-base text-white flex items-center gap-2">
                  <Key className="w-5 h-5 text-[#38BDF8]" />
                  <span>CHANGE MASTER ADMINISTRATOR PASSWORD</span>
                </h3>
                <p className="font-sans text-xs text-[#8B9BB0]">
                  Passwords are cryptographic salted hashes. Never stored in plaintext.
                </p>

                <form
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const oldP = (form.elements.namedItem('currentPass') as HTMLInputElement).value;
                    const newP = (form.elements.namedItem('newPass') as HTMLInputElement).value;
                    const res = await changeAdminPassword(oldP, newP);
                    if (res.success) {
                      alert('Password successfully updated!');
                      form.reset();
                    } else {
                      alert(res.error || 'Password update failed.');
                    }
                  }}
                  className="space-y-4 max-w-md"
                >
                  <div>
                    <label className="block font-mono text-xs text-[#B8C4D6] mb-1">Current Password:</label>
                    <input
                      name="currentPass"
                      type="password"
                      required
                      className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-2.5 font-mono text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-[#B8C4D6] mb-1">New Strong Password (min 8 chars):</label>
                    <input
                      name="newPass"
                      type="password"
                      required
                      className="w-full bg-[#07111F] border border-white/[0.1] rounded-xl p-2.5 font-mono text-xs text-white"
                    />
                  </div>
                  <button type="submit" className="btn-electric py-2.5 px-6 text-xs font-bold">
                    [ UPDATE PASSWORD ]
                  </button>
                </form>
              </div>

              {/* Backup & Restore Card */}
              <div className="card-cyber p-6 sm:p-8 bg-[#0B1728] space-y-5">
                <h3 className="font-orbitron font-bold text-base text-white flex items-center gap-2">
                  <Download className="w-5 h-5 text-[#FF9933]" />
                  <span>FULL SITE BACKUP & JSON RESTORE</span>
                </h3>
                <p className="font-sans text-xs text-[#8B9BB0]">
                  Download a complete JSON snapshot of all website content and configurations, or restore from a previously exported backup file.
                </p>

                <div className="flex flex-wrap gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      const json = exportConfigJson();
                      const blob = new Blob([json], { type: 'application/json' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `thecyberindia_backup_${new Date().toISOString().split('T')[0]}.json`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="btn-outline py-2.5 px-6 text-xs flex items-center gap-2"
                  >
                    <Download className="w-4 h-4 text-[#38BDF8]" />
                    <span>EXPORT BACKUP JSON</span>
                  </button>

                  <label className="btn-outline py-2.5 px-6 text-xs cursor-pointer flex items-center gap-2">
                    <Upload className="w-4 h-4 text-[#FF9933]" />
                    <span>RESTORE FROM JSON</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = (uploadEvent) => {
                          const content = uploadEvent.target?.result as string;
                          const ok = importConfigJson(content);
                          if (ok) {
                            alert('Website configuration successfully imported & applied!');
                          } else {
                            alert('Invalid configuration file.');
                          }
                        };
                        reader.readAsText(file);
                      }}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      if (confirm('Reset all website settings to factory defaults?')) {
                        resetConfig();
                        alert('Site reset to default settings.');
                      }
                    }}
                    className="p-2.5 px-5 rounded-xl border border-[#FF003C]/30 text-[#FF003C] hover:bg-[#FF003C]/10 font-mono text-xs"
                  >
                    RESET TO DEFAULTS
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
