import styled, { css } from 'styled-components';

const desktopCss = css`
  display: flex;
  margin: 0 46px;
  svg {
    margin-right: 14px;
  }
`;

const mobileCss = css`
  margin: 0;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px;
  background-color: ${({ theme }) => theme.colors.backgroundDarken};
  display: flex;
  justify-content: space-around;
  align-items: center;
`;

const DesktopNav = styled.div`
  ${desktopCss};
  z-index: 2;

  ${({ theme }) => theme.mediaQueries.md} {
    ${mobileCss}
  }
`;

const NavLink = styled.a<{ active: boolean }>`
  cursor: pointer;
  color: ${({ theme }) => theme.colors.secondary};
  font-size: 12px;
  font-weight: 600;
  opacity: ${(props) => (props.active ? 1 : 0.5)};
  padding: 8px 0;
  :not(:last-of-type) {
    margin-right: 32px;
  }
  display: flex;
  justify-content: center;
  align-items: center;
  span {
    text-transform: uppercase;
  }

  svg,
  svg path {
    fill: ${({ active, theme }) =>
      active ? theme.colors.primary : theme.colors.secondary};
  }

  :hover {
    opacity: 1;
    color: ${({ theme }) => theme.colors.secondary};
  }
`;

export { DesktopNav, NavLink };
