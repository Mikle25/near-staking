import styled from 'styled-components';
import { Button, Accordion as LidoAccordion } from '@lidofinance/lido-ui';

interface WalletStylesProps {
  direction?: 'column' | 'row';
  align?: 'center' | 'start';
}

export const WalletDirection = styled.div<WalletStylesProps>`
  display: flex;
  flex-direction: ${({ direction }) => direction ?? 'row'};
  align-items: ${({ align }) => align ?? 'start'};
`;

export const WalletBtn = styled(Button)`
  min-width: 70px;
  padding: 10px 20px;
  outline: none;
`;

export const Accordion = styled(LidoAccordion)`
  background: rgba(0, 0, 0, 0.1);

  & div {
    color: white;
  }
`;

export const AccordionItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;

  &:last-child {
    margin-bottom: 0;
  }
`;

export const AccordionWrapper = styled.div`
  width: 100%;
`;
