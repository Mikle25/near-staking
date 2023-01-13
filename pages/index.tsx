import { FC } from 'react';
import { GetServerSideProps } from 'next';
import Head from 'next/head';
import Layout from 'components/layout';
import Faq from 'components/faq';
import { FAQItem, getFaqList } from 'lib/faqList';
import StatsInfo from '../components/statsInfo';
import WrapperForm from '../components/wrapperFormAndWalletCard';

interface HomeProps {
  faqList: FAQItem[];
}

const Home: FC<HomeProps> = ({ faqList }) => (
  <Layout
    title="Stake Near"
    subtitle="Stake Near and receive stNear while staking."
  >
    <Head>
      <title>Stake | Lido</title>
    </Head>

    <WrapperForm />

    <StatsInfo />

    <Faq faqList={faqList} />
  </Layout>
);

export default Home;

const faqList = getFaqList([
  'what-is-lido-for-near',
  'how-does-lido-work',
  'what-is-liquid-staking',
  'what-is-stnear',
  'which-wallets-do-you-support',
  'how-can-i-calculate-my-earnings',
  'how-will-i-receive-rewards',
  'how-do-i-unstake-my-near',
  'how-is-lido-secure',
  'what-are-the-risks-of-staking-whit-lido',
  'is-there-a-fee-applied-by-lido',
]);

export const getServerSideProps: GetServerSideProps<HomeProps> = async () => {
  // list of .md files from /faq/

  return { props: { faqList: await faqList } };
};
