import { keyframes } from 'styled-components';

export const EASE_OUT_EXPO = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const marqueeLeft = keyframes`
  0% {
    transform: translate3d(0, 0, 0);
  }
  100% {
    transform: translate3d(-50%, 0, 0);
  }
`;

export const floatGentle = keyframes`
  0%, 100% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(0, -6px, 0);
  }
`;

export const scrollBounce = keyframes`
  0%, 100% {
    transform: translate3d(0, 0, 0);
    opacity: 0.72;
  }
  50% {
    transform: translate3d(0, 6px, 0);
    opacity: 1;
  }
`;

export const ambientGlow = keyframes`
  0%, 100% {
    opacity: 0.38;
    transform: translateX(-50%) scale(1);
  }
  50% {
    opacity: 0.58;
    transform: translateX(-50%) scale(1.06);
  }
`;
