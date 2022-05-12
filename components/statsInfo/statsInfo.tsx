import { Block, DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { FC, useMemo } from 'react';
import { toPercentage } from '../../utils/helpers';
import { Stats, useStats } from '../../providers/stats';

const list = [
  { key: 'apr', title: 'Annual percentage rate' },
  { key: 'total_staked', title: 'Total staked with Lido' },
  { key: 'tx_coast', title: 'Stakers' },
  { key: 'market_cap', title: 'bNEAR market cap' },
];

const StatsInfo: FC = () => {
  const s = useStats();

  const stats: Stats = {
    apr: '7',
    total_staked: '30000454.21935528',
    delegators: 1,
    market_cap: '1000',
    exchange_rate: '4.23',
    tx_coast: '1.23',
    rewards_fee: '0.01',
    price: '12.72',
  };

  //Refactor
  const statistic = useMemo(() => {
    const format = (item: string) => {
      switch (item) {
        case 'apr':
          return (
            <span style={{ color: 'green' }}>{toPercentage(stats[item])}</span>
          );
        default:
          return stats[item];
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
    <Block>
      <DataTable>
        {statistic.map((elem) => (
          <DataTableRow key={elem.key} title={elem.title} loading={s.loading}>
            {elem.value}
          </DataTableRow>
        ))}
      </DataTable>
    </Block>
  );
};

export default StatsInfo;
