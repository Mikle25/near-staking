import { useFormik, FormikConfig, FormikValues } from 'formik';
import * as yup from 'yup';

interface UseInputProps extends FormikConfig<FormikValues> {
  balance: string | number;
  walletConnected: boolean;
  checked?: boolean;
  validator?: string;
  fund?: string | number;
}

export const useInput = (props: UseInputProps): FormikValues => {
  const { balance, walletConnected, checked, validator, fund } = props;

  const validationSchema = yup.object().shape({
    amount: yup
      .number()
      .test(
        'walletConnected',
        'Please connect your wallet',
        () => walletConnected,
      )
      .test('checkedValidator', 'Please select a validator', () =>
        !checked ? !!validator : true,
      )
      .required('Amount is required')
      .typeError('Amount must be a number')
      .test(
        'notNegative',
        'Amount must not be negative',
        (amount) => Number(amount) >= 0,
      )
      .test(
        'isZero',
        'Amount must not be equal zero',
        (amount) => !!Number(amount),
      )
      .min(0.0001, `Amount should be 0.0001`)
      .test('fund', `Amount shouldn't be more than fund: ${fund}`, (amount) => {
        if (!fund) return true;
        return Number(amount) <= Number(fund);
      })
      .test(
        'maxAmount',
        `Amount must not exceed: ${balance}`,
        (amount) => Number(amount) <= Number(balance),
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
