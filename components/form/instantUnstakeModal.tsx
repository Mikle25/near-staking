import { FC, useState, ReactNode } from 'react';
import {
  Button,
  Loader,
  Modal,
  Success,
  Error,
  Text,
  Link,
} from '@lidofinance/lido-ui';
import { useAccount } from '../../providers/account';
import {
  FieldAmount,
  ModalContent,
  ModalContentBlock,
  ModalRespStatus,
} from './FormStyles';
import useExplorerNear from '../../hooks/useExplorerNear';
import TokenIcon from '../tokenIcon';
import iconNear from '../../assets/icons/near.svg';
import { SymbolChain } from 'config/symbolChain';
import { ERRORS } from '../../utils';
import useContractMethods from '../../hooks/useContractMethods';
import { formatDecimals } from '../../utils/helpers';

type InstantUnstakeProps = {
  amount: string;
  handleReset: () => void;
};

const InstantUnstakeModal: FC<InstantUnstakeProps> = ({
  amount,
  handleReset,
}) => {
  const [isOpen, setOpen] = useState(false);
  const [requestStatus, setRequestStatus] = useState<ReactNode>(null);
  const [isLoading, setLoading] = useState(false);
  const { checkEpochSynchronized, accStats } = useAccount();
  const { generateLink } = useExplorerNear();
  const { functionCall } = useContractMethods();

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

      const respTrx = await functionCall({
        methodName: 'instant_withdraw',
        value: amount,
      });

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
    }
  };

  return (
    <>
      <Button type="submit" onClick={() => setOpen(true)} fullwidth>
        Submit
      </Button>
      <Modal
        title="Instant Unstake"
        open={isOpen}
        onClose={() => (isLoading ? null : handleClose())}
      >
        {!requestStatus ? (
          <ModalContent>
            <ModalContentBlock>
              <Text size="sm">Fee: 0.3%</Text>
              <Text size="sm">The funds will be unlocked right away.</Text>
            </ModalContentBlock>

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

export default InstantUnstakeModal;
