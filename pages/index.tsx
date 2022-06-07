import { FC, useState } from 'react';
import { GetServerSideProps } from 'next';
import { Block, Link } from '@lidofinance/lido-ui';
import Head from 'next/head';
import Section from 'components/section';
import Layout from 'components/layout';
import Faq from 'components/faq';
import { FAQItem, getFaqList } from 'lib/faqList';
import Wallet from '../components/wallet';
import Switch from '../components/switch';
import { FormStake, FormUnstake } from '../components/form';
import { useConnection } from '../providers';
import { useWallet } from '../providers/wallet';
import StatsInfo from '../components/statsInfo';

interface HomeProps {
  faqList: FAQItem[];
}

const Home: FC<HomeProps> = ({ faqList }) => {
  const { connectWallet } = useConnection();
  const { connected, balance, balanceStNear } = useWallet();
  const [isUnstakeTabChecked, setUnstakeTabChecked] = useState(false);

  return (
    <Layout title="Stake Near" subtitle="Develop Lido Apps without hassle">
      <Head>
        <title>Stake | Lido</title>
      </Head>

      <Switch
        checked={isUnstakeTabChecked}
        onClick={() => setUnstakeTabChecked(!isUnstakeTabChecked)}
        checkedLabel="Stake"
        uncheckedLabel="Unstake"
      />

      <Wallet />

      <Block>
        {isUnstakeTabChecked ? (
          <FormUnstake
            connected={connected}
            connect={connectWallet}
            balance={balanceStNear}
          />
        ) : (
          <FormStake
            connected={connected}
            connect={connectWallet}
            balance={balance}
          />
        )}
      </Block>

      <Section
        title="Lido statistic"
        headerDecorator={<Link href="#">Link</Link>}
      >
        <StatsInfo />
      </Section>

      <Faq faqList={faqList} />
    </Layout>
  );
};

export default Home;

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  // list of .md files from /faq/
  const fileList = [
    'what-is-lido-for-near',
    'how-does-lido-work',
    'what-is-liquid-staking',
    'what-is-bnear',
    'which-wallets-do-you-support',
    'how-can-i-calculate-my-earnings',
    'how-will-i-receive-rewards',
    'how-do-i-unstake-my-bnear',
    'how-long-will-it-take-to-unstake-bnear',
    'how-is-lido-secure',
    'what-are-the-risks-of-staking-whit-lido',
    'is-there-a-fee-applied-by-lido',
  ];
  const faqList = await getFaqList(fileList);

  return { props: { faqList } };
};
