import { FC } from 'react';
import Layout from '../components/layout';
import Head from 'next/head';

const Defi: FC = () => {
  return (
    <>
      <Head>
        <title>Defi | Lido</title>
      </Head>
      <Layout title="Defi">Defi info</Layout>
    </>
  );
};

export default Defi;
