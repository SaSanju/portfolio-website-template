import Head from 'next/head';
import About from '../components/About/About';
import Credentials from '../components/Credentials/Credentials';
import Experience from '../components/Experience/Experience';
import Hero from '../components/Hero/Hero';
import LogosStrip from '../components/LogosStrip/LogosStrip';
import Metrics from '../components/Metrics/Metrics';
import Projects from '../components/Projects/Projects';
import Stack from '../components/Stack/Stack';
import { profile } from '../data/profile';
import { Layout } from '../layout/Layout';

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>{`${profile.name} — ${profile.roleLineOne} | ${profile.roleLineTwo}`}</title>
      </Head>
      <Hero />
      <LogosStrip />
      <Metrics />
      <About />
      <Experience />
      <Projects />
      <Stack />
      <Credentials />
    </Layout>
  );
}
