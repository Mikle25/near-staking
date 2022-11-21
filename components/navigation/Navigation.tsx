import { Stake } from '@lidofinance/lido-ui';
// import { ReactComponent as DefiIcon } from 'assets/icons/defi.svg';
import { useRouter } from 'next/router';
import NextLink from 'next/link';
import { FC } from 'react';
import { DesktopNav, NavLink } from './NavigationStyles';

const getRoutes = () => {
  return [
    {
      name: 'Stake',
      path: '/',
      icon: <Stake />,
    },
    // {
    //   name: 'Invest',
    //   path: '/invest',
    //   icon: <DefiIcon />,
    // },
  ];
};

const Navigation: FC = () => {
  const router = useRouter();

  return (
    <DesktopNav>
      {getRoutes().map(({ name, path, icon }) => (
        <NextLink key={path} href={path}>
          <NavLink active={router.pathname === path}>
            {icon}
            <span>{name}</span>
          </NavLink>
        </NextLink>
      ))}
    </DesktopNav>
  );
};

export default Navigation;
