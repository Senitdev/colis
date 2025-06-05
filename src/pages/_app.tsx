import Layout from "@/component/layout";
import RootLayout from "@/component/layout";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
type NextPageWithLayout = AppProps['Component'] & {
  getLayout?: (page: React.ReactElement) => React.ReactNode
}

export default function App({ Component, pageProps }: AppProps) {
   const PageComponent=Component as NextPageWithLayout;
  const getLayout = PageComponent.getLayout || ((page) => <Layout>{page}</Layout>)
  return getLayout(<PageComponent {...pageProps} />);
}
