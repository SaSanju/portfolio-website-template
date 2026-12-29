import styled, { css } from 'styled-components';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { EASE_OUT_EXPO } from '../../styles/Motion';

const hiddenStyles = {
  up: css`
    opacity: 0;
    transform: translate3d(0, 30px, 0);
  `,
  down: css`
    opacity: 0;
    transform: translate3d(0, -24px, 0);
  `,
  left: css`
    opacity: 0;
    transform: translate3d(32px, 0, 0);
  `,
  right: css`
    opacity: 0;
    transform: translate3d(-32px, 0, 0);
  `,
  scale: css`
    opacity: 0;
    transform: translate3d(0, 22px, 0) scale(0.955);
  `,
  blur: css`
    opacity: 0;
    transform: translate3d(0, 24px, 0);
    filter: blur(6px);
  `,
  fade: css`
    opacity: 0;
    transform: translate3d(0, 0, 0);
  `,
};

const RevealWrapper = styled.div`
  ${({ $visible, $variant }) =>
    $visible
      ? css`
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
          filter: blur(0);
        `
      : hiddenStyles[$variant] || hiddenStyles.up}

  transition:
    opacity ${({ $duration }) => $duration}ms ${EASE_OUT_EXPO},
    transform ${({ $duration }) => $duration}ms ${EASE_OUT_EXPO},
    filter ${({ $duration }) => $duration}ms ${EASE_OUT_EXPO};
  transition-delay: ${({ $delay }) => $delay}ms;
  will-change: opacity, transform;

  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `}

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
`;

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 760,
  threshold = 0.12,
  rootMargin = '0px 0px -48px 0px',
  className,
  fullWidth = false,
  as = 'div',
}) {
  const [ref, isVisible] = useScrollReveal({ threshold, rootMargin, once: true });

  return (
    <RevealWrapper
      ref={ref}
      as={as}
      className={className}
      $visible={isVisible}
      $variant={variant}
      $delay={delay}
      $duration={duration}
      $fullWidth={fullWidth}
    >
      {children}
    </RevealWrapper>
  );
}
