import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { metrics } from '../../data/profile';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { EASE_OUT_EXPO } from '../../styles/Motion';
import { Container, SectionBand } from '../../styles/SectionStyles';
import Reveal from '../Reveal/Reveal';

const MetricsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }
`;

const MetricItem = styled.div`
  padding: 22px 24px;
  border-radius: 18px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  transition: transform 280ms ${EASE_OUT_EXPO},
    border-color 240ms ease,
    box-shadow 280ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${(props) => props.theme.colors.borderStrong};
    box-shadow: ${(props) => props.theme.shadows.soft};
  }
`;

const MetricValue = styled.div`
  font-family: ${(props) => props.theme.fonts.title};
  font-size: clamp(2.6rem, 3vw, 3.5rem);
  font-weight: 600;
  letter-spacing: -0.04em;
  color: ${(props) => props.theme.colors.text};
  line-height: 1.08;
  font-variant-numeric: tabular-nums;
`;

const MetricLabel = styled.div`
  font-size: 1.35rem;
  color: ${(props) => props.theme.colors.textMuted};
  margin-top: 6px;
`;

function AnimatedNumber({ value, active }) {
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(target !== null ? 0 : value);

  useEffect(() => {
    if (!active || target === null) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(target);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let rafId = null;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease-out cubic deceleration
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(target * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [active, target]);

  if (target === null) return value;
  return `${display}${suffix}`;
}

export default function Metrics() {
  const [ref, isVisible] = useScrollReveal({ threshold: 0.25, once: true });

  return (
    <SectionBand $compact aria-label="Highlights">
      <Container>
        <div ref={ref}>
          <MetricsGrid>
            {metrics.map((item, idx) => (
              <Reveal key={item.label} variant="scale" delay={idx * 80}>
                <MetricItem>
                  <MetricValue>
                    <AnimatedNumber value={item.value} active={isVisible} />
                  </MetricValue>
                  <MetricLabel>{item.label}</MetricLabel>
                </MetricItem>
              </Reveal>
            ))}
          </MetricsGrid>
        </div>
      </Container>
    </SectionBand>
  );
}
