import React from 'react';
import styled from 'styled-components';

const PreviewCanvas = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: inherit;
  background: ${({ $bg }) => $bg};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: ${({ $compact }) => ($compact ? '16px' : '24px')};
  color: ${({ $light }) => ($light ? '#111111' : '#FFFFFF')};
  user-select: none;
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  position: relative;
  z-index: 2;
`;

const IndexLabel = styled.span`
  font-size: ${({ $compact }) => ($compact ? '0.95rem' : '1.08rem')};
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  opacity: ${({ $light }) => ($light ? 0.5 : 0.6)};
`;

const AccentDot = styled.span`
  width: ${({ $compact }) => ($compact ? '7px' : '8px')};
  height: ${({ $compact }) => ($compact ? '7px' : '8px')};
  border-radius: 50%;
  background: ${({ $accent }) => $accent};
`;

const VisualArea = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: ${({ $compact }) => ($compact ? '6px 0' : '14px 0')};
`;

const CardMeta = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
`;

const MetaTitle = styled.div`
  font-family: ${(props) => props.theme.fonts.title};
  font-size: ${({ $compact }) => ($compact ? '1.25rem' : '1.55rem')};
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
`;

const MetaSub = styled.div`
  font-size: ${({ $compact }) => ($compact ? '0.98rem' : '1.15rem')};
  opacity: ${({ $light }) => ($light ? 0.58 : 0.64)};
  white-space: nowrap;
`;

const THEME_CONFIG = {
  aisolution: {
    bg: 'linear-gradient(145deg, #101324 0%, #1B1F3B 100%)',
    light: false,
    tag: 'Next.js',
    accent: '#818CF8',
    title: 'AI Solution App',
    sub: 'Web App',
  },
  shorts: {
    bg: 'linear-gradient(145deg, #FAF8F6 0%, #F2ECE9 100%)',
    light: true,
    tag: 'Python',
    accent: '#E11D48',
    title: 'AI Shorts Gen',
    sub: 'Automation',
  },
  splitwise: {
    bg: 'linear-gradient(145deg, #F3F8F5 0%, #E7F2EC 100%)',
    light: true,
    tag: 'NestJS',
    accent: '#10B981',
    title: 'Splitwise API',
    sub: 'Backend',
  },
  dialogflow: {
    bg: 'linear-gradient(145deg, #FAF7F2 0%, #F4ECE0 100%)',
    light: true,
    tag: 'TypeScript',
    accent: '#EA580C',
    title: 'Dialogflow SDK',
    sub: 'Package',
  },
  aws: {
    bg: 'linear-gradient(145deg, #111318 0%, #1C212B 100%)',
    light: false,
    tag: 'AWS',
    accent: '#F59E0B',
    title: 'Serverless API',
    sub: 'Cloud',
  },
  saml: {
    bg: 'linear-gradient(145deg, #F4F5FB 0%, #E8EBF7 100%)',
    light: true,
    tag: 'Node.js',
    accent: '#4F46E5',
    title: 'SAML SSO',
    sub: 'Auth',
  },
  applepay: {
    bg: 'linear-gradient(145deg, #111113 0%, #1E1E22 100%)',
    light: false,
    tag: 'Payments',
    accent: '#A1A1AA',
    title: 'Apple Pay',
    sub: 'Node API',
  },
  recorder: {
    bg: 'linear-gradient(145deg, #F2F7FB 0%, #E5EFF7 100%)',
    light: true,
    tag: 'Electron',
    accent: '#0284C7',
    title: 'Screen Recorder',
    sub: 'Desktop',
  },
};

function renderMinimalArtwork(theme, compact) {
  const h = compact ? 54 : 88;
  switch (theme) {
    case 'aisolution':
      return (
        <svg viewBox="0 0 200 90" width="100%" height={h} aria-hidden="true">
          <rect x="28" y="14" width="144" height="62" rx="12" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <circle cx="62" cy="45" r="14" fill="#818CF8" fillOpacity="0.88" />
          <rect x="88" y="34" width="64" height="7" rx="3.5" fill="rgba(255,255,255,0.75)" />
          <rect x="88" y="48" width="44" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
        </svg>
      );
    case 'shorts':
      return (
        <div style={{ display: 'flex', gap: compact ? 8 : 12, alignItems: 'center' }}>
          <div style={{ width: compact ? 28 : 42, height: compact ? 42 : 64, borderRadius: 8, background: 'rgba(17,17,17,0.07)' }} />
          <div style={{ width: compact ? 34 : 52, height: compact ? 50 : 76, borderRadius: 10, background: '#111111', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#FFFFFF', fontSize: compact ? 10 : 14 }}>
            ▶
          </div>
          <div style={{ width: compact ? 28 : 42, height: compact ? 42 : 64, borderRadius: 8, background: 'rgba(225,29,72,0.14)' }} />
        </div>
      );
    case 'splitwise':
      return (
        <svg viewBox="0 0 200 90" width="100%" height={h} aria-hidden="true">
          <rect x="34" y="18" width="132" height="18" rx="9" fill="#FFFFFF" stroke="rgba(16,185,129,0.22)" />
          <rect x="46" y="25" width="52" height="4" rx="2" fill="#065F46" fillOpacity="0.4" />
          <rect x="132" y="24" width="22" height="6" rx="3" fill="#10B981" />
          <rect x="34" y="46" width="132" height="18" rx="9" fill="#FFFFFF" stroke="rgba(17,17,17,0.06)" />
          <rect x="46" y="53" width="68" height="4" rx="2" fill="#111111" fillOpacity="0.2" />
          <rect x="136" y="52" width="18" height="6" rx="3" fill="#111111" fillOpacity="0.16" />
        </svg>
      );
    case 'dialogflow':
      return (
        <svg viewBox="0 0 200 90" width="100%" height={h} aria-hidden="true">
          <rect x="26" y="18" width="96" height="24" rx="12" fill="#FFFFFF" stroke="rgba(234,88,12,0.2)" />
          <rect x="40" y="28" width="56" height="4" rx="2" fill="#9A3412" fillOpacity="0.45" />
          <rect x="78" y="50" width="96" height="24" rx="12" fill="#111111" />
          <rect x="94" y="60" width="60" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.82" />
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 200 90" width="100%" height={h} aria-hidden="true">
          <rect x="40" y="20" width="32" height="50" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" />
          <rect x="84" y="12" width="32" height="66" rx="8" fill="#F59E0B" fillOpacity="0.9" />
          <rect x="128" y="28" width="32" height="42" rx="8" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.12)" />
        </svg>
      );
    case 'saml':
      return (
        <svg viewBox="0 0 200 90" width="100%" height={h} aria-hidden="true">
          <path d="M100 10 L132 22 V44 C132 62 118 73 100 79 C82 73 68 62 68 44 V22 Z" fill="#FFFFFF" stroke="rgba(79,70,229,0.35)" strokeWidth="2" />
          <path d="M88 45 L97 54 L114 36" fill="none" stroke="#4F46E5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'applepay':
      return (
        <svg viewBox="0 0 200 90" width="100%" height={h} aria-hidden="true">
          <rect x="42" y="16" width="116" height="58" rx="12" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.16)" />
          <rect x="56" y="30" width="22" height="14" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="56" y="54" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.5)" />
          <circle cx="140" cy="56" r="5" fill="#22C55E" />
        </svg>
      );
    default:
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: compact ? '10px 16px' : '14px 22px', borderRadius: 999, background: '#FFFFFF', border: '1px solid rgba(17,17,17,0.08)' }}>
          <span style={{ width: compact ? 8 : 10, height: compact ? 8 : 10, borderRadius: '50%', background: '#EF4444' }} />
          <span style={{ fontSize: compact ? 10 : 12.5, fontWeight: 600, letterSpacing: '0.02em', color: '#111111' }}>
            00:42 · HD
          </span>
        </div>
      );
  }
}

export default function ProjectPreview({ theme = 'aisolution', compact = false, title, subtitle }) {
  const cfg = THEME_CONFIG[theme] || THEME_CONFIG.aisolution;

  return (
    <PreviewCanvas $bg={cfg.bg} $light={cfg.light} $compact={compact}>
      <TopRow>
        <IndexLabel $light={cfg.light} $compact={compact}>
          {cfg.tag}
        </IndexLabel>
        <AccentDot $accent={cfg.accent} $compact={compact} />
      </TopRow>

      <VisualArea $compact={compact}>{renderMinimalArtwork(theme, compact)}</VisualArea>

      <CardMeta>
        <MetaTitle $compact={compact}>{title || cfg.title}</MetaTitle>
        <MetaSub $light={cfg.light} $compact={compact}>
          {subtitle || cfg.sub}
        </MetaSub>
      </CardMeta>
    </PreviewCanvas>
  );
}
