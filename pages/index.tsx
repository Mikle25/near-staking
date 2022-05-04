import { FC, useMemo, useState } from 'react';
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
import getConfig from 'next/config';
import { toPercentage } from 'utils/helpers';

interface IObjectKeys {
  [key: string]: string | number;
}

interface Stats extends IObjectKeys {
  AnnualPercentageRate: number;
  TotalStakedWithLido: number;
  Stakers: number;
  bNearMarketCap: number;
  id: number;
}

interface HomeProps {
  faqList: FAQItem[];
  stats: Array<Stats>;
}

const list = [
  { key: 'AnnualPercentageRate', title: 'Annual percentage rate' },
  { key: 'TotalStakedWithLido', title: 'Total staked with Lido' },
  { key: 'Stakers', title: 'Stakers' },
  { key: 'bNearMarketCap', title: 'bNEAR market cap' },
];

const Home: FC<HomeProps> = ({ faqList, stats }) => {
  const { connectWallet } = useConnection();
  const { connected, balance } = useWallet();
  const [isUnstakeTabChecked, setUnstakeTabChecked] = useState(false);

  //Refactor
  const statistic = useMemo(() => {
    const format = (item: string) => {
      switch (item) {
        case 'AnnualPercentageRate':
          return (
            <span style={{ color: 'green' }}>
              {toPercentage(stats[0][item])}
            </span>
          );
        default:
          return stats[0][item];
      }
    };

    return list.map((elem) => ({
      key: elem.key,
      title: elem.title,
      value: format(elem.key),
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      </Block>

      <Section
        title="Lido statistic"
        headerDecorator={<Link href="#">Link</Link>}
      >
        <Block>
          <DataTable>
            {statistic.map((elem) => (
              <DataTableRow key={elem.key} title={elem.title}>
                {elem.value}
              </DataTableRow>
            ))}
          </DataTable>

          {/*<DataTable>*/}
          {/*  <DataTableRow title="Annual percentage rate">*/}
          {/*    {stats[0].AnnualPercentageRate}*/}
          {/*  </DataTableRow>*/}
          {/*  <DataTableRow title="Total staked with Lido">*/}
          {/*    {stats[0].TotalStakedWithLido}*/}
          {/*  </DataTableRow>*/}
          {/*  <DataTableRow title="Stakers">{stats[0].Stakers}</DataTableRow>*/}
          {/*  <DataTableRow title="bNEAR market cap">*/}
          {/*    {stats[0].bNearMarketCap}*/}
          {/*  </DataTableRow>*/}
          {/*</DataTable>*/}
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

  const { serverRuntimeConfig } = getConfig();
  const { apiStats } = serverRuntimeConfig;

  // Mock api
  const resp = await fetch(`${apiStats}/metrics`);
  const stats = await resp.json();

  return { props: { faqList, stats } };
};
