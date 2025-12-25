import type { AppProps } from 'next/app';
import Head from 'next/head';
import '../styles/globals.css';

/**
 * Custom App to include global styles and metadata.
 */
export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Edoardo Bambini · AI‑Focused Full‑Stack Engineer</title>
        <meta
          name="description"
          content="Portfolio of Edoardo Bambini – AI-focused full-stack engineer, product builder, and founder building production-ready AI applications and platforms."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}