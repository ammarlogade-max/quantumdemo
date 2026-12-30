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
import {
  buildClientUrl,
  buildWhatsAppSalesPitchUrl,
  formatINR,
  normalizeRateItemInput,
  sanitizePhone,
} from '../utils/clinicUtils';

interface AdminDrawerProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  config: ClinicConfig;
  onApplyConfig: (next: ClinicConfig) => void;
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
  { value: 'clinic', label: 'Clinic' },
  { value: 'hospital', label: 'Hospital' },
  { value: 'lab', label: 'Pathology Lab' },
];

const CATEGORY_OPTIONS: Array<{ value: RateCategory; label: string }> = [
  { value: 'consult', label: 'Consultation' },
  { value: 'pathology', label: 'Pathology & Lab' },
  { value: 'imaging', label: 'Imaging & ECG' },
  { value: 'packages', label: 'Health Packages' },
];

export function AdminDrawer({
  isOpen,
  onOpenChange,
  config,
  onApplyConfig,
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
  const [clientPreviewFlag, setClientPreviewFlag] = useState(true);
  const [copied, setCopied] = useState(false);

  // Rate card editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newNameEn, setNewNameEn] = useState('');
  const [newNameMr, setNewNameMr] = useState('');
  const [newNameHi, setNewNameHi] = useState('');
  const [newCategory, setNewCategory] = useState<RateCategory>('pathology');
  const [newRate, setNewRate] = useState('');
  const [newTurnaround, setNewTurnaround] = useState('Same Day');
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

  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://example.com/';

  const shareUrl = buildClientUrl(baseUrl, draft, {
    clientPreview: clientPreviewFlag,
    lang,
  });

  const waPitchUrl = buildWhatsAppSalesPitchUrl(draft, shareUrl);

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
    try {
      const nextUrl = buildClientUrl(baseUrl, cleaned, { lang });
      window.history.replaceState({}, '', nextUrl);
    } catch {
      // Ignore history restriction in sandboxed iframes
    }
    onShowToast('Preview updated with your clinic details');
  };

  const handleCopyLink = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        throw new Error('Clipboard API unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    onShowToast('Personalized client link copied!');
    window.setTimeout(() => setCopied(false), 2000);
  };

  const resetRateForm = () => {
    setEditingId(null);
    setNewNameEn('');
    setNewNameMr('');
    setNewNameHi('');
    setNewCategory('pathology');
    setNewRate('');
    setNewTurnaround('Same Day');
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
                  placeholder="e.g. Shree Sai Clinic"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/25 focus:border-[#0B5CD6]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Establishment Type (Swaps Hero Photo &amp; Copy)
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {TYPE_OPTIONS.map((opt) => {
                    const active = draft.type === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setDraft({ ...draft, type: opt.value })}
                        className={`px-2.5 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0B5CD6] text-white border-[#0B5CD6]'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-[#0B5CD6]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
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
                    {CATEGORY_OPTIONS.map((c) => (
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
              {/* Toggle for client preview param */}
              <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] cursor-pointer">
                <div className="flex items-center gap-2.5 min-w-0">
                  <EyeOff className="w-4 h-4 text-[#0B5CD6] shrink-0" />
                  <div className="leading-tight">
                    <div className="text-xs font-semibold text-[#0F172A]">
                      Hide Admin Button for Client View
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Adds <code>?preview=client</code> to the shared link
                    </div>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={clientPreviewFlag}
                  onChange={(e) => setClientPreviewFlag(e.target.checked)}
                  className="w-4 h-4 accent-[#0B5CD6] rounded cursor-pointer"
                />
              </label>

              {/* Link Preview */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-white space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-500">
                  Personalized Client Link
                </div>
                <p className="text-xs text-[#0B5CD6] font-mono break-all leading-relaxed">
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

              <div className="pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    onToggleHideButton(true);
                    onOpenChange(false);
                    onShowToast('Admin button hidden. Open ?admin=true to restore.');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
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
