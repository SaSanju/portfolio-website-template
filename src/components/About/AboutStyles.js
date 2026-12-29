import styled from 'styled-components';

export const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 56px;
  align-items: center;

  @media ${(props) => props.theme.breakpoints.lg} {
    grid-template-columns: 300px 1fr;
    gap: 40px;
  }

  @media ${(props) => props.theme.breakpoints.md} {
    grid-template-columns: 1fr;
    gap: 32px;
  }
`;

export const PortraitFrame = styled.div`
  width: 100%;
  max-width: 360px;
  aspect-ratio: 1 / 1.06;
  border-radius: 24px;
  overflow: hidden;
  background: #0D0B10;
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: ${(props) => props.theme.shadows.card};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 18%;
    display: block;
    transition: transform 420ms cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img {
    transform: scale(1.03);
  }

  @media ${(props) => props.theme.breakpoints.md} {
    max-width: 280px;
    margin: 0 auto;
  }
`;

export const BioColumn = styled.div`
  max-width: 640px;
`;

export const BioParagraph = styled.p`
  font-size: 1.62rem;
  line-height: 1.7;
  color: ${(props) => props.theme.colors.textSecondary};

  & + & {
    margin-top: 14px;
  }
`;

export const FactsGrid = styled.div`
  margin-top: 28px;
  padding-top: 22px;
  border-top: 1px solid ${(props) => props.theme.colors.border};
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px 28px;

  @media ${(props) => props.theme.breakpoints.sm} {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

export const FactItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const FactLabel = styled.span`
  font-size: 1.2rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

export const FactValue = styled.span`
  font-size: 1.44rem;
  font-weight: 500;
  color: ${(props) => props.theme.colors.text};
`;
