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
    isInvestor,
  } = props;
  const { isRate, accStorageInfo } = useExchangeRate(typeForm);

  const exchange = useMemo(() => {
    switch (typeForm) {
      case 'stake':
        return +amount * isRate - storagePrice;
      case 'unstake':
        if (typeUnstake === TYPE_UNSTAKE.instant) {
          return +amount === Number(balance)
            ? +amount * isRate +
                Number(accStorageInfo.accStoragePrice) -
                +amount * isRate * accStorageInfo.instantPercent
            : +amount * isRate -
                +amount * isRate * accStorageInfo.instantPercent;
        } else if (typeUnstake === TYPE_UNSTAKE.delayed && isInvestor) {
          return +amount * isRate;
        } else {
          return +amount === Number(balance)
            ? +amount * isRate + Number(accStorageInfo.accStoragePrice)
            : +amount * isRate;
        }
      default:
        return 0;
    }
  }, [
    accStorageInfo.accStoragePrice,
    accStorageInfo.instantPercent,
    amount,
    balance,
    isInvestor,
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
