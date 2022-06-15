import { DataTable, DataTableRow } from '@lidofinance/lido-ui';
import { SYMBOL_EX_NEAR, SYMBOL_NEAR } from '../../config/symbolChain';
import { TFormInfo } from './types';

const FormInfo: TFormInfo = (props) => {
  const { exchange, symbol } = props;

  return (
    <DataTable>
      <DataTableRow title="You will receive">
        &#8776; {exchange || '0.0'} {symbol}
      </DataTableRow>
      <DataTableRow title="Exchange rate">
        1 {SYMBOL_EX_NEAR} &#8776; 1 {SYMBOL_NEAR}
      </DataTableRow>
      {/*<DataTableRow title="Transaction cost">*/}
      {/*  &#8776; 0.005 Near*/}
      {/*</DataTableRow>*/}
      <DataTableRow title="Staking rewards fee">10%</DataTableRow>
    </DataTable>
  );
};

export default FormInfo;
