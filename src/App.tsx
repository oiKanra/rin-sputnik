import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import AboutPage from './pages/AboutPage';
import ServicePage from './pages/ServicePage';
import ContactsPage from './pages/ContactsPage';

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/oborudovanie" element={<Layout><CatalogPage /></Layout>} />
        <Route path="/oborudovanie/:slug" element={<Layout><ProductPage /></Layout>} />
        <Route path="/o-kompanii" element={<Layout><AboutPage /></Layout>} />
        <Route path="/servis" element={<Layout><ServicePage /></Layout>} />
        <Route path="/kontakty" element={<Layout><ContactsPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}
