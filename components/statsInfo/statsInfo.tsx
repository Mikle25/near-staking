import { Block, DataTable, DataTableRow, Link } from '@lidofinance/lido-ui';
import { FC, useMemo } from 'react';
import { formatWithCommas, toPercentage } from '../../utils/helpers';
import { useStats } from '../../providers/stats';
import { SymbolChain } from '../../config/symbolChain';
import Section from 'components/section/section';
import useExplorerNear from '../../hooks/useExplorerNear';
import { useConnection } from '../../providers';

const StatsInfo: FC = () => {
  const { contractId } = useConnection();
  const { stats, loading } = useStats();
  const { generateLink } = useExplorerNear();

  const explorerContractInfo = useMemo(() => {
    return generateLink(`/accounts/${contractId}`);
  }, [contractId, generateLink]);

  return (
    <Section
      title="Lido Statistics"
      headerDecorator={
        <Link href={explorerContractInfo}>View on Block Explorer</Link>
      }
    >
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
    </Section>
  );
};

export default StatsInfo;
