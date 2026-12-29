import styled, { keyframes } from 'styled-components';

const glowPulse = keyframes`
  0%, 100% {
    opacity: 0.42;
    transform: translate(-50%, -50%) scale(1);
  }
  50% {
    opacity: 0.72;
    transform: translate(-50%, -50%) scale(1.08);
  }
`;

const riseIn = keyframes`
  from {
    opacity: 0;
    transform: translate3d(0, 14px, 0);
  }
  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;

const ringBreathe = keyframes`
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.35), 0 0 42px rgba(139, 92, 246, 0.25);
  }
  50% {
    box-shadow: 0 0 0 12px rgba(168, 85, 247, 0), 0 0 60px rgba(168, 85, 247, 0.42);
  }
`;

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: #05020A;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transform: ${({ $exiting }) =>
    $exiting ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)'};
  transition: transform 820ms cubic-bezier(0.76, 0, 0.24, 1);
  will-change: transform;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

export const AmbientOrb = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(82vw, 720px);
  height: min(82vw, 720px);
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.3) 0%,
    rgba(88, 28, 135, 0.14) 42%,
    rgba(5, 2, 10, 0) 70%
  );
  pointer-events: none;
  animation: ${glowPulse} 2.6s ease-in-out infinite;
`;

export const CenterStack = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 0 24px;
  opacity: ${({ $exiting }) => ($exiting ? 0 : 1)};
  transform: ${({ $exiting }) =>
    $exiting ? 'translate3d(0, -22px, 0) scale(0.96)' : 'translate3d(0, 0, 0) scale(1)'};
  transition:
    opacity 360ms ease,
    transform 460ms cubic-bezier(0.22, 1, 0.36, 1);
`;

export const AvatarStage = styled.div`
  position: relative;
  width: 148px;
  height: 148px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-bottom: 24px;
  animation:
    ${riseIn} 540ms cubic-bezier(0.22, 1, 0.36, 1) both,
    ${ringBreathe} 2.2s ease-in-out infinite;
`;

export const RingSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
  pointer-events: none;
`;

export const AvatarCircle = styled.div`
  width: 124px;
  height: 124px;
  border-radius: 50%;
  overflow: hidden;
  background: #0D0717;
  border: 2px solid rgba(255, 255, 255, 0.14);
  transform: scale(${({ $progress }) => 0.94 + ($progress / 100) * 0.06});
  transition: transform 120ms linear;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 20%;
    display: block;
    filter: ${({ $progress }) =>
      `grayscale(${Math.max(0, 100 - $progress * 1.15)}%) contrast(1.04)`};
  }
`;

export const Wordmark = styled.div`
  font-family: ${(props) => props.theme.fonts.title};
  font-size: clamp(1.9rem, 3vw, 2.7rem);
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  background: linear-gradient(90deg, #F5F3FF 0%, #C4B5FD 55%, #A855F7 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: ${riseIn} 560ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both;
`;

export const Subtitle = styled.div`
  margin-top: 8px;
  font-size: 1.15rem;
  font-weight: 500;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.52);
  animation: ${riseIn} 600ms cubic-bezier(0.22, 1, 0.36, 1) 140ms both;
`;

export const PercentLabel = styled.div`
  margin-top: 18px;
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1.32rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: #C4B5FD;
  font-variant-numeric: tabular-nums;
  animation: ${riseIn} 620ms cubic-bezier(0.22, 1, 0.36, 1) 180ms both;
`;
