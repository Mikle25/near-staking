import { toast } from 'react-toastify';

export const ERRORS = {
  epochSynchronizedTrx:
    'The transaction cannot be performed right now due to the epoch changing process. Please try again in a few minutes.',
  // epochSynchronized: 'Epoch should be in synchronized state.',
};

const typeError = ['panic_msg'];

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const handleError = (e: unknown) => {
  const error = e as string;

  const findTypeError = typeError.find((e) => {
    return error.toString().includes(e);
  });

  if (findTypeError) {
    const reg = new RegExp(`${findTypeError}: "[^"]*"`, 'g');
    const result: Array<string> | null = error.toString().match(reg);

    if (result !== null) {
      const parsError = result
        .toString()
        .replace(`${findTypeError}: `, '')
        .replace(/"/g, '');
      toast.error(parsError);
      console.error(error);
    }
  } else {
    console.error(error);
  }
};
