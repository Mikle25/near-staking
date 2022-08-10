import { DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { SymbolChain } from '../../config/symbolChain';
import type { FormInfoProps } from './types';
import { toPrecision } from 'utils/helpers';
import { useMemo } from 'react';
import useExchangeRate from '../../hooks/useExchangeRate';

const FormInfo: FormInfoProps = (props) => {
  const { amount, symbol, typeForm } = props;
  const { isRate } = useExchangeRate();

  const exchange = useMemo(() => {
    switch (typeForm) {
      case 'stake':
        return amount / isRate;
      case 'unstake':
        return amount * isRate;
      default:
        return 0;
    }
  }, [amount, isRate, typeForm]);

  return (
    <DataTable>
      <DataTableRow title="You will receive">
        &#8776; {toPrecision(exchange) || '0.0'} {symbol}
      </DataTableRow>
      <DataTableRow title="Exchange rate">
        1 {SymbolChain.EX_NEAR} &#8776; {toPrecision(isRate)} {SymbolChain.NEAR}
      </DataTableRow>
      {/*<DataTableRow title="Transaction cost">*/}
      {/*  &#8776; 0.005 Near*/}
      {/*</DataTableRow>*/}
      <DataTableRow title="Staking rewards fee">10%</DataTableRow>
    </DataTable>
  );
};

export default FormInfo;
