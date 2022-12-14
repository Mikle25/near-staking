import styled from 'styled-components';

type TSwitch = {
  checked: boolean | number;
};

const SwitchWrapper = styled.div`
  width: 268px;
  height: 44px;
  background-color: ${({ theme }) => theme.colors.backgroundDarken};
  border-radius: 20px;
  position: relative;

  display: flex;
  justify-content: space-around;
  align-items: center;
  margin: 30px auto;
`;

const Handle = styled.div<TSwitch>`
  width: 132px;
  height: 40px;
  background-color: ${({ theme }) => theme.colors.foreground};
  border-radius: 20px;
  position: absolute;
  left: ${(props) => (props.checked ? 'calc(100% - 134px)' : '2px')};
  transition: left 0.3s ease;
  top: 2px;
  z-index: 1;
`;

const Label = styled.div<TSwitch>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 132px;
  height: 40px;

  font-size: 14px;
  z-index: 2;
  margin: 0;
  opacity: ${(props) => (props.checked ? 1 : 0.5)};
  transition: opacity 0.3s ease;

  text-transform: capitalize;

  :hover {
    cursor: pointer;
  }
`;

export { SwitchWrapper, Handle, Label };
