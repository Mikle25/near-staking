import { formatYoctoNEARtoNear } from 'utils/helpers';
import { IFormatToken } from './type';

const FormatToken: IFormatToken = (props) => {
  const { balance, symbol, ...rest } = props;

  return (
    <span {...rest}>
      {formatYoctoNEARtoNear(balance)}&nbsp;{symbol}
    </span>
  );
};

export default FormatToken;
