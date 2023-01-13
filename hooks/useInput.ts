import { useFormik, FormikConfig, FormikValues } from 'formik';
import * as yup from 'yup';

interface UseInputProps extends FormikConfig<FormikValues> {
  balance: string | number;
  walletConnected: boolean;
  checked?: boolean;
  validator?: string;
  schema: yup.StringSchema;
}

export const useInput = (props: UseInputProps): FormikValues => {
  const { balance, walletConnected, checked, validator, schema } = props;

  const validationSchema = yup.object().shape({
    amount: yup
      .string()
      .test(
        'walletConnected',
        'Please connect your wallet',
        () => walletConnected,
      )
      .test('checkedValidator', 'Please select a validator', () =>
        checked ? !!validator : true,
      )
      .required('Amount is required')
      .test('number', 'Amount must be a number', (amount) =>
        isFinite(Number(amount)),
      )
      .test(
        'notNegative',
        'Amount must be positive',
        (amount) => Number(amount) >= 0,
      )
      .test(
        'isZero',
        'Amount must be greater than zero',
        (amount) => !!Number(amount),
      )
      .test('decimal', 'Amount must not exceed 24 decimals', (amount) => {
        return /^(\d*\.)?\d{1,24}$/.test(String(amount));
      })
      .concat(schema)
      .test(
        'max',
        `Amount must be less than or equal: ${balance}`,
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
