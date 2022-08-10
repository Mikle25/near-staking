import { Block, DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { FC } from 'react';
import { formatWithCommas, toPercentage } from '../../utils/helpers';
import { useStats } from '../../providers/stats';
import { SymbolChain } from '../../config/symbolChain';

const StatsInfo: FC = () => {
  const { stats, loading } = useStats();

  return (
    <Block>
      <DataTable>
        <DataTableRow
          title="Annual percentage rate"
          loading={loading}
          highlight={true}
        >
          {toPercentage(stats.apr)}
        </DataTableRow>

        <DataTableRow title="Total staked with Lido" loading={loading}>
          {formatWithCommas(stats.total_staked)} {SymbolChain.NEAR}
        </DataTableRow>

        <DataTableRow title="Stakers" loading={loading}>
          {formatWithCommas(stats.tx_coast)}
        </DataTableRow>

        <DataTableRow title="stNear market cap" loading={loading}>
          ${formatWithCommas(stats.market_cap)}
        </DataTableRow>
      </DataTable>
    </Block>
  );
};

export default StatsInfo;
