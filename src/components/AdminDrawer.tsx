import { useEffect, useState } from 'react';
import {
  Building2,
  Check,
  Copy,
  EyeOff,
  FilePlus2,
  ListChecks,
  MessageCircle,
  Pencil,
  RotateCcw,
  Settings2,
  Share2,
  Trash2,
  X,
} from 'lucide-react';
import {
  ClinicConfig,
  EstablishmentType,
  Language,
  RateCategory,
  RateItem,
} from '../types/clinic';
import { getDefaultRateCard } from '../data/rateCard';
import {
  buildClientUrl,
  buildWhatsAppSalesPitchUrl,
  countTariffChanges,
  encodeTariffDiff,
  formatINR,
  normalizeRateItemInput,
  PRESET_CONFIGS,
  sanitizePhone,
} from '../utils/clinicUtils';

const LIVE_VERCEL_URL = 'https://quantum-solutions-demo.vercel.app/';

interface AdminDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  config: ClinicConfig;
  onApplyConfig: (next: ClinicConfig) => void;
  onSwitchType: (next: ClinicConfig) => void;
  items: RateItem[];
  onSaveItems: (next: RateItem[]) => void;
  onResetItems: () => void;
  hideButton: boolean;
  onToggleHideButton: (hide: boolean) => void;
  lang: Language;
  onShowToast: (message: string) => void;
  hasShortlist?: boolean;
}

type DrawerTab = 'brand' | 'rates' | 'share';

const TYPE_OPTIONS: Array<{ value: EstablishmentType; label: string }> = [
  { value: 'hospital', label: 'Hospital' },
  { value: 'clinic', label: 'Clinic' },
  { value: 'lab', label: 'Pathology Lab' },
];

const TYPE_LABELS: Record<EstablishmentType, string> = {
  hospital: 'Hospital',
  clinic: 'Clinic',
  lab: 'Pathology Lab',
};

const CATEGORY_OPTIONS_BY_TYPE: Record<
  EstablishmentType,
  Array<{ value: RateCategory; label: string }>
> = {
  hospital: [
    { value: 'rooms', label: 'Room & ICU Tariff' },
    { value: 'consult', label: 'Specialist OPD' },
    { value: 'procedures', label: 'Surgery & Packages' },
    { value: 'diagnostics', label: 'Imaging & Lab' },
  ],
  clinic: [
    { value: 'consult', label: 'Doctor Consults' },
    { value: 'procedures', label: 'Procedures & Care' },
    { value: 'diagnostics', label: 'ECG & Quick Tests' },
    { value: 'rooms', label: 'Daycare & Vaccines' },
  ],
  lab: [
    { value: 'consult', label: 'Blood Tests' },
    { value: 'procedures', label: 'Health Packages' },
    { value: 'diagnostics', label: 'Fever & Panels' },
    { value: 'rooms', label: 'Home Visit & Express' },
  ],
};

function isPresetFieldValue(
  field: 'name' | 'city' | 'address' | 'doctorName' | 'doctorQualification' | 'doctorExperience',
  value: string
): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  return (
    trimmed === PRESET_CONFIGS.hospital[field] ||
    trimmed === PRESET_CONFIGS.clinic[field] ||
    trimmed === PRESET_CONFIGS.lab[field]
  );
}

export function AdminDrawer({
  isOpen,
  onOpenChange,
  config,
  onApplyConfig,
  onSwitchType,
  items,
  onSaveItems,
  onResetItems,
  hideButton,
  onToggleHideButton,
  lang,
  onShowToast,
  hasShortlist = false,
}: AdminDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('brand');
  const [draft, setDraft] = useState<ClinicConfig>(config);
  const [baseUrlInput, setBaseUrlInput] = useState<string>(() =>
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : LIVE_VERCEL_URL
  );
  const [copied, setCopied] = useState(false);
  const [copiedAdmin, setCopiedAdmin] = useState(false);

  // Rate card editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newNameEn, setNewNameEn] = useState('');
  const [newNameMr, setNewNameMr] = useState('');
  const [newNameHi, setNewNameHi] = useState('');
  const [newCategory, setNewCategory] = useState<RateCategory>('rooms');
  const [newRate, setNewRate] = useState('');
  const [newTurnaround, setNewTurnaround] = useState('Per Day');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setDraft(config);
  }, [config, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpenChange]);

  const currentPageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : LIVE_VERCEL_URL;

  const normalizedBaseUrl = (() => {
    const trimmed = baseUrlInput.trim();
    if (!trimmed) return currentPageUrl;
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return `https://${trimmed}`;
  })();

  const baseRateCard = getDefaultRateCard(draft.type);
  const categoryOptions = CATEGORY_OPTIONS_BY_TYPE[draft.type];
  const encodedTariffs = encodeTariffDiff(baseRateCard, items);
  const tariffChangeCount = countTariffChanges(baseRateCard, items);

  const shareUrl = buildClientUrl(normalizedBaseUrl, draft, {
    clientPreview: true,
    lang,
    encodedTariffs,
  });

  const adminBookmarkUrl = `${normalizedBaseUrl.split('?')[0]}?admin=true&type=${draft.type}`;
  const waPitchUrl = buildWhatsAppSalesPitchUrl(draft, shareUrl);

  const syncEditorHistory = (nextConfig: ClinicConfig, nextTariffs?: string) => {
    try {
      const editorParams = new URLSearchParams(
        buildClientUrl(currentPageUrl, nextConfig, {
          lang,
          encodedTariffs: nextTariffs,
        }).split('?')[1] || ''
      );
      editorParams.set('admin', 'true');
      window.history.replaceState(
        {},
        '',
        `${currentPageUrl.split('?')[0]}?${editorParams.toString()}`
      );
    } catch {
      // Ignore history restriction in sandboxed iframes
    }
  };

  const handleSelectType = (nextType: EstablishmentType) => {
    if (nextType === draft.type) return;
    const preset = PRESET_CONFIGS[nextType];
    const nextConfig: ClinicConfig = {
      ...draft,
      type: nextType,
      name: isPresetFieldValue('name', draft.name) ? preset.name : draft.name,
      city: isPresetFieldValue('city', draft.city) ? preset.city : draft.city,
      address: isPresetFieldValue('address', draft.address) ? preset.address : draft.address,
      doctorName: isPresetFieldValue('doctorName', draft.doctorName)
        ? preset.doctorName
        : draft.doctorName,
      doctorQualification: isPresetFieldValue('doctorQualification', draft.doctorQualification)
        ? preset.doctorQualification
        : draft.doctorQualification,
      doctorExperience: isPresetFieldValue('doctorExperience', draft.doctorExperience)
        ? preset.doctorExperience
        : draft.doctorExperience,
    };
    setDraft(nextConfig);
    onSwitchType(nextConfig);
    setNewCategory(nextType === 'hospital' ? 'rooms' : 'consult');
    setNewTurnaround(nextType === 'hospital' ? 'Per Day' : 'Same Day');
    syncEditorHistory(nextConfig, '');
    onShowToast(`Switched to ${TYPE_LABELS[nextType]} demo — rates, photos & copy updated!`);
  };

  const handleLoadSampleDetails = () => {
    const preset = PRESET_CONFIGS[draft.type];
    const nextConfig: ClinicConfig = { ...preset, phone: sanitizePhone(draft.phone) };
    setDraft(nextConfig);
    onSwitchType(nextConfig);
    syncEditorHistory(nextConfig, '');
    onShowToast(`Loaded sample ${TYPE_LABELS[draft.type]} details.`);
  };

  const handleApplyPreview = () => {
    const cleaned: ClinicConfig = {
      ...draft,
      name: draft.name.trim() || config.name,
      city: draft.city.trim() || config.city,
      address: draft.address.trim() || draft.city.trim() || config.address,
      phone: sanitizePhone(draft.phone),
      doctorName: draft.doctorName.trim() || config.doctorName,
      doctorQualification: draft.doctorQualification.trim() || config.doctorQualification,
    };
    onApplyConfig(cleaned);
    syncEditorHistory(cleaned, encodedTariffs);
    onShowToast('Preview updated! Check Share & Close for your client link.');
  };

  const copyText = async (value: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyLink = async () => {
    await copyText(shareUrl);
    setCopied(true);
    onShowToast('Personalized client link copied!');
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyAdminLink = async () => {
    await copyText(adminBookmarkUrl);
    setCopiedAdmin(true);
    onShowToast('Admin bookmark link (?admin=true) copied!');
    window.setTimeout(() => setCopiedAdmin(false), 2000);
  };

  const resetRateForm = () => {
    setEditingId(null);
    setNewNameEn('');
    setNewNameMr('');
    setNewNameHi('');
    setNewCategory(draft.type === 'hospital' ? 'rooms' : 'consult');
    setNewRate('');
    setNewTurnaround(draft.type === 'hospital' ? 'Per Day' : 'Same Day');
    setFormError('');
  };

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(newRate);
    if (!newNameEn.trim()) {
      setFormError('Please enter a service name in English.');
      return;
    }
    if (!newRate.trim() || !Number.isFinite(numeric) || numeric < 0) {
      setFormError('Please enter a valid price in INR (0 or higher).');
      return;
    }

    const normalized = normalizeRateItemInput({
      id: editingId || undefined,
      nameEn: newNameEn,
      nameMr: newNameMr,
      nameHi: newNameHi,
      category: newCategory,
      rate: numeric,
      turnaroundEn: newTurnaround,
    });

    if (!normalized) {
      setFormError('Unable to save service. Please check your entries.');
      return;
    }

    if (editingId) {
      const updated = items.map((it) => (it.id === editingId ? { ...it, ...normalized, id: editingId } : it));
      onSaveItems(updated);
      onShowToast(`Updated "${normalized.name.en}"`);
    } else {
      onSaveItems([normalized, ...items]);
      onShowToast(`Added "${normalized.name.en}" to rate card`);
    }
    resetRateForm();
  };

  const handleEditItem = (item: RateItem) => {
    setEditingId(item.id);
    setNewNameEn(item.name.en);
    setNewNameMr(item.name.mr);
    setNewNameHi(item.name.hi);
    setNewCategory(item.category);
    setNewRate(String(item.rate));
    setNewTurnaround(item.turnaround.en);
    setFormError('');
  };

  const handleDeleteItem = (id: string, label: string) => {
    onSaveItems(items.filter((it) => it.id !== id));
    if (editingId === id) resetRateForm();
    onShowToast(`Removed "${label}"`);
  };

  return (
    <div className="no-print">
      {/* Discreet Floating Customize Trigger (Bottom-Left) */}
      {!hideButton && !isOpen && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open Demo Builder & Rate Card Editor"
          title="Customize Demo"
          className={`fixed left-3.5 sm:left-5 z-40 group inline-flex items-center gap-0 hover:gap-2 bg-[#0F172A]/88 hover:bg-[#0F172A] text-white/95 text-xs font-semibold p-2.5 hover:px-3.5 rounded-full border border-white/15 shadow-md transition-all duration-200 opacity-85 hover:opacity-100 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CD6] focus-visible:ring-offset-2 ${
            hasShortlist ? 'bottom-28 sm:bottom-24' : 'bottom-20 md:bottom-5'
          }`}
        >
          <Settings2 className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={2.2} />
          <span className="max-w-0 overflow-hidden group-hover:max-w-[140px] transition-all duration-200 whitespace-nowrap">
            Customize Demo
          </span>
        </button>
      )}

      {/* Backdrop */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => onOpenChange(false)}
          className="fixed inset-0 z-50 bg-[#0F172A]/45 transition-opacity"
        />
      )}

      {/* Slide-over Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        aria-label="Demo Builder & Rate Card Editor"
        className={`fixed inset-y-0 left-0 z-50 w-full max-w-md bg-white border-r border-slate-200 shadow-2xl flex flex-col transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0 visible' : '-translate-x-full invisible pointer-events-none'
        }`}
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 bg-[#F8FAFC] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-base text-[#0F172A]">
              Demo Builder &amp; Editor
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Zero-database live customizer · Saved locally
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close editor drawer"
            className="p-2 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-200/70 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Tabs */}
        <div
          className="px-4 sm:px-5 pt-3 pb-0 border-b border-slate-200 bg-white flex items-center gap-1 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Editor sections"
        >
          {[
            { id: 'brand' as DrawerTab, label: 'Brand Details', Icon: Building2 },
            { id: 'rates' as DrawerTab, label: 'Rate Card Editor', Icon: ListChecks },
            { id: 'share' as DrawerTab, label: 'Share & Close', Icon: Share2 },
          ].map(({ id, label, Icon }) => {
            const active = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'border-[#0B5CD6] text-[#0B5CD6]'
                    : 'border-transparent text-slate-500 hover:text-[#0F172A]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Drawer Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {tab === 'brand' && (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="admin-clinic-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Clinic / Lab / Hospital Name
                </label>
                <input
                  id="admin-clinic-name"
                  type="text"
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  placeholder="e.g. Shree Sai Multispeciality Hospital"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-slate-700">
                    Demo Mode (Switches Rates, Photos &amp; UI)
                  </span>
                  <button
                    type="button"
                    onClick={handleLoadSampleDetails}
                    className="text-[11px] font-semibold text-[#0B5CD6] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Load sample {TYPE_LABELS[draft.type]}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {TYPE_OPTIONS.map((opt) => {
                    const active = draft.type === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSelectType(opt.value)}
                        className={`px-2.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0B5CD6] text-white border-[#0B5CD6] shadow-xs'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B5CD6] hover:text-[#0B5CD6]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] text-slate-500 mt-1.5 leading-snug">
                  Switching updates the live website instantly with {TYPE_LABELS[draft.type]} rates, images, timings &amp; WhatsApp messages.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="admin-city"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    City / Area
                  </label>
                  <input
                    id="admin-city"
                    type="text"
                    value={draft.city}
                    onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                    placeholder="e.g. Baner, Pune"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="admin-phone"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    WhatsApp / Phone
                  </label>
                  <input
                    id="admin-phone"
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                    placeholder="9876543210"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="admin-address"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Full Address
                </label>
                <textarea
                  id="admin-address"
                  rows={2}
                  value={draft.address}
                  onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                  placeholder="Shop / Floor, Landmark, City, PIN"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="admin-doc-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Primary Doctor Name
                  </label>
                  <input
                    id="admin-doc-name"
                    type="text"
                    value={draft.doctorName}
                    onChange={(e) => setDraft({ ...draft, doctorName: e.target.value })}
                    placeholder="Dr. Ravi Sharma"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="admin-doc-qual"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Qualification
                  </label>
                  <input
                    id="admin-doc-qual"
                    type="text"
                    value={draft.doctorQualification}
                    onChange={(e) =>
                      setDraft({ ...draft, doctorQualification: e.target.value })
                    }
                    placeholder="MBBS, MD"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyPreview}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B5CD6] hover:bg-[#0F172A] text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Apply Preview</span>
              </button>
            </div>
          )}

          {tab === 'rates' && (
            <div className="space-y-5">
              {/* Add / Edit Form */}
              <form
                onSubmit={handleSaveService}
                className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                    <FilePlus2 className="w-4 h-4 text-[#0B5CD6]" />
                    <span>{editingId ? 'Edit Service' : 'Add New Service'}</span>
                  </h3>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetRateForm}
                      className="text-xs text-slate-500 hover:text-[#0F172A] cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div>
                  <label htmlFor="rate-name-en" className="sr-only">
                    Service name in English
                  </label>
                  <input
                    id="rate-name-en"
                    type="text"
                    value={newNameEn}
                    onChange={(e) => setNewNameEn(e.target.value)}
                    placeholder="Service name (English) *"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={newNameMr}
                    onChange={(e) => setNewNameMr(e.target.value)}
                    placeholder="मराठी नाव (optional)"
                    aria-label="Service name in Marathi"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-[#0F172A] font-devanagari focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                  <input
                    type="text"
                    value={newNameHi}
                    onChange={(e) => setNewNameHi(e.target.value)}
                    placeholder="हिन्दी नाम (optional)"
                    aria-label="Service name in Hindi"
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-[#0F172A] font-devanagari focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as RateCategory)}
                    aria-label="Service category"
                    className="col-span-2 px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-xs text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  >
                    {categoryOptions.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min="0"
                    value={newRate}
                    onChange={(e) => setNewRate(e.target.value)}
                    placeholder="₹ Rate *"
                    aria-label="Price in INR"
                    className="px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-xs text-[#0F172A] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0B5CD6] hover:bg-[#0F172A] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Add to Rate Card'}
                </button>
              </form>

              {/* Current Services List */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-600 tabular-nums">
                    {items.length} Services Saved Locally
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetItems();
                      resetRateForm();
                      onShowToast('Rate card reset to defaults');
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#0F172A] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Defaults</span>
                  </button>
                </div>

                <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 max-h-[340px] overflow-y-auto">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 flex items-center justify-between gap-2 hover:bg-slate-50"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#0F172A] truncate">
                          {item.name.en}
                        </div>
                        <div className="text-[11px] text-slate-500 tabular-nums">
                          {formatINR(item.rate)} · {item.category}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditItem(item)}
                          aria-label={`Edit ${item.name.en}`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#0B5CD6] hover:bg-blue-50 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteItem(item.id, item.name.en)}
                          aria-label={`Delete ${item.name.en}`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === 'share' && (
            <div className="space-y-4">
              {/* Quick 3-step guide */}
              <div className="p-3.5 rounded-xl border border-blue-100 bg-blue-50/60 space-y-1.5">
                <div className="text-xs font-bold text-[#0F172A]">
                  Sending {TYPE_LABELS[draft.type]} Demo Link
                </div>
                <ol className="text-[11px] text-slate-700 space-y-1 list-decimal list-inside leading-relaxed">
                  <li>
                    Pick <strong>Hospital</strong>, <strong>Clinic</strong>, or <strong>Pathology Lab</strong> in <strong>Brand Details</strong> &amp; enter client details.
                  </li>
                  <li>
                    Edit any rates in <strong>Rate Card Editor</strong> (optional — packed right inside this link).
                  </li>
                  <li>
                    Tap <strong>Copy</strong> or <strong>Send on WhatsApp</strong>. Admin stays hidden for clients.
                  </li>
                </ol>
              </div>

              {/* Base Website URL selector */}
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-base-url"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Base Website URL
                </label>
                <input
                  id="admin-base-url"
                  type="url"
                  value={baseUrlInput}
                  onChange={(e) => setBaseUrlInput(e.target.value)}
                  placeholder={LIVE_VERCEL_URL}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs text-[#0F172A] font-mono focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                />
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  <button
                    type="button"
                    onClick={() => setBaseUrlInput(LIVE_VERCEL_URL)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      normalizedBaseUrl === LIVE_VERCEL_URL
                        ? 'bg-[#0B5CD6] text-white border-[#0B5CD6]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B5CD6]'
                    }`}
                  >
                    Live Vercel URL
                  </button>
                  <button
                    type="button"
                    onClick={() => setBaseUrlInput(currentPageUrl)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors cursor-pointer ${
                      normalizedBaseUrl === currentPageUrl
                        ? 'bg-[#0B5CD6] text-white border-[#0B5CD6]'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B5CD6]'
                    }`}
                  >
                    This Page
                  </button>
                </div>
              </div>

              {/* Client View Protection & Tariff Sync Status */}
              <div className="space-y-2">
                <div className="flex items-start gap-2.5 p-3 rounded-xl border border-emerald-200 bg-emerald-50/70">
                  <EyeOff className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <div className="leading-snug">
                    <div className="text-xs font-semibold text-[#0F172A]">
                      Admin Button Hidden Automatically
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">
                      Clients cannot see or open this editor. Bookmark <code>?admin=true</code> for yourself.
                    </div>
                  </div>
                </div>

                <div
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-[11px] font-semibold ${
                    tariffChangeCount > 0
                      ? 'border-blue-200 bg-blue-50 text-[#0B5CD6]'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-600'
                  }`}
                >
                  <span>
                    {tariffChangeCount > 0
                      ? `${tariffChangeCount} custom ${TYPE_LABELS[draft.type].toLowerCase()} rate edit${tariffChangeCount === 1 ? '' : 's'} packed into this link`
                      : `Using standard ${TYPE_LABELS[draft.type].toLowerCase()} rate card`}
                  </span>
                </div>
              </div>

              {/* Link Preview */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">
                  Personalized Client Link
                </div>
                <p
                  data-testid="share-url-preview"
                  className="text-xs text-[#0B5CD6] font-mono break-all leading-relaxed max-h-28 overflow-y-auto"
                >
                  {shareUrl}
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleApplyPreview}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Apply Preview</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0B5CD6] hover:bg-[#0F172A] text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied!' : 'Copy Personalized Client Link'}</span>
                </button>

                <a
                  href={waPitchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3 px-4 rounded-xl text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Demo on WhatsApp</span>
                </a>
              </div>

              <div className="pt-3 border-t border-slate-200 space-y-2">
                <button
                  type="button"
                  onClick={handleCopyAdminLink}
                  className="w-full py-2 px-3 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:text-[#0B5CD6] hover:border-[#0B5CD6] transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
                >
                  {copiedAdmin ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedAdmin ? 'Admin Link Copied!' : 'Copy Your Secret Admin Link (?admin=true)'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onToggleHideButton(true);
                    onOpenChange(false);
                    onShowToast('Admin button hidden. Open ?admin=true to restore.');
                  }}
                  className="w-full py-2 px-3 rounded-lg text-[11px] font-medium text-slate-500 hover:text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  Hide Admin Button on This Screen Now
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-5 py-3 border-t border-slate-200 bg-[#F8FAFC] flex items-center justify-between text-[11px] text-slate-500">
          <span>Quantum Digital Solutions</span>
          <span>₹4,999 Demo Kit</span>
        </div>
      </aside>
    </div>
  );
}
