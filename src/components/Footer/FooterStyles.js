import styled, { keyframes } from 'styled-components';

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

export const FooterBand = styled.footer`
  width: 100%;
  padding: 104px 24px 40px;
  background: ${(props) => props.theme.colors.bg};
  border-top: 1px solid ${(props) => props.theme.colors.border};

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 72px 16px 32px;
  }
`;

export const LaptopStage = styled.div`
  max-width: 700px;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  perspective: 1200px;
  perspective-origin: center bottom;
`;

export const LaptopLid = styled.div`
  position: relative;
  width: 86%;
  max-width: 600px;
  padding: 10px 10px 12px;
  border-radius: 18px 18px 4px 4px;
  background: #141416;
  border: 1px solid #2E2E32;
  box-shadow: ${({ $open }) =>
    $open
      ? '0 18px 48px rgba(15, 23, 42, 0.12)'
      : '0 4px 12px rgba(15, 23, 42, 0.08)'};
  transform-origin: center bottom;
  transform: ${({ $open }) =>
    $open ? 'rotateX(0deg)' : 'rotateX(-82deg)'};
  transition:
    transform 1050ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 950ms cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;

  @media ${(props) => props.theme.breakpoints.sm} {
    width: 96%;
    padding: 7px 7px 9px;
    border-radius: 14px 14px 3px 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transform: rotateX(0deg);
    transition: none;
  }
`;

export const CameraDot = styled.div`
  position: absolute;
  top: 4px;
  left: 50%;
  transform: translateX(-50%);
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #3F3F46;
`;

export const LaptopScreen = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9.4;
  border-radius: 8px;
  background: #0A0A0B;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 28px 32px;
  overflow: hidden;

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: 24px 18px;
  }
`;

export const ScreenInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: ${({ $open }) => ($open ? 1 : 0)};
  transition: opacity 420ms ease 280ms;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transition: none;
  }
`;

export const ScreenHeading = styled.h2`
  font-size: clamp(2.4rem, 3.8vw, 4rem);
  font-weight: 500;
  line-height: 1.12;
  letter-spacing: -0.04em;
  color: #FFFFFF;
  max-width: 14ch;
  min-height: 2.24em;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
`;

export const TypingCursor = styled.span`
  display: inline-block;
  width: 2px;
  height: 0.88em;
  margin-left: 3px;
  vertical-align: -0.1em;
  border-radius: 1px;
  background: #FFFFFF;
  opacity: ${({ $show }) => ($show ? 1 : 0)};
  transition: opacity 300ms ease;
  animation: ${blink} 0.9s steps(1, end) infinite;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

export const ScreenEmail = styled.a`
  margin-top: 14px;
  font-size: 1.35rem;
  font-weight: 400;
  color: #A1A1AA;
  letter-spacing: -0.01em;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) =>
    $visible ? 'translateY(0)' : 'translateY(8px)'};
  transition:
    opacity 480ms ease,
    transform 480ms cubic-bezier(0.22, 1, 0.36, 1),
    color 180ms ease;

  &:hover {
    color: #FFFFFF;
  }

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: color 180ms ease;
  }
`;

export const LaptopBase = styled.div`
  position: relative;
  width: 100%;
  height: 13px;
  border-radius: 2px 2px 14px 14px;
  background: linear-gradient(180deg, #ECECEE 0%, #D4D4D8 65%, #BCBCC2 100%);
  box-shadow: 0 18px 36px -14px rgba(15, 23, 42, 0.22);
  z-index: 2;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 96px;
    height: 4px;
    border-radius: 0 0 6px 6px;
    background: #BCBCC2;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    height: 10px;
    border-radius: 2px 2px 10px 10px;

    &::before {
      width: 64px;
      height: 3px;
    }
  }
`;

export const ActionsRow = styled.div`
  margin-top: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transform: ${({ $visible }) =>
    $visible ? 'translateY(0)' : 'translateY(14px)'};
  transition:
    opacity 500ms ease 250ms,
    transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 250ms;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    transition: none;
  }
`;

export const PillLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 1.35rem;
  font-weight: 500;
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.text : theme.colors.surface};
  color: ${({ $primary, theme }) => ($primary ? '#FFFFFF' : theme.colors.text)};
  border: 1px solid
    ${({ $primary, theme }) =>
      $primary ? theme.colors.text : theme.colors.border};
  transition: transform 180ms ease, background 180ms ease;

  &:hover {
    transform: translateY(-2px);
    background: ${({ $primary, theme }) =>
      $primary ? '#27272A' : theme.colors.surfaceHover};
  }
`;

export const BottomBar = styled.div`
  max-width: 1120px;
  margin: 64px auto 0;
  padding-top: 22px;
  border-top: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
  font-size: 1.3rem;
  color: ${(props) => props.theme.colors.textMuted};
`;

export const SocialRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  a {
    position: relative;
    color: ${(props) => props.theme.colors.textSecondary};
    font-weight: 500;
    transition: color 180ms ease;

    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -3px;
      height: 1.5px;
      background: ${(props) => props.theme.colors.text};
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    &:hover {
      color: ${(props) => props.theme.colors.text};

      &::after {
        transform: scaleX(1);
      }
    }
  }
`;
