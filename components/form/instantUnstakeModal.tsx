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
import { ModalContent, ModalContentBlock, ModalRespStatus } from './FormStyles';
import useExplorerNear from '../../hooks/useExplorerNear';
import TokenIcon from '../tokenIcon';
import iconNear from '../../assets/icons/near.svg';
import { SymbolChain } from 'config/symbolChain';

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
  const { getInvestment } = useAccount();
  const { generateLink } = useExplorerNear();

  const handleClose = () => {
    setOpen(false);
    setRequestStatus(null);
    setLoading(false);
    handleReset();
  };

  const sendInstantUnstake = async () => {
    try {
      setLoading(true);
      setRequestStatus(
        <ModalRespStatus>
          <Loader size="large" />

          <Text>Processing</Text>

          <Text size="sm">
            You are now withdrawing {amount} {SymbolChain.NEAR}
          </Text>
        </ModalRespStatus>,
      );

      const respTxHash = await getInvestment(amount);

      if (respTxHash) {
        const link = generateLink(`transactions/${respTxHash}`);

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
    }
  };

  return (
    <>
      <Button onClick={() => setOpen(true)} fullwidth>
        Submit
      </Button>
      <Modal
        title="Liquid Unstake"
        open={isOpen}
        onClose={() => (isLoading ? null : handleClose())}
      >
        {!requestStatus ? (
          <ModalContent>
            <ModalContentBlock>
              <Text size="sm">Fee: 0.3%</Text>
              <Text size="sm">The funds will be unlocked right away.</Text>
            </ModalContentBlock>

            <div
              style={{
                display: 'flex',
                gap: '10px',
                padding: '10px 5px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              <Text size="md">Unstake: {amount}</Text>
              <TokenIcon icon={iconNear} />
            </div>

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
