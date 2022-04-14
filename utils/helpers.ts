import { utils } from 'near-api-js';

const formatYoctoNEARtoNear = (value = '0'): string => {
  if (!value) return '0';
  return String(Number(utils.format.formatNearAmount(value)).toFixed(4));
};

const formatNearToYoctoNEAR = (value = '0'): string | null => {
  if (!value) return '0';
  return utils.format.parseNearAmount(value);
};

export { formatNearToYoctoNEAR, formatYoctoNEARtoNear };
