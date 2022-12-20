import { useFormik, FormikConfig, FormikValues } from 'formik';
import * as yup from 'yup';

interface UseInputProps extends FormikConfig<FormikValues> {
  schema: yup.AnySchema;
}

export const useInput = (props: UseInputProps): FormikValues => {
  const { schema } = props;

  const validationSchema = schema;

  return useFormik({
    validationSchema,
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: true,
    enableReinitialize: true,
    ...props,
  });
};
