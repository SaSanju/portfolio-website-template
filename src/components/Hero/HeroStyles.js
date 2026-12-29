import styled, { keyframes } from 'styled-components';
import { ambientGlow, EASE_OUT_EXPO, scrollBounce } from '../../styles/Motion';

const fadeRise = keyframes`
  from {
    opacity: 0;
    transform: translate3d(0, 18px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;

export const HeroSection = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 620px;
  max-height: 1080px;
  overflow: hidden;
  background: #030008;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 28px 36px 26px;

  @media ${(props) => props.theme.breakpoints.sm} {
    height: 82vh;
    min-height: 520px;
    padding: 22px 18px 22px;
  }
`;

export const BackdropImage = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 42%;
  transform: ${({ $offset }) => `scale(1.04) translate3d(0, ${$offset}px, 0)`};
  will-change: transform;
  user-select: none;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    transform: none;
  }
`;

export const AmbientAura = styled.div`
  position: absolute;
  bottom: -14%;
  left: 50%;
  width: min(92vw, 1080px);
  height: 62%;
  border-radius: 50%;
  background: radial-gradient(
    ellipse at center,
    rgba(168, 85, 247, 0.34) 0%,
    rgba(109, 40, 217, 0.14) 48%,
    rgba(0, 0, 0, 0) 75%
  );
  mix-blend-mode: screen;
  pointer-events: none;
  z-index: 1;
  animation: ${ambientGlow} 6.5s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const EdgeVignette = styled.div`
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background:
    radial-gradient(ellipse 110% 80% at 50% 44%, rgba(3, 0, 8, 0) 48%, rgba(3, 0, 8, 0.72) 100%),
    linear-gradient(180deg, rgba(3, 0, 8, 0.42) 0%, rgba(3, 0, 8, 0) 20%),
    linear-gradient(0deg, #05020A 0%, rgba(5, 2, 10, 0.6) 14%, rgba(5, 2, 10, 0) 34%);
`;

export const BottomRow = styled.div`
  position: relative;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  width: 100%;
`;

export const SocialCircleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
`;

export const SocialCircle = styled.a`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #FFFFFF;
  color: #090312;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.34);
  animation: ${fadeRise} 680ms ${EASE_OUT_EXPO} ${({ $delay = 0 }) => $delay}ms both;
  transition: transform 240ms ${EASE_OUT_EXPO},
    background 220ms ease,
    box-shadow 220ms ease;

  &:hover {
    transform: translateY(-4px) scale(1.08);
    background: #DDD6FE;
    box-shadow: 0 12px 28px rgba(168, 85, 247, 0.42);
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 36px;
    height: 36px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ScrollCue = styled.a`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  font-size: 1.05rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
  opacity: ${({ $hidden }) => ($hidden ? 0 : 1)};
  transform: ${({ $hidden }) => ($hidden ? 'translateY(8px)' : 'translateY(0)')};
  pointer-events: ${({ $hidden }) => ($hidden ? 'none' : 'auto')};
  transition: opacity 280ms ease, transform 280ms ease, color 180ms ease;

  svg {
    animation: ${scrollBounce} 1.9s ease-in-out infinite;
  }

  &:hover {
    color: #FFFFFF;
  }

  @media (prefers-reduced-motion: reduce) {
    svg {
      animation: none;
    }
  }
`;

export const SrOnly = styled.h1`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;
