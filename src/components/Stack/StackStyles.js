import styled from 'styled-components';

export const StackGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 24px;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`;

export const StackCard = styled.div`
  position: relative;
  overflow: hidden;
  padding: 28px;
  border-radius: 22px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  height: 100%;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 240ms ease,
    box-shadow 280ms ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(
      360px circle at var(--mx, 50%) var(--my, 50%),
      rgba(43, 33, 216, 0.065),
      transparent 55%
    );
    transition: opacity 280ms ease;
  }

  &:hover {
    transform: translateY(-4px);
    border-color: ${(props) => props.theme.colors.borderStrong};
    box-shadow: ${(props) => props.theme.shadows.soft};

    &::before {
      opacity: 1;
    }
  }
`;

export const GroupTitle = styled.h3`
  font-size: 1.9rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: ${(props) => props.theme.colors.text};
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 4px;
`;

export const AccentSquare = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({ $color }) => $color};
  flex-shrink: 0;
`;

export const GroupDesc = styled.p`
  font-size: 1.38rem;
  color: ${(props) => props.theme.colors.textSecondary};
  margin-bottom: 20px;
`;

export const TechGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  gap: 10px;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const TechTile = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 14px;
  background: ${(props) => props.theme.colors.bg};
  border: 1px solid ${(props) => props.theme.colors.border};
  transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 200ms ease,
    box-shadow 200ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: ${(props) => props.theme.colors.borderStrong};
    box-shadow: 0 6px 16px rgba(15, 23, 42, 0.06);
  }
`;

export const TechIconWrap = styled.div`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: ${(props) => props.theme.colors.surface};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  flex-shrink: 0;

  img {
    width: ${({ $wide }) => ($wide ? '26px' : '22px')};
    height: 22px;
    object-fit: contain;
    display: block;
  }
`;

export const TechName = styled.span`
  font-size: 1.3rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;
