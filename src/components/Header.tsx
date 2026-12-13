import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ALL_CATEGORIES, FEMALE_CATEGORIES, MALE_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { formatCurrency, getEffectivePrice, normalizeText } from '../utils/format';

export function Header() {
  const { totalItems, openCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedDept, setMobileExpandedDept] = useState<'masculino' | 'feminino' | null>('masculino');
  const [activeDropdown, setActiveDropdown] = useState<'masculino' | 'feminino' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const quickResults = useMemo(() => {
    const q = normalizeText(searchQuery);
    if (q.length < 2) return { products: [], categories: [] };

    const products = PRODUCTS.filter((p) => {
      const target = normalizeText(
        `${p.name} ${p.categoryLabel} ${p.department} ${p.description}`
      );
      return target.includes(q);
    }).slice(0, 5);

    const categories = ALL_CATEGORIES.filter((c) => {
      const target = normalizeText(`${c.name} ${c.department} ${c.shortSubtitle}`);
      return target.includes(q);
    }).slice(0, 4);

    return { products, categories };
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    navigate(`/busca?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
  };

  const isActivePath = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Subtle Top Editorial Bar */}
      <div className="bg-[#EAE3D8] border-b border-[#D7B982]/35 text-[#62594F] text-[11px] tracking-[0.16em] uppercase py-2 px-4 text-center">
        TS Moda Masculina e Feminina · Curadoria Contemporânea
      </div>

      <header className="sticky top-0 z-40 bg-[#F8F5EF]/95 backdrop-blur-md border-b border-[#EAE3D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-18 sm:h-20 flex items-center justify-between gap-4">
            {/* Mobile menu trigger */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 -ml-2 text-[#62594F] hover:text-[#463E36] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A36E]"
                aria-label="Abrir menu de navegação"
              >
                <Menu className="w-6 h-6 stroke-[1.6]" />
              </button>
            </div>

            {/* Brand Identity (Original TS Logo untouched) */}
            <Link
              to="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="TS Moda Masculina e Feminina - Página inicial"
            >
              <div className="h-11 w-11 sm:h-13 sm:w-13 rounded-full overflow-hidden border border-[#C2A36E]/60 shadow-xs shrink-0 bg-[#000000]">
                <img
                  src="/logo-ts.jpg"
                  alt="Logo oficial TS Moda Masculina e Feminina"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#62594F] leading-none">
                  TS MODA
                </span>
                <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#817568] mt-1">
                  Masculina &amp; Feminina
                </span>
              </div>
            </Link>

            {/* Desktop Primary Navigation */}
            <nav
              className="hidden lg:flex items-center gap-7"
              aria-label="Menu principal"
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to="/"
                data-active={isActivePath('/')}
                className="nav-link-editorial text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36] py-2"
              >
                Início
              </Link>

              {/* Masculino with Category Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => setActiveDropdown('masculino')}
              >
                <Link
                  to="/masculino"
                  data-active={
                    isActivePath('/masculino') ||
                    location.pathname.startsWith('/categoria/masculino')
                  }
                  className="nav-link-editorial inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36]"
                >
                  Masculino
                  <ChevronDown className="w-3.5 h-3.5 text-[#A99B89]" />
                </Link>

                {activeDropdown === 'masculino' && (
                  <div className="absolute left-0 top-full pt-2 w-64 z-50">
                    <div className="bg-white border border-[#EAE3D8] shadow-lg p-4 space-y-2">
                      <div className="pb-2 border-b border-[#EAE3D8] flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#A99B89]">
                          Categorias Masculinas
                        </span>
                        <Link
                          to="/masculino"
                          className="text-[10px] uppercase tracking-[0.14em] text-[#C2A36E] hover:text-[#62594F] font-medium"
                        >
                          Ver tudo
                        </Link>
                      </div>
                      <ul className="space-y-1 pt-1">
                        {MALE_CATEGORIES.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              to={`/categoria/masculino/${cat.slug}`}
                              className="flex items-center justify-between py-1.5 px-2 text-sm text-[#62594F] hover:bg-[#F8F5EF] hover:text-[#463E36] transition-colors"
                            >
                              <span>{cat.name}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#C2A36E] opacity-75" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Feminino with Category Dropdown */}
              <div
                className="relative py-2"
                onMouseEnter={() => setActiveDropdown('feminino')}
              >
                <Link
                  to="/feminino"
                  data-active={
                    isActivePath('/feminino') ||
                    location.pathname.startsWith('/categoria/feminino')
                  }
                  className="nav-link-editorial inline-flex items-center gap-1 text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36]"
                >
                  Feminino
                  <ChevronDown className="w-3.5 h-3.5 text-[#A99B89]" />
                </Link>

                {activeDropdown === 'feminino' && (
                  <div className="absolute left-0 top-full pt-2 w-64 z-50">
                    <div className="bg-white border border-[#EAE3D8] shadow-lg p-4 space-y-2">
                      <div className="pb-2 border-b border-[#EAE3D8] flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#A99B89]">
                          Categorias Femininas
                        </span>
                        <Link
                          to="/feminino"
                          className="text-[10px] uppercase tracking-[0.14em] text-[#C2A36E] hover:text-[#62594F] font-medium"
                        >
                          Ver tudo
                        </Link>
                      </div>
                      <ul className="space-y-1 pt-1">
                        {FEMALE_CATEGORIES.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              to={`/categoria/feminino/${cat.slug}`}
                              className="flex items-center justify-between py-1.5 px-2 text-sm text-[#62594F] hover:bg-[#F8F5EF] hover:text-[#463E36] transition-colors"
                            >
                              <span>{cat.name}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#C2A36E] opacity-75" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/novidades"
                data-active={isActivePath('/novidades')}
                className="nav-link-editorial text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36] py-2"
              >
                Novidades
              </Link>

              <Link
                to="/promocoes"
                data-active={isActivePath('/promocoes')}
                className="nav-link-editorial text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36] py-2"
              >
                Promoções
              </Link>

              <Link
                to="/acessorios"
                data-active={isActivePath('/acessorios')}
                className="nav-link-editorial text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36] py-2"
              >
                Acessórios
              </Link>
            </nav>

            {/* Right Actions: Search & Cart */}
            <div className="flex items-center gap-1 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-2.5 py-2 text-[#62594F] hover:text-[#463E36] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A36E]"
                aria-label="Pesquisar produtos e categorias"
                aria-expanded={searchOpen}
              >
                <Search className="w-5 h-5 stroke-[1.6]" />
                <span className="hidden xl:inline text-xs uppercase tracking-[0.14em] text-[#817568]">
                  Buscar
                </span>
              </button>

              <button
                type="button"
                onClick={openCart}
                className="relative inline-flex items-center gap-2 px-2.5 py-2 text-[#62594F] hover:text-[#463E36] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A36E]"
                aria-label={`Abrir carrinho com ${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`}
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.6]" />
                <span
                  className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full text-[11px] font-semibold bg-[#62594F] text-[#F8F5EF]"
                  data-testid="cart-count-badge"
                >
                  {totalItems}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Panel */}
        {searchOpen && (
          <div className="border-t border-[#EAE3D8] bg-white shadow-md ts-fade-in">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center gap-3">
                <Search className="w-5 h-5 text-[#A99B89] shrink-0" />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Pesquisar por peça ou categoria (ex.: camisa linho, vestido, bolsa, mocassim)..."
                  className="w-full bg-transparent py-2 text-sm sm:text-base text-[#62594F] placeholder:text-[#A99B89] focus:outline-none border-b border-[#EAE3D8] focus:border-[#C2A36E]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-xs uppercase tracking-[0.12em] text-[#817568] hover:text-[#62594F]"
                  >
                    Limpar
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors shrink-0"
                >
                  Buscar
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1.5 text-[#817568] hover:text-[#62594F]"
                  aria-label="Fechar busca"
                >
                  <X className="w-5 h-5" />
                </button>
              </form>

              {/* Quick Suggestions */}
              {searchQuery.trim().length >= 2 ? (
                <div className="mt-4 pt-3 border-t border-[#EAE3D8] grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#A99B89] mb-2">
                      Categorias encontradas
                    </p>
                    {quickResults.categories.length > 0 ? (
                      <ul className="space-y-1.5">
                        {quickResults.categories.map((cat) => (
                          <li key={cat.id}>
                            <Link
                              to={`/categoria/${cat.department}/${cat.slug}`}
                              className="flex items-center justify-between text-sm text-[#62594F] hover:text-[#C2A36E] py-1"
                            >
                              <span>
                                {cat.name}{' '}
                                <span className="text-xs text-[#817568] capitalize">
                                  ({cat.department})
                                </span>
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-xs text-[#817568]">Nenhuma categoria direta.</p>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#A99B89] mb-2">
                      Peças sugeridas
                    </p>
                    {quickResults.products.length > 0 ? (
                      <div className="divide-y divide-[#EAE3D8]/70">
                        {quickResults.products.map((prod) => (
                          <Link
                            key={prod.id}
                            to={`/produto/${prod.slug}`}
                            className="flex items-center gap-3 py-2 hover:bg-[#F8F5EF] px-2 transition-colors"
                          >
                            <img
                              src={prod.images[0].url}
                              alt={prod.images[0].alt}
                              className="w-10 h-13 object-cover bg-[#EAE3D8] shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-[#62594F] truncate">
                                {prod.name}
                              </p>
                              <p className="text-xs text-[#817568] capitalize">
                                {prod.department} · {prod.categoryLabel}
                              </p>
                            </div>
                            <span className="text-sm font-semibold text-[#62594F]">
                              {formatCurrency(getEffectivePrice(prod))}
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-[#817568]">
                        Nenhuma peça encontrada para &ldquo;{searchQuery}&rdquo;. Pressione Buscar para ver alternativas.
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#817568]">
                  <span className="uppercase tracking-[0.14em] text-[10px] text-[#A99B89]">
                    Sugestões:
                  </span>
                  {['Linho', 'Vestido', 'Camisa', 'Conjunto', 'Mocassim', 'Bolsa'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => {
                        setSearchQuery(term);
                        navigate(`/busca?q=${encodeURIComponent(term)}`);
                        setSearchOpen(false);
                      }}
                      className="px-2.5 py-1 bg-[#F8F5EF] border border-[#EAE3D8] hover:border-[#C2A36E] text-[#62594F] transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Compact & Accessible Off-Canvas Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#62594F]/35 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <aside
            className="relative w-full max-w-sm bg-[#F8F5EF] h-full shadow-xl flex flex-col justify-between overflow-y-auto"
            aria-label="Menu mobile"
          >
            <div>
              {/* Mobile drawer header */}
              <div className="p-4 border-b border-[#EAE3D8] flex items-center justify-between bg-white">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <img
                    src="/logo-ts.jpg"
                    alt="Logo TS"
                    className="w-10 h-10 rounded-full object-cover border border-[#C2A36E]/60"
                  />
                  <div>
                    <p className="font-editorial text-lg font-semibold tracking-[0.12em] text-[#62594F] leading-none">
                      TS MODA
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#817568] mt-0.5">
                      Masculina &amp; Feminina
                    </p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#62594F] hover:text-[#463E36]"
                  aria-label="Fechar menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile quick search */}
              <form
                onSubmit={(e) => {
                  handleSearchSubmit(e);
                  setMobileMenuOpen(false);
                }}
                className="p-4 border-b border-[#EAE3D8] bg-[#F8F5EF]"
              >
                <div className="flex items-center bg-white border border-[#EAE3D8] px-3 py-2">
                  <Search className="w-4 h-4 text-[#A99B89] mr-2 shrink-0" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar peças ou categorias..."
                    className="w-full text-sm text-[#62594F] placeholder:text-[#A99B89] focus:outline-none"
                  />
                </div>
              </form>

              {/* Mobile Navigation Links */}
              <nav className="p-4 space-y-1 divide-y divide-[#EAE3D8]/80">
                <Link
                  to="/"
                  className="block py-3 text-xs uppercase tracking-[0.18em] font-semibold text-[#62594F]"
                >
                  Início
                </Link>

                {/* Expandable Masculino */}
                <div className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      to="/masculino"
                      className="py-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#62594F]"
                    >
                      Masculino
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpandedDept((prev) =>
                          prev === 'masculino' ? null : 'masculino'
                        )
                      }
                      className="p-2 text-[#817568]"
                      aria-label="Alternar categorias masculinas"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileExpandedDept === 'masculino' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {mobileExpandedDept === 'masculino' && (
                    <ul className="pl-3 pt-1 pb-2 space-y-1.5 border-l border-[#D7B982]">
                      {MALE_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            to={`/categoria/masculino/${cat.slug}`}
                            className="block py-1 text-sm text-[#817568] hover:text-[#62594F]"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Expandable Feminino */}
                <div className="py-2">
                  <div className="flex items-center justify-between">
                    <Link
                      to="/feminino"
                      className="py-1.5 text-xs uppercase tracking-[0.18em] font-semibold text-[#62594F]"
                    >
                      Feminino
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpandedDept((prev) =>
                          prev === 'feminino' ? null : 'feminino'
                        )
                      }
                      className="p-2 text-[#817568]"
                      aria-label="Alternar categorias femininas"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          mobileExpandedDept === 'feminino' ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                  {mobileExpandedDept === 'feminino' && (
                    <ul className="pl-3 pt-1 pb-2 space-y-1.5 border-l border-[#D7B982]">
                      {FEMALE_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            to={`/categoria/feminino/${cat.slug}`}
                            className="block py-1 text-sm text-[#817568] hover:text-[#62594F]"
                          >
                            {cat.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <Link
                  to="/novidades"
                  className="block py-3 text-xs uppercase tracking-[0.18em] font-semibold text-[#62594F]"
                >
                  Novidades
                </Link>

                <Link
                  to="/promocoes"
                  className="block py-3 text-xs uppercase tracking-[0.18em] font-semibold text-[#62594F]"
                >
                  Promoções
                </Link>

                <Link
                  to="/acessorios"
                  className="block py-3 text-xs uppercase tracking-[0.18em] font-semibold text-[#62594F]"
                >
                  Acessórios
                </Link>
              </nav>
            </div>

            <div className="p-4 bg-[#EAE3D8] border-t border-[#D7B982]/40 text-xs text-[#62594F] space-y-1">
              <p className="uppercase tracking-[0.14em] text-[10px] text-[#817568]">
                Atendimento TS
              </p>
              <a
                href="https://wa.me/5581994066698"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-medium text-[#62594F] hover:text-[#463E36]"
              >
                WhatsApp: (81) 99406-6698
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
