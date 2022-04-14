import { FC, useState } from 'react';
import { GetServerSideProps } from 'next';
import { Block, Link, DataTable, DataTableRow } from '@lidofinance/lido-ui';
import Head from 'next/head';
import Section from 'components/section';
import Layout from 'components/layout';
import Faq from 'components/faq';
import { FAQItem, getFaqList } from 'lib/faqList';
import Wallet from '../components/wallet';
import Switch from '../components/Switch';
import { FormStake, FormUnstake } from '../components/form';
import { useConnection } from '../providers';
import { useWallet } from '../providers/wallet';

interface HomeProps {
  faqList: FAQItem[];
  s: Array<{
    AnnualPercentageRate: string;
    TotalStakedWithLido: string;
    Stakers: string;
    bNearMarketCap: string;
    id: string;
  }>;
}

const Home: FC<HomeProps> = ({ faqList, s }) => {
  const { connectWallet } = useConnection();
  const { connected, balance } = useWallet();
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
          <FormUnstake connected={connected} connect={connectWallet} />
        ) : (
          <FormStake
            connected={connected}
            connect={connectWallet}
            balance={balance}
          />
        )}

        <DataTable>
          <DataTableRow title="You will receive">0</DataTableRow>
          <DataTableRow title="Exchange rate">0</DataTableRow>
          <DataTableRow title="Transaction cost">0</DataTableRow>
          <DataTableRow title="Staking rewards fee">10%</DataTableRow>
        </DataTable>
      </Block>

      <Section
        title="Lido statistic"
        headerDecorator={<Link href="#">Link</Link>}
      >
        <Block>
          <DataTable>
            <DataTableRow
              title="Annual percentage rate
"
            >
              {s[0].AnnualPercentageRate}
            </DataTableRow>
            <DataTableRow title="Total staked with Lido">
              {s[0].TotalStakedWithLido}
            </DataTableRow>
            <DataTableRow title="Stakers">{s[0].Stakers}</DataTableRow>
            <DataTableRow title="bNEAR market cap">
              {s[0].bNearMarketCap}
            </DataTableRow>
          </DataTable>
        </Block>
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

  // Mock api
  const stats = await fetch(
    'https://624c0f2744505084bc58b03c.mockapi.io/metrics',
  );
  const s = await stats.json();

  return { props: { faqList, s } };
};
