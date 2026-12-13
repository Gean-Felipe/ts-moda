import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FEMALE_CATEGORIES, MALE_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const [categoryTab, setCategoryTab] = useState<'todos' | 'masculino' | 'feminino'>('todos');

  useEffect(() => {
    document.title = 'TS Moda Masculina e Feminina';
  }, []);

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
  const newProducts = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
  const promotionalProducts = PRODUCTS.filter((p) => Boolean(p.promotionalPrice)).slice(0, 4);

  return (
    <div className="space-y-18 sm:space-y-24">
      {/* 5.2 BANNER PRINCIPAL EDITORIAL */}
      <section className="relative bg-[#EAE3D8] border-b border-[#D7B982]/35 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5 px-4 sm:px-6 lg:pl-8 lg:pr-6 py-10 sm:py-14 lg:py-20 order-2 lg:order-1 space-y-6">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-7 bg-[#C2A36E]" />
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#817568] font-medium">
                  Coleção TS · Masculino &amp; Feminino
                </span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] tracking-tight text-[#62594F]">
                ESTILO QUE COMBINA COM VOCÊ.
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#817568] max-w-md">
                Descubra nossa coleção masculina e feminina e encontre peças que traduzem sua personalidade.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/masculino"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#463E36] transition-colors"
                >
                  Explorar masculino
                  <ArrowRight className="w-4 h-4 text-[#D7B982]" />
                </Link>
                <Link
                  to="/feminino"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#FFFFFF] text-[#62594F] border border-[#A99B89]/70 text-xs uppercase tracking-[0.18em] font-medium hover:border-[#62594F] hover:bg-[#F8F5EF] transition-colors"
                >
                  Explorar feminino
                  <ArrowRight className="w-4 h-4 text-[#C2A36E]" />
                </Link>
              </div>
            </div>

            {/* Editorial Photography Column */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[16/11] w-full overflow-hidden bg-[#EAE3D8]">
                <img
                  src="/images/hero-editorial.jpg"
                  alt="Modelos masculino e feminino vestindo peças contemporâneas da coleção TS em tons de areia, marfim e champagne"
                  className="h-full w-full object-cover object-[65%_22%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5.3 CATEGORIAS MASCULINAS E FEMININAS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="heading-categorias">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#EAE3D8]">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#A99B89] font-medium">
              Departamentos
            </span>
            <h2
              id="heading-categorias"
              className="font-editorial text-3xl sm:text-4xl font-medium text-[#62594F] mt-1"
            >
              Navegue por Categoria
            </h2>
          </div>

          {/* Filter Pills for Quick Viewing */}
          <div className="inline-flex bg-[#EAE3D8]/70 p-1 self-start sm:self-auto" role="tablist">
            {(
              [
                { key: 'todos', label: 'Todas (12)' },
                { key: 'masculino', label: 'Masculino' },
                { key: 'feminino', label: 'Feminino' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={categoryTab === tab.key}
                onClick={() => setCategoryTab(tab.key)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.15em] font-medium transition-colors ${
                  categoryTab === tab.key
                    ? 'bg-white text-[#62594F] shadow-2xs'
                    : 'text-[#817568] hover:text-[#62594F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-12">
          {/* Masculino Block */}
          {(categoryTab === 'todos' || categoryTab === 'masculino') && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h3 className="font-editorial text-2xl font-medium text-[#62594F]">
                    Masculino
                  </h3>
                  <span className="h-px w-10 bg-[#D7B982]" />
                </div>
                <Link
                  to="/masculino"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-medium text-[#817568] hover:text-[#62594F]"
                >
                  Ver linha masculina
                  <ArrowRight className="w-3.5 h-3.5 text-[#C2A36E]" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
                {MALE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/categoria/masculino/${cat.slug}`}
                    className="group block bg-white border border-[#EAE3D8] hover:border-[#C2A36E] transition-colors overflow-hidden"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAE3D8]">
                      <img
                        src={cat.image}
                        alt={`Categoria Masculina ${cat.name} TS`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="font-editorial text-lg font-medium text-[#62594F] group-hover:text-[#463E36]">
                        {cat.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C2A36E] transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Feminino Block */}
          {(categoryTab === 'todos' || categoryTab === 'feminino') && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <h3 className="font-editorial text-2xl font-medium text-[#62594F]">
                    Feminino
                  </h3>
                  <span className="h-px w-10 bg-[#D7B982]" />
                </div>
                <Link
                  to="/feminino"
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.15em] font-medium text-[#817568] hover:text-[#62594F]"
                >
                  Ver linha feminina
                  <ArrowRight className="w-3.5 h-3.5 text-[#C2A36E]" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
                {FEMALE_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/categoria/feminino/${cat.slug}`}
                    className="group block bg-white border border-[#EAE3D8] hover:border-[#C2A36E] transition-colors overflow-hidden"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#EAE3D8]">
                      <img
                        src={cat.image}
                        alt={`Categoria Feminina ${cat.name} TS`}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="p-3 flex items-center justify-between">
                      <span className="font-editorial text-lg font-medium text-[#62594F] group-hover:text-[#463E36]">
                        {cat.name}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C2A36E] transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5.4 PRODUTOS EM DESTAQUE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="heading-destaques">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#EAE3D8]">
          <div className="space-y-1.5">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C2A36E] font-medium">
              Curadoria TS
            </span>
            <h2
              id="heading-destaques"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-wide text-[#62594F]"
            >
              ESCOLHIDOS PARA VOCÊ
            </h2>
            <p className="text-sm sm:text-base text-[#817568]">
              Conheça algumas das peças da nossa coleção.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/masculino"
              className="text-xs uppercase tracking-[0.15em] font-medium text-[#817568] hover:text-[#62594F]"
            >
              Masculino
            </Link>
            <span className="text-[#D7B982]">·</span>
            <Link
              to="/feminino"
              className="text-xs uppercase tracking-[0.15em] font-medium text-[#817568] hover:text-[#62594F]"
            >
              Feminino
            </Link>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5.5 NOVIDADES DA TS */}
      <section className="bg-[#EAE3D8]/65 py-16 sm:py-20 border-y border-[#EAE3D8]" aria-labelledby="heading-novidades">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#D7B982]/40">
            <div className="space-y-1.5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#817568] font-medium">
                Recém-chegados
              </span>
              <h2
                id="heading-novidades"
                className="font-editorial text-3xl sm:text-4xl font-medium tracking-wide text-[#62594F]"
              >
                NOVIDADES DA TS
              </h2>
            </div>

            <Link
              to="/novidades"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-medium text-[#62594F] hover:text-[#463E36]"
            >
              Ver todos os lançamentos
              <ArrowRight className="w-4 h-4 text-[#C2A36E]" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {newProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 5.6 OFERTAS / SEÇÃO PROMOCIONAL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="heading-ofertas">
        <div className="bg-white border border-[#EAE3D8] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden bg-[#EAE3D8]">
              <img
                src="/images/promo-editorial.jpg"
                alt="Seleção editorial de peças e acessórios TS em tons neutros"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-14 space-y-5">
              <div className="inline-flex items-center gap-2">
                <span className="h-px w-6 bg-[#C2A36E]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#817568] font-medium">
                  Seleção Especial
                </span>
              </div>

              <h2
                id="heading-ofertas"
                className="font-editorial text-3xl sm:text-4xl font-medium leading-tight text-[#62594F]"
              >
                SEU PRÓXIMO LOOK ESTÁ AQUI.
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#817568] max-w-lg">
                Confira nossas peças selecionadas e descubra as novidades.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/promocoes"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors"
                >
                  Conferir promoções
                  <ArrowRight className="w-4 h-4 text-[#D7B982]" />
                </Link>
                <Link
                  to="/novidades"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#F8F5EF] text-[#62594F] border border-[#EAE3D8] hover:border-[#C2A36E] text-xs uppercase tracking-[0.16em] font-medium transition-colors"
                >
                  Explorar novidades
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Highlighted Promotional Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {promotionalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
