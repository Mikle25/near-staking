import React, { FC, ReactNode, useState } from 'react';
import {
  Button,
  Error,
  Link,
  Loader,
  // Modal,
  Success,
  Text,
} from '@lidofinance/lido-ui';
import {
  FieldAmount,
  ModalContent,
  ModalContentBlock,
  ModalRespStatus,
  Modal,
} from './FormStyles';
import { formatDecimals } from '../../utils/helpers';
import TokenIcon from '../tokenIcon';
import iconNear from '../../assets/icons/near.svg';
import { SymbolChain } from '../../config/symbolChain';
import useExplorerNear from '../../hooks/useExplorerNear';
import { useAccount } from '../../providers/account';
import { FinalExecutionOutcome } from 'near-api-js/lib/providers';
import { ERRORS } from 'utils';
import { useInvestments } from 'providers/investments';

type TUnstakeProps = {
  title: string;
  amount: string;
  info: ReactNode;
  open: boolean;
  setOpen: (arg: boolean) => void;
  submit: (amount: string) => Promise<FinalExecutionOutcome | undefined>;
  handleReset: () => void;
};

const UnstakeModal: FC<TUnstakeProps> = ({
  info,
  amount,
  title,
  open,
  setOpen,
  submit,
  handleReset,
}) => {
  const [requestStatus, setRequestStatus] = useState<ReactNode>(null);
  const [isLoading, setLoading] = useState(false);
  const { generateLink } = useExplorerNear();
  const { accStats, checkEpochSynchronized } = useAccount();
  const { statsInvestor } = useInvestments();

  const handleClose = () => {
    setOpen(false);
    setRequestStatus(null);
    setLoading(false);
    handleReset();
  };

  const sendInstantUnstake = async () => {
    const checkEpoch = await checkEpochSynchronized(
      ERRORS.epochSynchronizedTrx,
    );
    if (!checkEpoch) return;

    try {
      setLoading(true);
      setRequestStatus(
        <ModalRespStatus>
          <Loader size="large" />

          <Text>Processing</Text>

          <Text size="sm">
            You are now withdrawing {formatDecimals(amount)} {SymbolChain.NEAR}
          </Text>
        </ModalRespStatus>,
      );

      const respTrx = await submit(amount);

      const hash = respTrx?.transaction.hash;

      if (hash) {
        const link = generateLink(`transactions/${hash}`);

        setRequestStatus(
          <ModalRespStatus>
            <Success color={'green'} />
            <Text>Success!</Text>
            <Link href={link} target="_blank" rel="noreferrer">
              Transaction in Explorer
            </Link>
          </ModalRespStatus>,
        );
      } else {
        setRequestStatus(
          <ModalRespStatus>
            <Error color={'red'} />
            <Text>Error!</Text>
          </ModalRespStatus>,
        );
      }
    } finally {
      setLoading(false);
      accStats();
      statsInvestor();
    }
  };

  return (
    <>
      <Modal
        title={title}
        open={open}
        onClose={() => (isLoading ? null : handleClose())}
      >
        {!requestStatus ? (
          <ModalContent>
            <ModalContentBlock>{info}</ModalContentBlock>

            <FieldAmount>
              <Text size="md">Unstake: {formatDecimals(amount)}</Text>
              <TokenIcon icon={iconNear} />
            </FieldAmount>

            <Text size="sm">Slippage: 1%</Text>

            <Button onClick={sendInstantUnstake}>Confirm</Button>
          </ModalContent>
        ) : (
          <ModalContent justifyContent="center">{requestStatus}</ModalContent>
        )}
      </Modal>
    </>
  );
};

export default UnstakeModal;
