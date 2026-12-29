import React from 'react';
import styled from 'styled-components';
import { companyLogos } from '../../data/profile';
import { EASE_OUT_EXPO, marqueeLeft } from '../../styles/Motion';
import { Container, SectionBand } from '../../styles/SectionStyles';
import Reveal from '../Reveal/Reveal';

const StripLabel = styled.p`
  text-align: center;
  font-size: 1.18rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.11em;
  color: ${(props) => props.theme.colors.textMuted};
  margin-bottom: 28px;
`;

const MarqueeMask = styled.div`
  position: relative;
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%);
`;

const MarqueeTrack = styled.div`
  display: flex;
  align-items: center;
  width: max-content;
  gap: 64px;
  padding: 6px 0;
  animation: ${marqueeLeft} 28s linear infinite;

  ${MarqueeMask}:hover & {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    flex-wrap: wrap;
    justify-content: center;
    width: 100%;
    gap: 28px 42px;
  }
`;

const LogoItem = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  opacity: 0.85;
  transition: opacity 220ms ease, transform 280ms ${EASE_OUT_EXPO};

  &:hover {
    opacity: 1;
    transform: translateY(-2px) scale(1.04);
  }

  img {
    height: ${({ $height }) => $height}px;
    width: auto;
    max-width: 150px;
    object-fit: contain;
    display: block;
  }

  span {
    font-family: ${(props) => props.theme.fonts.title};
    font-size: 1.5rem;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textSecondary};
    letter-spacing: -0.02em;
  }
`;

export default function LogosStrip() {
  const repeated = [...companyLogos, ...companyLogos];

  return (
    <SectionBand $compact aria-label="Companies and teams">
      <Container>
        <Reveal variant="fade">
          <StripLabel>Teams &amp; companies I&apos;ve built with</StripLabel>
          <MarqueeMask>
            <MarqueeTrack>
              {repeated.map((logo, idx) => (
                <LogoItem
                  key={`${logo.name}-${idx}`}
                  $height={logo.height}
                  title={logo.name}
                  aria-hidden={idx >= companyLogos.length}
                >
                  <img src={logo.src} alt={`${logo.name} logo`} />
                  {logo.label && <span>{logo.label}</span>}
                </LogoItem>
              ))}
            </MarqueeTrack>
          </MarqueeMask>
        </Reveal>
      </Container>
    </SectionBand>
  );
}
