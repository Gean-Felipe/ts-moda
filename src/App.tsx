import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { ProductDetailPage } from './pages/ProductDetailPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, search]);
  return null;
}

function NotFoundPage() {
  useEffect(() => {
    document.title = 'Página não encontrada | TS Moda Masculina e Feminina';
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
      <span className="text-[11px] uppercase tracking-[0.2em] text-[#C2A36E]">Erro 404</span>
      <h1 className="font-editorial text-4xl sm:text-5xl text-[#62594F]">
        Página não encontrada
      </h1>
      <p className="text-sm sm:text-base text-[#817568] max-w-md mx-auto">
        O endereço acessado não existe. Retorne à página inicial ou navegue pelos nossos departamentos.
      </p>
      <div className="pt-3 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="px-6 py-3 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium"
        >
          Voltar ao início
        </Link>
        <Link
          to="/masculino"
          className="px-6 py-3 bg-white border border-[#EAE3D8] text-[#62594F] text-xs uppercase tracking-[0.16em] font-medium"
        >
          Masculino
        </Link>
        <Link
          to="/feminino"
          className="px-6 py-3 bg-white border border-[#EAE3D8] text-[#62594F] text-xs uppercase tracking-[0.16em] font-medium"
        >
          Feminino
        </Link>
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#62594F]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/masculino"
                element={<CatalogPage mode="department" fixedDepartment="masculino" />}
              />
              <Route
                path="/feminino"
                element={<CatalogPage mode="department" fixedDepartment="feminino" />}
              />
              <Route
                path="/categoria/:department/:categorySlug"
                element={<CatalogPage mode="category" />}
              />
              <Route path="/novidades" element={<CatalogPage mode="novidades" />} />
              <Route path="/promocoes" element={<CatalogPage mode="promocoes" />} />
              <Route path="/acessorios" element={<CatalogPage mode="acessorios" />} />
              <Route path="/busca" element={<CatalogPage mode="busca" />} />
              <Route path="/produto/:slug" element={<ProductDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
