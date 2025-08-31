import { NextPage } from 'next';
import Head from 'next/head';
import Header from '../components/Header';
import Hero from '../components/Hero';
import FeaturedProducts from '../components/FeaturedProducts';
import TrustElements from '../components/TrustElements';
import Footer from '../components/Footer';

const HomePage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Dosaaguas - Premium Water Filtration Solutions</title>
        <meta name="description" content="Leading provider of premium water filtration and purification systems. Clean, safe, pure water for your home and business." />
        <meta name="keywords" content="water filtration, water purification, clean water, water filters, dosaaguas" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Dosaaguas - Premium Water Filtration Solutions" />
        <meta property="og:description" content="Leading provider of premium water filtration and purification systems." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://dosaaguas.com" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://dosaaguas.com" />
      </Head>

      <Header />
      
      <main className="min-h-screen">
        <Hero />
        <FeaturedProducts />
        <TrustElements />
      </main>

      <Footer />
    </>
  );
};

export default HomePage;
