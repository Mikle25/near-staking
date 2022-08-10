import { Container } from '@lidofinance/lido-ui';
import styled from 'styled-components';

export const HeaderStyle = styled(Container)`
  padding-top: 18px;
  padding-bottom: 18px;
  display: flex;
  align-items: center;
`;

export const HeaderLogoStyle = styled.div`
  overflow: hidden;
  flex-shrink: 0;
  margin-right: ${({ theme }) => theme.spaceMap.xxl}px;

  ${({ theme }) => theme.mediaQueries.md} {
    width: 14px;
  }
`;

export const HeaderActionsStyle = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  flex-shrink: 1;
  overflow: hidden;
`;

export const HeaderWalletChainStyle = styled.span<{ $color: string }>`
  margin-right: ${({ theme }) => theme.spaceMap.xl}px;
  color: ${({ $color }) => $color};
  line-height: 1.2em;
`;

export const NetworkName = styled.div`
  margin-right: 16px;
  font-size: 12px;
  color: ${(props) => props.theme.colors.secondary};
  display: flex;
  align-items: center;

  span {
    width: max-content;
  }
`;

export const DotNetwork = styled.div<{ networkId: string }>`
  margin: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  animation: pulse 3s infinite;
  background: ${({ networkId }) =>
    networkId === 'testnet' ? 'rgb(253, 165, 2)' : 'rgb(34, 138, 62)'};
  transform: scale(1);

  @keyframes pulse {
    0% {
      transform: scale(1);
      box-shadow: ${({ networkId }) =>
        networkId === 'testnet'
          ? '0 0 0 0 rgb(253, 165, 2, 0.5)'
          : '0 0 0 0 rgb(61, 232, 109, 0.5)'};
    }

    50% {
      transform: scale(1);
      box-shadow: 0 0 0 8px rgb(0, 0, 0, 0);
    }

    100% {
      transform: scale(0.6);
      box-shadow: 0 0 0 0 rgb(0, 0, 0, 0);
    }
  }
`;
