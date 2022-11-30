import { FC } from 'react';

import ModalProvider from './modals';
import ThemeProvider, { ThemeName } from './theme';
import { WalletConnectProvider } from './connect';
import AccountProvider from './account';
import { EnvConfig } from '../types';
import { StatisticProvider } from './stats';

type Props = {
  config: EnvConfig;
  cookiesAutoThemeScheme?: ThemeName;
  cookiesManualThemeScheme?: ThemeName;
};

const Providers: FC<Props> = ({
  cookiesAutoThemeScheme,
  cookiesManualThemeScheme,
  config,
  children,
}) => (
  <ThemeProvider
    cookiesAutoThemeScheme={cookiesAutoThemeScheme}
    cookiesManualThemeScheme={cookiesManualThemeScheme}
  >
    {/*{typeof window !== 'undefined' ? (*/}
    {/*  <WalletConnectProvider config={config}>*/}
    {/*    <StatisticProvider config={config}>*/}
    {/*      <AccountProvider>*/}
    {/*        <ModalProvider>{children}</ModalProvider>*/}
    {/*      </AccountProvider>*/}
    {/*    </StatisticProvider>*/}
    {/*  </WalletConnectProvider>*/}
    {/*) : (*/}
    {/*  <StatisticProvider config={config}>*/}
    {/*    <ModalProvider>{children}</ModalProvider>*/}
    {/*  </StatisticProvider>*/}
    {/*)}*/}

    <WalletConnectProvider config={config}>
      <StatisticProvider config={config}>
        <AccountProvider>
          <ModalProvider>{children}</ModalProvider>
        </AccountProvider>
      </StatisticProvider>
    </WalletConnectProvider>
  </ThemeProvider>
);

export default Providers;

export * from './modals';
export * from './theme';
export * from './connect';
