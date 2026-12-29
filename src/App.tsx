import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Compass,
  Download,
  Globe,
  Grid2x2,
  Leaf,
  Loader2,
  Lock,
  Mail,
  Minus,
  Mountain,
  Phone,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { FlyerCanvas, THEME_OPTIONS } from './components/FlyerCanvas';
import type {
  BrandIconId,
  ContactIconId,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

interface FlyerFormState extends Record<string, unknown> {
  brandIcon: BrandIconId;
  brandName: string;
  headlineMain: string;
  headlineAccent: string;
  aboutHeading: string;
  aboutBody: string;
  contactIcon: ContactIconId;
  contactValue: string;
  servicesHeading: string;
  services: string[];
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_SLUG = 'abstract-shapes-marketing-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;
const MIN_SERVICES = 3;
const MAX_SERVICES = 6;

const DEFAULT_FORM_STATE: FlyerFormState = {
  brandIcon: 'peak',
  brandName: 'Northstar Studio',
  headlineMain: 'Grow Your Business',
  headlineAccent: 'With Us',
  aboutHeading: 'About Us',
  aboutBody:
    'We partner with growing businesses to build focused marketing campaigns, cohesive brand identities, and modern digital experiences that turn attention into lasting customers.',
  contactIcon: 'website',
  contactValue: 'northstarstudio.co',
  servicesHeading: 'Best Services',
  services: [
    'Digital Marketing',
    'Brand Strategy',
    'Web Development',
    'Visual Design',
  ],
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_BRAND_ICONS = new Set<BrandIconId>([
  'peak',
  'spark',
  'grid',
  'compass',
  'leaf',
  'none',
]);
const VALID_CONTACT_ICONS = new Set<ContactIconId>(['website', 'phone', 'email']);

const BRAND_ICON_OPTIONS: { id: BrandIconId; label: string }[] = [
  { id: 'peak', label: 'Peak' },
  { id: 'spark', label: 'Spark' },
  { id: 'grid', label: 'Grid' },
  { id: 'compass', label: 'Compass' },
  { id: 'leaf', label: 'Leaf' },
  { id: 'none', label: 'None' },
];

const CONTACT_ICON_OPTIONS: {
  id: ContactIconId;
  label: string;
  placeholder: string;
}[] = [
  { id: 'website', label: 'Website', placeholder: 'northstarstudio.co' },
  { id: 'phone', label: 'Phone', placeholder: '(555) 234-8910' },
  { id: 'email', label: 'Email', placeholder: 'hello@northstarstudio.co' },
];

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: FlyerFormState
): FlyerFormState {
  const brandIcon: BrandIconId =
    typeof raw.brandIcon === 'string' &&
    VALID_BRAND_ICONS.has(raw.brandIcon as BrandIconId)
      ? (raw.brandIcon as BrandIconId)
      : defaults.brandIcon;
  const brandName =
    typeof raw.brandName === 'string'
      ? raw.brandName.slice(0, 40)
      : defaults.brandName;
  const headlineMain =
    typeof raw.headlineMain === 'string'
      ? raw.headlineMain.slice(0, 45)
      : defaults.headlineMain;
  const headlineAccent =
    typeof raw.headlineAccent === 'string'
      ? raw.headlineAccent.slice(0, 24)
      : defaults.headlineAccent;
  const aboutHeading =
    typeof raw.aboutHeading === 'string'
      ? raw.aboutHeading.slice(0, 28)
      : defaults.aboutHeading;
  const aboutBody =
    typeof raw.aboutBody === 'string'
      ? raw.aboutBody.slice(0, 260)
      : defaults.aboutBody;
  const contactIcon: ContactIconId =
    typeof raw.contactIcon === 'string' &&
    VALID_CONTACT_ICONS.has(raw.contactIcon as ContactIconId)
      ? (raw.contactIcon as ContactIconId)
      : defaults.contactIcon;
  const contactValue =
    typeof raw.contactValue === 'string'
      ? raw.contactValue.slice(0, 42)
      : defaults.contactValue;
  const servicesHeading =
    typeof raw.servicesHeading === 'string'
      ? raw.servicesHeading.slice(0, 28)
      : defaults.servicesHeading;

  let services = defaults.services;
  if (Array.isArray(raw.services)) {
    const cleaned = raw.services
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.slice(0, 28))
      .slice(0, MAX_SERVICES);
    if (cleaned.length >= MIN_SERVICES) {
      services = cleaned;
    }
  }

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    brandIcon,
    brandName,
    headlineMain,
    headlineAccent,
    aboutHeading,
    aboutBody,
    contactIcon,
    contactValue,
    servicesHeading,
    services,
    paperSize,
    themeId,
  };
}

function toSafeFilename(brandName: string, headlineMain: string): string {
  const source = brandName.trim() || headlineMain.trim();
  const slug = source
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug ? `${slug}-flyer` : TOOL_SLUG}.pdf`;
}

function renderBrandPickerGlyph(iconId: BrandIconId) {
  switch (iconId) {
    case 'peak':
      return <Mountain className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'spark':
      return <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'grid':
      return <Grid2x2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'compass':
      return <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'leaf':
      return <Leaf className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'none':
      return <Minus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

function renderContactPickerGlyph(iconId: ContactIconId) {
  switch (iconId) {
    case 'website':
      return <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'phone':
      return <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'email':
      return <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    brandIcon,
    brandName,
    headlineMain,
    headlineAccent,
    aboutHeading,
    aboutBody,
    contactIcon,
    contactValue,
    servicesHeading,
    services,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const updateFormField = useCallback(
    <K extends keyof FlyerFormState>(field: K, value: FlyerFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleUpdateService = useCallback(
    (index: number, value: string) => {
      setFormState((prev) => {
        const next = [...prev.services];
        next[index] = value.slice(0, 28);
        return { ...prev, services: next };
      });
    },
    [setFormState]
  );

  const handleAddService = useCallback(() => {
    setFormState((prev) => {
      if (prev.services.length >= MAX_SERVICES) {
        return prev;
      }
      const nextIndex = prev.services.length + 1;
      return {
        ...prev,
        services: [...prev.services, `Service Option ${nextIndex}`],
      };
    });
  }, [setFormState]);

  const handleRemoveService = useCallback(
    (index: number) => {
      setFormState((prev) => {
        if (prev.services.length <= MIN_SERVICES) {
          return prev;
        }
        return {
          ...prev,
          services: prev.services.filter((_, itemIndex) => itemIndex !== index),
        };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default flyer copy, services, US Letter size, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';
  const activeContactOption =
    CONTACT_ICON_OPTIONS.find((option) => option.id === contactIcon) ??
    CONTACT_ICON_OPTIONS[0];

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(brandName, headlineMain);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Brand & Headline */}
      <section aria-labelledby="section-brand-headline" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-brand-headline" className="text-xs font-semibold text-slate-900">
            1. Brand &amp; Headline
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Brand Mark Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Brand Mark Icon
          </span>
          <div
            role="group"
            aria-label="Brand mark icon"
            className="grid grid-cols-3 gap-1.5"
          >
            {BRAND_ICON_OPTIONS.map((option) => {
              const isSelected = brandIcon === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('brandIcon', option.id)}
                  className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border text-xs font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  {renderBrandPickerGlyph(option.id)}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="brand-name" className="text-xs font-medium text-slate-700">
              Business Name
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {brandName.length}/40
            </span>
          </div>
          <input
            id="brand-name"
            type="text"
            value={brandName}
            maxLength={40}
            onChange={(e) => updateFormField('brandName', e.target.value)}
            placeholder="Northstar Studio"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="headline-main" className="text-xs font-medium text-slate-700">
              Main Headline
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {headlineMain.length}/45
            </span>
          </div>
          <input
            id="headline-main"
            type="text"
            value={headlineMain}
            maxLength={45}
            onChange={(e) => updateFormField('headlineMain', e.target.value)}
            placeholder="Grow Your Business"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="headline-accent" className="text-xs font-medium text-slate-700">
              Accent Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {headlineAccent.length}/24
            </span>
          </div>
          <input
            id="headline-accent"
            type="text"
            value={headlineAccent}
            maxLength={24}
            onChange={(e) => updateFormField('headlineAccent', e.target.value)}
            placeholder="With Us"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. About & Contact */}
      <section aria-labelledby="section-about-contact" className="space-y-3.5">
        <h2 id="section-about-contact" className="text-xs font-semibold text-slate-900">
          2. About &amp; Contact
        </h2>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="about-heading" className="text-xs font-medium text-slate-700">
              Section Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {aboutHeading.length}/28
            </span>
          </div>
          <input
            id="about-heading"
            type="text"
            value={aboutHeading}
            maxLength={28}
            onChange={(e) => updateFormField('aboutHeading', e.target.value)}
            placeholder="About Us"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="about-body" className="text-xs font-medium text-slate-700">
              Company Description
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {aboutBody.length}/260
            </span>
          </div>
          <textarea
            id="about-body"
            rows={4}
            value={aboutBody}
            maxLength={260}
            onChange={(e) => updateFormField('aboutBody', e.target.value)}
            placeholder="Describe your value proposition and how you help customers..."
            className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-y leading-relaxed"
          />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Contact Icon
          </span>
          <div
            role="group"
            aria-label="Contact icon type"
            className="grid grid-cols-3 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {CONTACT_ICON_OPTIONS.map((option) => {
              const isSelected = contactIcon === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('contactIcon', option.id)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {renderContactPickerGlyph(option.id)}
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-value" className="text-xs font-medium text-slate-700">
              Contact Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactValue.length}/42
            </span>
          </div>
          <input
            id="contact-value"
            type="text"
            value={contactValue}
            maxLength={42}
            onChange={(e) => updateFormField('contactValue', e.target.value)}
            placeholder={activeContactOption.placeholder}
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Featured Services */}
      <section aria-labelledby="section-services" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-services" className="text-xs font-semibold text-slate-900">
            3. Featured Services
          </h2>
          <span className="text-[11px] text-slate-500 font-mono font-tabular whitespace-nowrap">
            {services.length}/{MAX_SERVICES} items
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="services-heading" className="text-xs font-medium text-slate-700">
              Circle Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {servicesHeading.length}/28
            </span>
          </div>
          <input
            id="services-heading"
            type="text"
            value={servicesHeading}
            maxLength={28}
            onChange={(e) => updateFormField('servicesHeading', e.target.value)}
            placeholder="Best Services"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-medium text-slate-700 block">
            Service List ({MIN_SERVICES}–{MAX_SERVICES})
          </span>
          <div className="space-y-2">
            {services.map((service, index) => (
              <div key={`service-input-${index}`} className="flex items-center gap-1.5">
                <input
                  type="text"
                  aria-label={`Service ${index + 1}`}
                  value={service}
                  maxLength={28}
                  onChange={(e) => handleUpdateService(index, e.target.value)}
                  placeholder={`Service ${index + 1}`}
                  className="flex-1 min-w-0 min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
                />
                {services.length > MIN_SERVICES ? (
                  <button
                    type="button"
                    onClick={() => handleRemoveService(index)}
                    aria-label={`Remove service ${index + 1}`}
                    className="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-400 hover:text-slate-900 hover:border-slate-300 inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            ))}
          </div>

          {services.length < MAX_SERVICES ? (
            <button
              type="button"
              onClick={handleAddService}
              className="w-full min-h-[38px] px-3 py-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 text-xs font-medium text-slate-700 hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Add Service</span>
            </button>
          ) : null}
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                {/* Left Swatch Preview Tile */}
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) matte presentation paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Turn off &ldquo;Fit to Page&rdquo; in your PDF viewer and enable borderless printing if
          your printer supports full-bleed color shapes.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. 36 pt Text Safe Margin
          </strong>
          All brand marks, headlines, copy, and contact details stay safely inset at least 0.5 in
          (12.7 mm) from sheet edges to prevent clipping.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Crisp Vector Handouts
          </strong>
          Every organic curve, icon, and letter exports as pure scalable vector paths for clean
          print-shop or office laser output at any DPI.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Abstract Shapes Marketing Flyer Maker"
      toolSubtitle="Customize brand mark, headline, services, contact & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <FlyerCanvas
          brandIcon={brandIcon}
          brandName={brandName}
          headlineMain={headlineMain}
          headlineAccent={headlineAccent}
          aboutHeading={aboutHeading}
          aboutBody={aboutBody}
          contactIcon={contactIcon}
          contactValue={contactValue}
          servicesHeading={servicesHeading}
          services={services}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
