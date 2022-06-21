import { useFormik, FormikConfig, FormikValues } from 'formik';
import * as yup from 'yup';
import { formatNearToYoctoNEAR, formatYoctoNEARtoNear } from 'utils/helpers';

interface IUseInpu extends FormikConfig<FormikValues> {
  balance: string;
  walletConnected: boolean;
}

export const useInput = (props: IUseInpu): FormikValues => {
  const { balance, walletConnected } = props;

  const validationSchema = yup.object().shape({
    amount: yup
      .string()
      .test(
        'walletConnected',
        'Please connect your wallet',
        () => walletConnected,
      )
      .required('Amount is required')
      .test('isNumber', 'Amount must be a number', (amount) =>
        /^\d+(\.\d{1,10})?$/gi.test(String(amount)),
      )
      .test(
        'maxAmount',
        `Amount should be ${formatYoctoNEARtoNear(balance)}`,
        (amount) => Number(formatNearToYoctoNEAR(amount)) <= +balance,
      )
      .test(
        'notNegative',
        'Amount must not be negative',
        (amount) => Number(amount) >= 0,
      )
      .test(
        'isZero',
        'Amount must not be equal zero',
        (amount) => !!Number(amount),
      ),
  });

  return useFormik({
    validationSchema,
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: true,
    enableReinitialize: true,
    ...props,
  });
};
