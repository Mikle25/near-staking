import { memo } from 'react';
import NextApp, { AppProps, AppContext } from 'next/app';
import Providers from 'providers';
import getConfig from 'next/config';
import { CustomAppProps } from 'types';
// import { withCsp } from 'utils/withCsp';
import { STORAGE_THEME_AUTO_KEY, STORAGE_THEME_MANUAL_KEY } from 'config';
import cookie from 'cookie';
import { Toastr } from 'components/toasts/toastContainer';
import TrxModal from 'components/trxModal';

const App = (props: AppProps): JSX.Element => {
  const { Component, pageProps } = props;

  return <Component {...pageProps} />;
};

const MemoApp = memo(App);

const AppWrapper = (props: CustomAppProps): JSX.Element => {
  const { config, ...rest } = props;

  return (
    <Providers
      config={config || {}}
      cookiesAutoThemeScheme={rest.pageProps.cookiesAutoThemeScheme}
      cookiesManualThemeScheme={rest.pageProps.cookiesManualThemeScheme}
    >
      <TrxModal />

      <Toastr
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick
        draggable={false}
      />
      <MemoApp {...rest} />
    </Providers>
  );
};

AppWrapper.getInitialProps = async (appContext: AppContext) => {
  const appProps = await NextApp.getInitialProps(appContext);
  const { publicRuntimeConfig } = getConfig();

  const cookies = cookie.parse(String(appContext?.ctx?.req?.headers?.cookie));

  appProps.pageProps.cookiesAutoThemeScheme = cookies[STORAGE_THEME_AUTO_KEY];
  appProps.pageProps.cookiesManualThemeScheme =
    cookies[STORAGE_THEME_MANUAL_KEY];

  return { ...appProps, config: publicRuntimeConfig };
};

// export default process.env.NODE_ENV === 'development'
//   ? AppWrapper
//   : withCsp(AppWrapper);
export default AppWrapper;
