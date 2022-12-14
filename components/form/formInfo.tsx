import { DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { SymbolChain } from '../../config/symbolChain';
import type { FormInfoProps } from './types';
import { useMemo } from 'react';
import useExchangeRate from '../../hooks/useExchangeRate';
import { formatDecimals } from 'utils/helpers';

const FormInfo: FormInfoProps = (props) => {
  const { amount, symbol, typeForm, isAccountRegistered, storagePrice } = props;
  const { isRate } = useExchangeRate(typeForm);

  const exchange = useMemo(() => {
    switch (typeForm) {
      case 'stake':
        if (!isAccountRegistered) {
          return +amount * isRate - Number(storagePrice);
        }
        return +amount * isRate;
      case 'unstake':
        return +amount * isRate;
      default:
        return 0;
    }
  }, [amount, isAccountRegistered, isRate, storagePrice, typeForm]);

  return (
    <DataTable>
      <DataTableRow title="You will receive">
        = {formatDecimals(exchange) || '0.0'} {symbol}
      </DataTableRow>
      {typeForm === 'stake' ? (
        <DataTableRow title="Exchange rate">
          1 {SymbolChain.NEAR} = {formatDecimals(isRate)} {SymbolChain.EX_NEAR}
        </DataTableRow>
      ) : (
        <DataTableRow title="Exchange rate">
          1 {SymbolChain.EX_NEAR} = {formatDecimals(isRate)} {SymbolChain.NEAR}
        </DataTableRow>
      )}

      {/*<DataTableRow title="Transaction cost">*/}
      {/*  &#8776; 0.005 Near*/}
      {/*</DataTableRow>*/}
      <DataTableRow title="Staking rewards fee">10%</DataTableRow>
    </DataTable>
  );
};

export default FormInfo;
