import styled from 'styled-components';

export const TermsStyle = styled.label`
  display: flex;
  align-items: center;
  font-size: ${({ theme }) => theme.fontSizesMap.xxs}px;
  line-height: 1.6em;
  padding: ${({ theme }) => theme.spaceMap.lg}px;
  margin-bottom: ${({ theme }) => theme.spaceMap.md}px;
  border-radius: ${({ theme }) => theme.borderRadiusesMap.lg}px;
  background: ${({ theme }) => theme.colors.background};
  cursor: pointer;
`;

export const ConnectButton = styled.button`
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  padding: 16px 20px;
  margin-bottom: 8px;
  border-radius: 10px;
  background-color: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.text};

  &:not([disabled]):hover {
    cursor: pointer;
    background-color: rgba(255, 255, 255, 0.2);
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }
`;

export const TermsTextStyle = styled.span`
  margin-left: ${({ theme }) => theme.spaceMap.lg}px;
`;
