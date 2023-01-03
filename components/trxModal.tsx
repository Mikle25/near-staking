import { Modal, Success, Text, Link } from '@lidofinance/lido-ui';
import { useEffect, useState } from 'react';
import Router, { useRouter } from 'next/router';
import { ModalContent, ModalRespStatus } from './form/FormStyles';
import useExplorerNear from 'hooks/useExplorerNear';

const TrxModal = (): JSX.Element => {
  const [isOpen, setOpen] = useState(false);
  const [link, setLink] = useState('');
  const { generateLink } = useExplorerNear();
  const router = useRouter();

  useEffect(() => {
    const hash = router.query.transactionHashes;

    if (hash) {
      setOpen(true);
      setLink(generateLink(`transactions/${hash}`));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Modal
      open={isOpen}
      onClose={() => {
        setOpen(false);
        Router.push('');
      }}
    >
      <ModalContent>
        <ModalRespStatus>
          <Success color={'green'} />
          <Text>Success!</Text>
          <Link href={link} target="_blank" rel="noreferrer">
            Transaction in Explorer
          </Link>
        </ModalRespStatus>
      </ModalContent>
    </Modal>
  );
};

export default TrxModal;
