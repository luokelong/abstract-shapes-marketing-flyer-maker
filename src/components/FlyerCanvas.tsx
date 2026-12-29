import React from 'react';
import type {
  BrandIconId,
  ContactIconId,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Clean monochrome contours built for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#F4F6F8]', 'bg-[#111827]'],
  },
  {
    id: 'sage-organic',
    name: 'Sage Organic',
    description: 'Warm ivory canvas with muted sage & dove-taupe waves',
    isPro: true,
    swatchClasses: ['bg-[#FAF7F2]', 'bg-[#85A19F]', 'bg-[#0D1B2A]'],
  },
  {
    id: 'terracotta-warmth',
    name: 'Terracotta Warmth',
    description: 'Soft linen paper with earthy clay & espresso tones',
    isPro: true,
    swatchClasses: ['bg-[#FDF8F3]', 'bg-[#C46B51]', 'bg-[#2A1C17]'],
  },
  {
    id: 'midnight-editorial',
    name: 'Midnight Editorial',
    description: 'Editorial navy shapes, antique bronze & serif headings',
    isPro: true,
    swatchClasses: ['bg-[#F7F8FA]', 'bg-[#1E3A5F]', 'bg-[#A67C46]'],
  },
];

interface FlyerPalette {
  pageFill: string;
  topBlobFill: string;
  topBlobStroke: string | null;
  topBlobStrokeWidth: number;
  rightWaveFill: string;
  rightWaveStroke: string | null;
  rightWaveStrokeWidth: number;
  circleFill: string;
  circleStroke: string | null;
  circleStrokeWidth: number;
  brandFg: string;
  headlineMainFill: string;
  headlineAccentFill: string;
  aboutHeadingFill: string;
  aboutRuleStroke: string;
  aboutBodyFill: string;
  servicesHeadingFill: string;
  servicesRuleStroke: string;
  servicesItemFill: string;
  contactBadgeFill: string;
  contactBadgeStroke: string | null;
  contactIconStroke: string;
  contactTextFill: string;
  displayFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    topBlobFill: '#F4F6F8',
    topBlobStroke: '#111827',
    topBlobStrokeWidth: 1.25,
    rightWaveFill: 'none',
    rightWaveStroke: '#CBD5E1',
    rightWaveStrokeWidth: 1.25,
    circleFill: '#FFFFFF',
    circleStroke: '#111827',
    circleStrokeWidth: 1.5,
    brandFg: '#111827',
    headlineMainFill: '#111827',
    headlineAccentFill: '#475569',
    aboutHeadingFill: '#111827',
    aboutRuleStroke: '#111827',
    aboutBodyFill: '#334155',
    servicesHeadingFill: '#111827',
    servicesRuleStroke: '#475569',
    servicesItemFill: '#1E293B',
    contactBadgeFill: '#FFFFFF',
    contactBadgeStroke: '#111827',
    contactIconStroke: '#111827',
    contactTextFill: '#111827',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'sage-organic': {
    pageFill: '#FAF7F2',
    topBlobFill: '#85A19F',
    topBlobStroke: null,
    topBlobStrokeWidth: 0,
    rightWaveFill: '#DFDCD9',
    rightWaveStroke: null,
    rightWaveStrokeWidth: 0,
    circleFill: '#85A19F',
    circleStroke: null,
    circleStrokeWidth: 0,
    brandFg: '#FFFFFF',
    headlineMainFill: '#0D1B2A',
    headlineAccentFill: '#85A19F',
    aboutHeadingFill: '#0D1B2A',
    aboutRuleStroke: '#0D1B2A',
    aboutBodyFill: '#3D4852',
    servicesHeadingFill: '#FFFFFF',
    servicesRuleStroke: '#E6EFEF',
    servicesItemFill: '#F4F8F8',
    contactBadgeFill: '#85A19F',
    contactBadgeStroke: null,
    contactIconStroke: '#FFFFFF',
    contactTextFill: '#0D1B2A',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'terracotta-warmth': {
    pageFill: '#FDF8F3',
    topBlobFill: '#C46B51',
    topBlobStroke: null,
    topBlobStrokeWidth: 0,
    rightWaveFill: '#EADFD5',
    rightWaveStroke: null,
    rightWaveStrokeWidth: 0,
    circleFill: '#C46B51',
    circleStroke: null,
    circleStrokeWidth: 0,
    brandFg: '#FFFDFB',
    headlineMainFill: '#2A1C17',
    headlineAccentFill: '#C46B51',
    aboutHeadingFill: '#2A1C17',
    aboutRuleStroke: '#C46B51',
    aboutBodyFill: '#54433C',
    servicesHeadingFill: '#FFFDFB',
    servicesRuleStroke: '#F5DFD6',
    servicesItemFill: '#FDF5F1',
    contactBadgeFill: '#C46B51',
    contactBadgeStroke: null,
    contactIconStroke: '#FFFDFB',
    contactTextFill: '#2A1C17',
    displayFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'midnight-editorial': {
    pageFill: '#F7F8FA',
    topBlobFill: '#1E3A5F',
    topBlobStroke: null,
    topBlobStrokeWidth: 0,
    rightWaveFill: '#DCE3EC',
    rightWaveStroke: null,
    rightWaveStrokeWidth: 0,
    circleFill: '#1E3A5F',
    circleStroke: null,
    circleStrokeWidth: 0,
    brandFg: '#FFFFFF',
    headlineMainFill: '#0F172A',
    headlineAccentFill: '#A67C46',
    aboutHeadingFill: '#0F172A',
    aboutRuleStroke: '#A67C46',
    aboutBodyFill: '#334155',
    servicesHeadingFill: '#FFFFFF',
    servicesRuleStroke: '#D6B98C',
    servicesItemFill: '#EEF2F7',
    contactBadgeFill: '#1E3A5F',
    contactBadgeStroke: null,
    contactIconStroke: '#FFFFFF',
    contactTextFill: '#0F172A',
    displayFont: '"Times", Georgia, serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function wrapTextLines(text: string, maxCharsPerLine: number, maxLines: number): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }

  const words = normalized.split(' ');
  const lines: string[] = [];
  let currentLine = '';

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const candidate = currentLine ? `${currentLine} ${word}` : word;

    if (candidate.length <= maxCharsPerLine) {
      currentLine = candidate;
    } else if (!currentLine) {
      lines.push(clampText(word, maxCharsPerLine));
      if (lines.length === maxLines) {
        return lines;
      }
    } else {
      lines.push(currentLine);
      if (lines.length === maxLines) {
        const remaining = words.slice(i).join(' ');
        if (remaining) {
          lines[maxLines - 1] = clampText(lines[maxLines - 1], Math.max(4, maxCharsPerLine - 1));
          if (!lines[maxLines - 1].endsWith('…')) {
            lines[maxLines - 1] = `${lines[maxLines - 1]}…`;
          }
        }
        return lines;
      }
      currentLine = word.length > maxCharsPerLine ? clampText(word, maxCharsPerLine) : word;
    }
  }

  if (currentLine && lines.length < maxLines) {
    lines.push(currentLine);
  }

  return lines;
}

function wrapPosterHeadline(text: string): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) {
    return [];
  }
  const words = normalized.split(' ');
  // Preserve iconic 3-line poster stacking for concise 2–3 word headlines (e.g. "Grow Your Business")
  if (words.length >= 2 && words.length <= 3 && words.every((w) => w.length <= 13)) {
    return words;
  }
  return wrapTextLines(normalized, 14, 3);
}

function renderBrandIcon(iconId: BrandIconId, x: number, y: number, color: string) {
  if (iconId === 'none') {
    return null;
  }

  const cx = x + 18;
  const cy = y + 18;

  switch (iconId) {
    case 'peak':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={15.5}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
          />
          <polyline
            points={`${x + 8.5},${y + 24.5} ${cx},${y + 11} ${x + 27.5},${y + 24.5}`}
            fill="none"
            stroke={color}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={`${x + 13.5},${y + 25} ${cx},${y + 18.5} ${x + 22.5},${y + 25}`}
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
    case 'spark':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={15.5}
            fill="none"
            stroke={color}
            strokeWidth={2.4}
          />
          <path
            d={`M ${cx} ${y + 7.5} L ${cx + 2.6} ${cy - 2.6} L ${x + 28.5} ${cy} L ${cx + 2.6} ${cy + 2.6} L ${cx} ${y + 28.5} L ${cx - 2.6} ${cy + 2.6} L ${x + 7.5} ${cy} L ${cx - 2.6} ${cy - 2.6} Z`}
            fill={color}
          />
        </g>
      );
    case 'grid':
      return (
        <g>
          <rect
            x={x + 2.5}
            y={y + 2.5}
            width={31}
            height={31}
            rx={7}
            fill="none"
            stroke={color}
            strokeWidth={2.4}
          />
          <rect x={x + 9.5} y={y + 9.5} width={7} height={7} rx={1.5} fill={color} />
          <rect x={x + 19.5} y={y + 9.5} width={7} height={7} rx={1.5} fill={color} />
          <rect x={x + 9.5} y={y + 19.5} width={7} height={7} rx={1.5} fill={color} />
          <rect
            x={x + 19.5}
            y={y + 19.5}
            width={7}
            height={7}
            rx={1.5}
            fill="none"
            stroke={color}
            strokeWidth={2}
          />
        </g>
      );
    case 'compass':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={15.5}
            fill="none"
            stroke={color}
            strokeWidth={2.4}
          />
          <polygon
            points={`${cx},${y + 8} ${x + 24.5},${cy} ${cx},${y + 28} ${x + 11.5},${cy}`}
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <circle cx={cx} cy={cy} r={2.4} fill={color} />
        </g>
      );
    case 'leaf':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={15.5}
            fill="none"
            stroke={color}
            strokeWidth={2.4}
          />
          <path
            d={`M ${cx} ${y + 26.5} C ${cx - 10} ${y + 23.5}, ${cx - 10} ${y + 12}, ${cx} ${y + 8.5} C ${cx + 10} ${y + 12}, ${cx + 10} ${y + 23.5}, ${cx} ${y + 26.5} Z`}
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <line
            x1={cx}
            y1={y + 11}
            x2={cx}
            y2={y + 26.5}
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      );
    default:
      return null;
  }
}

function renderContactIcon(
  iconId: ContactIconId,
  cx: number,
  cy: number,
  color: string
) {
  switch (iconId) {
    case 'website':
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={7.5}
            fill="none"
            stroke={color}
            strokeWidth={1.35}
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx={3.6}
            ry={7.5}
            fill="none"
            stroke={color}
            strokeWidth={1.2}
          />
          <line
            x1={cx - 7.5}
            y1={cy}
            x2={cx + 7.5}
            y2={cy}
            stroke={color}
            strokeWidth={1.2}
          />
          <line
            x1={cx - 6.3}
            y1={cy - 3.6}
            x2={cx + 6.3}
            y2={cy - 3.6}
            stroke={color}
            strokeWidth={1.05}
          />
          <line
            x1={cx - 6.3}
            y1={cy + 3.6}
            x2={cx + 6.3}
            y2={cy + 3.6}
            stroke={color}
            strokeWidth={1.05}
          />
        </g>
      );
    case 'phone':
      return (
        <path
          d={`M ${cx - 4.8} ${cy - 6.2} L ${cx - 1.8} ${cy - 6.2} L ${cx - 0.6} ${cy - 2.6} L ${cx - 2.5} ${cy - 1.2} C ${cx - 1.4} ${cy + 1.0}, ${cx + 0.2} ${cy + 2.4}, ${cx + 2.4} ${cy + 3.2} L ${cx + 3.8} ${cy + 1.4} L ${cx + 6.8} ${cy + 2.8} L ${cx + 6.8} ${cy + 5.6} C ${cx + 6.8} ${cy + 6.4}, ${cx + 6.0} ${cy + 7.0}, ${cx + 5.0} ${cy + 7.0} C ${cx - 2.0} ${cy + 6.4}, ${cx - 6.8} ${cy + 1.4}, ${cx - 6.8} ${cy - 4.8} C ${cx - 6.8} ${cy - 5.6}, ${cx - 5.9} ${cy - 6.2}, ${cx - 4.8} ${cy - 6.2} Z`}
          fill="none"
          stroke={color}
          strokeWidth={1.35}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      );
    case 'email':
      return (
        <g>
          <rect
            x={cx - 7.4}
            y={cy - 5.2}
            width={14.8}
            height={10.4}
            rx={1.5}
            fill="none"
            stroke={color}
            strokeWidth={1.35}
          />
          <polyline
            points={`${cx - 6.8},${cy - 4.4} ${cx},${cy + 1.0} ${cx + 6.8},${cy - 4.4}`}
            fill="none"
            stroke={color}
            strokeWidth={1.35}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      );
  }
}

export interface FlyerCanvasProps {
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
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function FlyerCanvas({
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
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: FlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const safeLeft = marginPt + 12; // 48pt clean visual margin inside 36pt safe zone

  // Parametric organic top-left blob
  const topBlobPath = [
    `M 0 0`,
    `L ${(widthPt * 0.495).toFixed(2)} 0`,
    `C ${(widthPt * 0.518).toFixed(2)} ${(heightPt * 0.092).toFixed(2)}, ${(widthPt * 0.472).toFixed(2)} ${(heightPt * 0.156).toFixed(2)}, ${(widthPt * 0.372).toFixed(2)} ${(heightPt * 0.158).toFixed(2)}`,
    `C ${(widthPt * 0.282).toFixed(2)} ${(heightPt * 0.160).toFixed(2)}, ${(widthPt * 0.214).toFixed(2)} ${(heightPt * 0.146).toFixed(2)}, ${(widthPt * 0.192).toFixed(2)} ${(heightPt * 0.196).toFixed(2)}`,
    `C ${(widthPt * 0.172).toFixed(2)} ${(heightPt * 0.242).toFixed(2)}, ${(widthPt * 0.228).toFixed(2)} ${(heightPt * 0.334).toFixed(2)}, ${(widthPt * 0.172).toFixed(2)} ${(heightPt * 0.362).toFixed(2)}`,
    `C ${(widthPt * 0.126).toFixed(2)} ${(heightPt * 0.384).toFixed(2)}, ${(widthPt * 0.052).toFixed(2)} ${(heightPt * 0.348).toFixed(2)}, 0 ${(heightPt * 0.320).toFixed(2)}`,
    `Z`,
  ].join(' ');

  // Parametric sweeping organic right-side wave
  const rightWavePath = [
    `M ${widthPt.toFixed(2)} 0`,
    `C ${(widthPt * 0.858).toFixed(2)} ${(heightPt * 0.068).toFixed(2)}, ${(widthPt * 0.722).toFixed(2)} ${(heightPt * 0.148).toFixed(2)}, ${(widthPt * 0.742).toFixed(2)} ${(heightPt * 0.248).toFixed(2)}`,
    `C ${(widthPt * 0.762).toFixed(2)} ${(heightPt * 0.348).toFixed(2)}, ${(widthPt * 0.876).toFixed(2)} ${(heightPt * 0.376).toFixed(2)}, ${(widthPt * 0.860).toFixed(2)} ${(heightPt * 0.470).toFixed(2)}`,
    `C ${(widthPt * 0.844).toFixed(2)} ${(heightPt * 0.562).toFixed(2)}, ${(widthPt * 0.696).toFixed(2)} ${(heightPt * 0.628).toFixed(2)}, ${(widthPt * 0.618).toFixed(2)} ${(heightPt * 0.728).toFixed(2)}`,
    `C ${(widthPt * 0.538).toFixed(2)} ${(heightPt * 0.828).toFixed(2)}, ${(widthPt * 0.536).toFixed(2)} ${(heightPt * 0.922).toFixed(2)}, ${(widthPt * 0.606).toFixed(2)} ${heightPt.toFixed(2)}`,
    `L ${widthPt.toFixed(2)} ${heightPt.toFixed(2)}`,
    `Z`,
  ].join(' ');

  // Bottom-right focal services circle
  const circleR = Number((widthPt * 0.244).toFixed(2));
  const circleCx = Number((widthPt * 0.668).toFixed(2));
  const circleCy = Number((heightPt * 0.708).toFixed(2));

  // Brand lockup geometry
  const brandX = safeLeft;
  const brandY = marginPt + 12;
  const brandLines = wrapTextLines((brandName || '').toUpperCase(), 14, 2);
  const brandTextX = brandIcon === 'none' ? brandX : brandX + 46;

  // Hero headline geometry (auto-scaled & centered in upper-middle band)
  const mainLines = wrapPosterHeadline(headlineMain);
  const accentText = clampText(headlineAccent, 24);
  const longestHeadlineChars = Math.max(
    ...mainLines.map((l) => l.length),
    accentText.length,
    8
  );
  const headlineSize =
    longestHeadlineChars <= 10
      ? 56
      : longestHeadlineChars <= 13
        ? 50
        : longestHeadlineChars <= 16
          ? 43
          : 36;
  const headlineLineStep = Math.round(headlineSize * 1.07);
  const totalHeadlineLines = mainLines.length + (accentText ? 1 : 0);
  const headlineBandCenterY = heightPt * 0.33;
  const headlineStartBaselineY =
    headlineBandCenterY -
    ((Math.max(totalHeadlineLines, 1) - 1) * headlineLineStep) / 2 +
    headlineSize * 0.32;

  // About Us column geometry (strictly clear of services circle)
  const aboutX = safeLeft;
  const aboutMaxWidth = Math.max(150, circleCx - circleR - aboutX - 24);
  const aboutHeadingY = Number((heightPt * 0.585).toFixed(2));
  const aboutBodyStartY = aboutHeadingY + 34;
  const aboutFontSize = 11.4;
  const aboutLineHeight = 18.2;
  const aboutCharsPerLine = Math.max(22, Math.floor(aboutMaxWidth / 5.95));
  const aboutLines = wrapTextLines(aboutBody, aboutCharsPerLine, 9);

  // Bottom-left contact row geometry
  const contactY = heightPt - marginPt - 22;
  const contactBadgeR = 14.5;
  const contactBadgeCx = safeLeft + contactBadgeR;
  const contactTextX = contactBadgeCx + contactBadgeR + 10;
  const contactMaxChars = Math.floor((circleCx - circleR - contactTextX + 40) / 6.2);
  const displayContact = clampText(contactValue, Math.max(24, Math.min(42, contactMaxChars)));

  // Services circle internal typography
  const serviceHeadingLines = wrapTextLines(servicesHeading, 13, 2);
  const visibleServices = services
    .map((item) => clampText(item, 28))
    .filter((item) => item.length > 0);
  const serviceCount = visibleServices.length;
  const serviceFontSize =
    serviceCount <= 3 ? 14.5 : serviceCount === 4 ? 14 : serviceCount === 5 ? 13 : 12;
  const serviceLineStep =
    serviceCount <= 3 ? 28 : serviceCount === 4 ? 25 : serviceCount === 5 ? 21.5 : 18.5;

  const servicesTopAnchorY = circleCy - circleR * 0.54;
  const servicesRuleY =
    servicesTopAnchorY + (serviceHeadingLines.length > 1 ? 37 : 19);
  const servicesListAreaTop = servicesRuleY + 26;
  const servicesListAreaBottom = circleCy + circleR * 0.68;
  const servicesListSpan = Math.max(0, (serviceCount - 1) * serviceLineStep);
  const servicesListStartY =
    servicesListAreaTop +
    Math.max(0, (servicesListAreaBottom - servicesListAreaTop - servicesListSpan) / 2);

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const ariaLabel = `${brandName.trim() || headlineMain.trim() || 'Marketing Flyer'} - ${paper.shortLabel}`;

  return (
    <div
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={ariaLabel}
      >
        {/* Full-bleed paper canvas */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Organic sweeping right wave */}
        <path
          d={rightWavePath}
          fill={palette.rightWaveFill}
          stroke={palette.rightWaveStroke ?? 'none'}
          strokeWidth={palette.rightWaveStrokeWidth}
        />

        {/* Organic top-left brand blob */}
        <path
          d={topBlobPath}
          fill={palette.topBlobFill}
          stroke={palette.topBlobStroke ?? 'none'}
          strokeWidth={palette.topBlobStrokeWidth}
        />

        {/* Top-left brand mark and name */}
        {brandIcon !== 'none' || brandLines.length > 0 ? (
          <g>
            {renderBrandIcon(brandIcon, brandX, brandY, palette.brandFg)}
            {brandLines.map((line, index) => {
              const lineY =
                brandLines.length === 1
                  ? brandY + 23
                  : brandY + 15 + index * 16.5;
              return (
                <text
                  key={`brand-line-${index}`}
                  x={brandTextX}
                  y={lineY}
                  fill={palette.brandFg}
                  fontFamily={palette.bodyFont}
                  fontSize={13.5}
                  fontWeight={700}
                  letterSpacing={0.9}
                  dominantBaseline="alphabetic"
                >
                  {line}
                </text>
              );
            })}
          </g>
        ) : null}

        {/* Center stacked hero headline */}
        <g>
          {mainLines.map((line, index) => (
            <text
              key={`headline-main-${index}`}
              x={centerX}
              y={headlineStartBaselineY + index * headlineLineStep}
              fill={palette.headlineMainFill}
              fontFamily={palette.displayFont}
              fontSize={headlineSize}
              fontWeight={700}
              letterSpacing={themeId === 'midnight-editorial' ? -0.4 : -1.2}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
          {accentText ? (
            <text
              x={centerX}
              y={headlineStartBaselineY + mainLines.length * headlineLineStep}
              fill={palette.headlineAccentFill}
              fontFamily={palette.displayFont}
              fontSize={headlineSize}
              fontWeight={700}
              letterSpacing={themeId === 'midnight-editorial' ? -0.2 : -1.0}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {accentText}
            </text>
          ) : null}
        </g>

        {/* Bottom-left About Us column */}
        <g>
          {aboutHeading.trim() ? (
            <>
              <text
                x={aboutX}
                y={aboutHeadingY}
                fill={palette.aboutHeadingFill}
                fontFamily={palette.displayFont}
                fontSize={19.5}
                fontWeight={700}
                dominantBaseline="alphabetic"
              >
                {clampText(aboutHeading, 24)}
              </text>
              <line
                x1={aboutX}
                y1={aboutHeadingY + 11}
                x2={aboutX + 38}
                y2={aboutHeadingY + 11}
                stroke={palette.aboutRuleStroke}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            </>
          ) : null}

          {aboutLines.map((line, index) => (
            <text
              key={`about-line-${index}`}
              x={aboutX}
              y={aboutBodyStartY + index * aboutLineHeight}
              fill={palette.aboutBodyFill}
              fontFamily={palette.bodyFont}
              fontSize={aboutFontSize}
              fontWeight={400}
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}
        </g>

        {/* Bottom-right featured services circle */}
        <g>
          <circle
            cx={circleCx}
            cy={circleCy}
            r={circleR}
            fill={palette.circleFill}
            stroke={palette.circleStroke ?? 'none'}
            strokeWidth={palette.circleStrokeWidth}
          />

          {serviceHeadingLines.map((line, index) => (
            <text
              key={`services-heading-${index}`}
              x={circleCx}
              y={servicesTopAnchorY + index * 23}
              fill={palette.servicesHeadingFill}
              fontFamily={palette.displayFont}
              fontSize={21}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {line}
            </text>
          ))}

          {serviceHeadingLines.length > 0 && visibleServices.length > 0 ? (
            <line
              x1={circleCx - 17}
              y1={servicesRuleY}
              x2={circleCx + 17}
              y2={servicesRuleY}
              stroke={palette.servicesRuleStroke}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          ) : null}

          {visibleServices.map((item, index) => {
            const adjustedSize =
              item.length > 22
                ? Math.max(10.5, serviceFontSize - 1.5)
                : serviceFontSize;
            return (
              <text
                key={`service-item-${index}`}
                x={circleCx}
                y={servicesListStartY + index * serviceLineStep}
                fill={palette.servicesItemFill}
                fontFamily={palette.bodyFont}
                fontSize={adjustedSize}
                fontWeight={400}
                letterSpacing={0.15}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {item}
              </text>
            );
          })}
        </g>

        {/* Bottom-left contact row */}
        {displayContact ? (
          <g>
            <circle
              cx={contactBadgeCx}
              cy={contactY}
              r={contactBadgeR}
              fill={palette.contactBadgeFill}
              stroke={palette.contactBadgeStroke ?? 'none'}
              strokeWidth={palette.contactBadgeStroke ? 1.35 : 0}
            />
            {renderContactIcon(
              contactIcon,
              contactBadgeCx,
              contactY,
              palette.contactIconStroke
            )}
            <text
              x={contactTextX}
              y={contactY + 4.2}
              fill={palette.contactTextFill}
              fontFamily={palette.bodyFont}
              fontSize={12.5}
              fontWeight={500}
              dominantBaseline="alphabetic"
            >
              {displayContact}
            </text>
          </g>
        ) : null}

        {/* Conditional Free-Tier Centered Footer Watermark (Never rendered on Pro themes or Pro tier) */}
        {showFreeWatermark ? (
          <text
            x={centerX}
            y={heightPt - 16}
            fill="#94A3B8"
            fontFamily={palette.bodyFont}
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.4}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
