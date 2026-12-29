import styled from 'styled-components';

export const TwoColGrid = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 28px;

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    gap: 22px;
  }
`;

export const PanelCard = styled.div`
  padding: 28px;
  border-radius: 22px;
  background: ${(props) => props.theme.colors.bg};
  border: 1px solid ${(props) => props.theme.colors.border};
  height: 100%;
`;

export const PanelHeading = styled.h3`
  font-size: 1.8rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.colors.text};
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 9px;
`;

export const EduList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const EduRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const EduLogo = styled.div`
  width: 58px;
  height: 58px;
  border-radius: 14px;
  background: #FFFFFF;
  border: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  flex-shrink: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  span {
    font-family: ${(props) => props.theme.fonts.title};
    font-size: 1.6rem;
    font-weight: 700;
    color: #111111;
  }
`;

export const EduTitle = styled.div`
  font-size: 1.52rem;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text};
  line-height: 1.3;
`;

export const EduSub = styled.div`
  font-size: 1.35rem;
  color: ${(props) => props.theme.colors.textSecondary};
  margin-top: 2px;
`;

export const EduPeriod = styled.div`
  font-size: 1.22rem;
  color: ${(props) => props.theme.colors.textMuted};
  margin-top: 3px;
`;

export const CertList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`;

export const CertRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 13px 16px;
  border-radius: 14px;
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
`;

export const CertTitle = styled.span`
  font-size: 1.42rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
`;

export const CertIssuer = styled.span`
  font-size: 1.2rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textMuted};
  white-space: nowrap;
`;
