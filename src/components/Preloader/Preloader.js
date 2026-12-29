import React, { useEffect, useState } from 'react';
import { profile } from '../../data/profile';
import {
  AmbientOrb,
  AvatarCircle,
  AvatarStage,
  CenterStack,
  Overlay,
  PercentLabel,
  RingSvg,
  Subtitle,
  Wordmark,
} from './PreloaderStyles';

const RADIUS = 70;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setMounted(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const duration = 1400;
    const start = performance.now();
    let rafId = null;
    let exitTimer = null;
    let unmountTimer = null;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const value = Math.round(eased * 100);
      setProgress(value);

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          document.body.style.overflow = previousOverflow;
          unmountTimer = window.setTimeout(() => {
            setMounted(false);
          }, 860);
        }, 200);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.style.overflow = previousOverflow;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
      if (unmountTimer) window.clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  const dashOffset = CIRCUMFERENCE * (1 - progress / 100);

  return (
    <Overlay
      $exiting={exiting}
      aria-hidden={exiting}
      role="status"
      aria-label="Loading portfolio"
    >
      <AmbientOrb />
      <CenterStack $exiting={exiting}>
        <AvatarStage>
          <RingSvg viewBox="0 0 148 148" aria-hidden="true">
            <defs>
              <linearGradient id="preloader-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="55%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor="#FFFFFF" />
              </linearGradient>
            </defs>
            <circle
              cx="74"
              cy="74"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="3"
            />
            <circle
              cx="74"
              cy="74"
              r={RADIUS}
              fill="none"
              stroke="url(#preloader-ring-grad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
            />
          </RingSvg>
          <AvatarCircle $progress={progress}>
            <img src={profile.avatar} alt={profile.name} />
          </AvatarCircle>
        </AvatarStage>

        <Wordmark>{profile.name}</Wordmark>
        <Subtitle>Senior Software Engineer</Subtitle>
        <PercentLabel>{String(progress).padStart(2, '0')}%</PercentLabel>
      </CenterStack>
    </Overlay>
  );
}
