import styled from 'styled-components';

export const ProgressTrack = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  z-index: 100;
  pointer-events: none;
  background: transparent;
`;

export const ProgressBar = styled.div`
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, #A855F7 0%, #2B21D8 100%);
  transform-origin: left center;
  transform: scaleX(${({ $progress }) => $progress});
`;

export const NavWrapper = styled.header`
  position: fixed;
  top: 18px;
  left: 0;
  right: 0;
  z-index: 90;
  display: flex;
  justify-content: center;
  padding: 0 20px;
  pointer-events: none;
`;

export const NavPill = styled.nav`
  pointer-events: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 26px;
  padding: 7px 9px 7px 16px;
  border-radius: 999px;
  background: ${({ $overHero }) =>
    $overHero ? 'rgba(12, 6, 22, 0.48)' : 'rgba(255, 255, 255, 0.88)'};
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid
    ${({ $overHero, theme }) =>
      $overHero ? 'rgba(255, 255, 255, 0.14)' : theme.colors.borderStrong};
  box-shadow: ${({ $overHero, theme }) =>
    $overHero ? '0 8px 30px rgba(0, 0, 0, 0.28)' : theme.shadows.soft};
  transition:
    background 260ms ease,
    border-color 260ms ease,
    box-shadow 260ms ease;
  max-width: 680px;
  width: 100%;

  @media ${(props) => props.theme.breakpoints.sm} {
    gap: 12px;
    padding: 7px 8px 7px 14px;
  }
`;

export const Brand = styled.a`
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.03em;
  color: ${({ $overHero, theme }) => ($overHero ? '#FFFFFF' : theme.colors.text)};
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  transition: color 220ms ease;
`;

export const BrandDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $overHero, theme }) => ($overHero ? '#A855F7' : theme.colors.accent)};
  transition: background 220ms ease;
`;

export const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 20px;

  @media ${(props) => props.theme.breakpoints.sm} {
    display: none;
  }
`;

export const NavLinkItem = styled.a`
  font-size: 1.35rem;
  font-weight: 500;
  color: ${({ $overHero, theme }) =>
    $overHero ? 'rgba(255, 255, 255, 0.78)' : theme.colors.textSecondary};
  transition: color 180ms ease;

  &:hover {
    color: ${({ $overHero, theme }) => ($overHero ? '#FFFFFF' : theme.colors.text)};
  }
`;

export const NavCta = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 15px;
  border-radius: 999px;
  background: ${({ $overHero, theme }) => ($overHero ? '#FFFFFF' : theme.colors.text)};
  color: ${({ $overHero }) => ($overHero ? '#090312' : '#FFFFFF')};
  font-size: 1.3rem;
  font-weight: 600;
  white-space: nowrap;
  transition: transform 180ms ease, opacity 180ms ease, background 220ms ease, color 220ms ease;

  &:hover {
    opacity: 0.92;
    transform: translateY(-1px);
  }
`;
