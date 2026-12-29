import styled from 'styled-components';

export const SectionBand = styled.section`
  position: relative;
  width: 100%;
  padding: ${({ $compact }) => ($compact ? '56px 24px' : '96px 24px')};
  background: ${({ $surface, theme }) =>
    $surface ? theme.colors.surface : theme.colors.bg};
  border-top: 1px solid ${(props) => props.theme.colors.border};

  @media ${(props) => props.theme.breakpoints.sm} {
    padding: ${({ $compact }) => ($compact ? '44px 18px' : '68px 18px')};
  }
`;

export const Container = styled.div`
  max-width: 1120px;
  width: 100%;
  margin: 0 auto;
`;

export const SectionHeader = styled.div`
  max-width: 640px;
  margin-bottom: 48px;

  @media ${(props) => props.theme.breakpoints.sm} {
    margin-bottom: 34px;
  }
`;

export const Eyebrow = styled.span`
  display: inline-block;
  font-size: 1.2rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.09em;
  color: ${(props) => props.theme.colors.textMuted};
  margin-bottom: 12px;
`;

export const SectionTitle = styled.h2`
  font-size: clamp(2.8rem, 3.6vw, 4.2rem);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.035em;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 14px;
`;

export const SectionLead = styled.p`
  font-size: 1.65rem;
  line-height: 1.6;
  color: ${(props) => props.theme.colors.textSecondary};
`;
