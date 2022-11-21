import { FC } from 'react';
import { GetServerSideProps } from 'next';
// import { Block } from '@lidofinance/lido-ui';
import Head from 'next/head';
import Layout from 'components/layout';
import Faq from 'components/faq';
import { FAQItem, getFaqList } from 'lib/faqList';
// import Wallet from '../components/wallet';
// import Switch from '../components/switch';
// import { FormStake, FormUnstake } from '../components/form';
// import { useAccount } from '../providers/account';
import StatsInfo from '../components/statsInfo';
import WrapperForm from '../components/wrapperFormAndWalletCard';

interface HomeProps {
  faqList: FAQItem[];
}

const Home: FC<HomeProps> = ({ faqList }) => (
  <Layout title="Stake Near" subtitle="Develop Lido Apps without hassle">
    <Head>
      <title>Stake | Lido</title>
    </Head>

    <WrapperForm />

    {/*<Switch*/}
    {/*  checked={isChecked}*/}
    {/*  onChecked={handleChange}*/}
    {/*  options={['STAKE', 'UNSTAKE']}*/}
    {/*/>*/}

    {/*<Wallet />*/}

    {/*<Block>*/}
    {/*  {isChecked === 'STAKE' ? (*/}
    {/*    <FormStake*/}
    {/*      connected={connected}*/}
    {/*      // connect={connectWallet}*/}
    {/*      balance={balanceNear}*/}
    {/*    />*/}
    {/*  ) : (*/}
    {/*    <FormUnstake*/}
    {/*      connected={connected}*/}
    {/*      // connect={connectWallet}*/}
    {/*      balance={balanceStNear}*/}
    {/*    />*/}
    {/*  )}*/}
    {/*</Block>*/}

    <StatsInfo />

    <Faq faqList={faqList} />
  </Layout>
);

export default Home;

const faqList = getFaqList([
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
]);

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  // list of .md files from /faq/

  return { props: { faqList: await faqList } };
};
