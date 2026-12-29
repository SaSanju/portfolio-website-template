import styled from 'styled-components';

export const PageShell = styled.div`
  min-height: 100vh;
  width: 100%;
  background: ${(props) => props.theme.colors.bg};
  color: ${(props) => props.theme.colors.text};
  display: flex;
  flex-direction: column;
`;

export const MainContent = styled.main`
  flex: 1;
  width: 100%;
`;
