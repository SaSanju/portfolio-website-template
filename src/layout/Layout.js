import React from 'react';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import Preloader from '../components/Preloader/Preloader';
import { MainContent, PageShell } from './LayoutStyles';

export const Layout = ({ children }) => {
  return (
    <PageShell>
      <Preloader />
      <Navbar />
      <MainContent>{children}</MainContent>
      <Footer />
    </PageShell>
  );
};
