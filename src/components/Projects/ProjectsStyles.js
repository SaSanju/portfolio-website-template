import styled from 'styled-components';

export const FilterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 36px;
`;

export const FilterButton = styled.button`
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 1.35rem;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.text : theme.colors.border};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.text : theme.colors.bg};
  color: ${({ $active, theme }) =>
    $active ? '#FFFFFF' : theme.colors.textSecondary};
  transition: all 180ms ease;

  &:hover {
    border-color: ${(props) => props.theme.colors.text};
    color: ${({ $active, theme }) => ($active ? '#FFFFFF' : theme.colors.text)};
  }
`;

export const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    gap: 22px;
  }
`;

export const ProjectCard = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 22px;
  background: ${(props) => props.theme.colors.bg};
  border: 1px solid ${(props) => props.theme.colors.border};
  overflow: hidden;
  transition: transform 300ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 300ms ease,
    border-color 260ms ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 2;
    opacity: 0;
    background: radial-gradient(
      380px circle at var(--mx, 50%) var(--my, 50%),
      rgba(43, 33, 216, 0.08),
      transparent 55%
    );
    transition: opacity 280ms ease;
  }

  &:hover {
    transform: translateY(-6px);
    box-shadow: ${(props) => props.theme.shadows.card};
    border-color: ${(props) => props.theme.colors.borderStrong};

    &::before {
      opacity: 1;
    }
  }
`;

export const PreviewWrap = styled.div`
  height: 236px;
  width: 100%;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};
  overflow: hidden;
  background: ${(props) => props.theme.colors.bg};

  & > div,
  & > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top center;
    display: block;
    transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  ${ProjectCard}:hover & > div,
  ${ProjectCard}:hover & > img {
    transform: scale(1.035);
  }
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px 26px 26px;
`;

export const CardTop = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 6px;
`;

export const CardTitle = styled.h3`
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: ${(props) => props.theme.colors.text};
`;

export const CardYear = styled.span`
  font-size: 1.28rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textMuted};
  white-space: nowrap;
`;

export const CardSubtitle = styled.p`
  font-size: 1.38rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.accent};
  margin-bottom: 10px;
`;

export const CardDesc = styled.p`
  font-size: 1.45rem;
  line-height: 1.62;
  color: ${(props) => props.theme.colors.textSecondary};
  margin-bottom: 20px;
  flex: 1;
`;

export const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 20px;
`;

export const Tag = styled.span`
  font-size: 1.2rem;
  font-weight: 500;
  padding: 4px 11px;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.surface};
  color: ${(props) => props.theme.colors.textSecondary};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const CardActions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid ${(props) => props.theme.colors.border};
`;

export const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 1.35rem;
  font-weight: 500;
  color: ${({ $primary, theme }) =>
    $primary ? theme.colors.text : theme.colors.textSecondary};
  padding: ${({ $primary }) => ($primary ? '7px 14px' : '7px 6px')};
  border-radius: 999px;
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.surface : 'transparent'};
  border: 1px solid
    ${({ $primary, theme }) =>
      $primary ? theme.colors.border : 'transparent'};
  transition: all 180ms ease;

  &:hover {
    color: ${(props) => props.theme.colors.text};
    background: ${({ $primary, theme }) =>
      $primary ? theme.colors.surfaceHover : 'transparent'};
    transform: translateY(-1px);
  }
`;
