import 'bootstrap/dist/css/bootstrap.min.css';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';
import "../styles/globals.css";

import type { AppProps } from 'next/app';
import { CommentProvider } from '../context/CommentContext';

import Head from 'next/head';

<Head>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
</Head>

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <CommentProvider>
      <Component {...pageProps} />
    </CommentProvider>
  );
}

export default MyApp;
