import { DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { SymbolChain } from '../../config/symbolChain';
import type { FormInfoProps } from './types';
import React, { useMemo } from 'react';
import useExchangeRate from '../../hooks/useExchangeRate';
import { formatDecimals } from 'utils/helpers';
import { TYPE_UNSTAKE } from './formUnstake';

const FormInfo: FormInfoProps = (props) => {
  const {
    amount,
    symbol,
    typeForm,
    storagePrice = 0,
    children,
    typeUnstake,
    balance,
    accStoragePrice,
  } = props;
  const { isRate } = useExchangeRate(typeForm);
  // const { functionView } = useContractMethods();

  // useEffect(() => {
  //   (async () => {
  //     const fullInfo: IFullStats = await functionView('get_full');
  //
  //     console.log(fullInfo);
  //   })();
  // }, []);

  const exchange = useMemo(() => {
    switch (typeForm) {
      case 'stake':
        return +amount * isRate - storagePrice;
      case 'unstake':
        if (typeUnstake === TYPE_UNSTAKE.instant) {
          return +amount === Number(balance)
            ? +amount * isRate +
                Number(accStoragePrice) -
                +amount * isRate * 0.003
            : +amount * isRate - +amount * isRate * 0.003;
        } else {
          return +amount === Number(balance)
            ? +amount * isRate + Number(accStoragePrice)
            : +amount * isRate;
        }
      default:
        return 0;
    }
  }, [
    accStoragePrice,
    amount,
    balance,
    isRate,
    storagePrice,
    typeForm,
    typeUnstake,
  ]);

  return (
    <DataTable>
      <DataTableRow title="You will receive">
        {`= ${formatDecimals(exchange) || '0.0'} ${symbol}`}
      </DataTableRow>
      {typeForm === 'stake' ? (
        <DataTableRow title="Exchange rate">
          {`1 ${SymbolChain.NEAR} = ${formatDecimals(isRate)} ${
            SymbolChain.EX_NEAR
          }`}
        </DataTableRow>
      ) : (
        <DataTableRow title="Exchange rate">
          {`1 ${SymbolChain.EX_NEAR} = ${formatDecimals(isRate)} ${
            SymbolChain.NEAR
          }`}
        </DataTableRow>
      )}

      {typeUnstake === TYPE_UNSTAKE.instant && (
        <DataTableRow title="Instant unstake fee">0.3%</DataTableRow>
      )}

      {children}
    </DataTable>
  );
};

export default FormInfo;
