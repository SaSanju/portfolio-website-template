import styled from 'styled-components';

export const ExperienceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ExperienceCard = styled.article`
  position: relative;
  overflow: hidden;
  display: grid;
  grid-template-columns: 112px 1fr;
  gap: 26px;
  padding: 28px;
  border-radius: 22px;
  background: ${(props) => props.theme.colors.bg};
  border: 1px solid ${(props) => props.theme.colors.border};
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 280ms ease,
    border-color 240ms ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    opacity: 0;
    background: radial-gradient(
      420px circle at var(--mx, 50%) var(--my, 50%),
      rgba(43, 33, 216, 0.055),
      transparent 55%
    );
    transition: opacity 280ms ease;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${(props) => props.theme.shadows.card};
    border-color: ${(props) => props.theme.colors.borderStrong};

    &::before {
      opacity: 1;
    }
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 18px;
    padding: 22px;
  }
`;

export const LogoBox = styled.div`
  width: ${({ $wide }) => ($wide ? '112px' : '74px')};
  height: 74px;
  border-radius: 16px;
  background: #FFFFFF;
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ $pad }) => $pad || '10px'};
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  @media ${(props) => props.theme.breakpoints.sm} {
    width: ${({ $wide }) => ($wide ? '120px' : '64px')};
    height: 64px;
  }
`;

export const MonogramBadge = styled.span`
  font-family: ${(props) => props.theme.fonts.title};
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  color: #111111;
`;

export const CardContent = styled.div`
  min-width: 0;
`;

export const TopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 6px;
`;

export const RoleTitle = styled.h3`
  font-size: 2rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  color: ${(props) => props.theme.colors.text};
  line-height: 1.2;
`;

export const PeriodPill = styled.span`
  font-size: 1.25rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textSecondary};
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: 5px 12px;
  border-radius: 999px;
  white-space: nowrap;
`;

export const CompanyMeta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px 14px;
  margin-bottom: 14px;
  font-size: 1.42rem;
  color: ${(props) => props.theme.colors.textSecondary};
`;

export const CompanyName = styled.span`
  font-weight: 600;
  color: ${(props) => props.theme.colors.accent};
`;

export const ClientChip = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  font-size: 1.22rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};

  img {
    width: 14px;
    height: 14px;
    display: block;
  }
`;

export const BulletList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 18px;
`;

export const BulletItem = styled.li`
  position: relative;
  padding-left: 16px;
  font-size: 1.45rem;
  line-height: 1.58;
  color: ${(props) => props.theme.colors.textSecondary};

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 10px;
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${(props) => props.theme.colors.textMuted};
  }
`;

export const TagRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

export const SkillTag = styled.span`
  font-size: 1.2rem;
  font-weight: 500;
  padding: 4px 11px;
  border-radius: 999px;
  background: ${(props) => props.theme.colors.surface};
  color: ${(props) => props.theme.colors.textSecondary};
  border: 1px solid ${(props) => props.theme.colors.border};
`;
