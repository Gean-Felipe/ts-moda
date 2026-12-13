import { Link } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { FEMALE_CATEGORIES, MALE_CATEGORIES } from '../data/categories';

export function Footer() {
  return (
    <footer className="bg-[#EAE3D8] border-t border-[#D7B982]/45 text-[#62594F] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4 pr-0 lg:pr-6">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="h-13 w-13 rounded-full overflow-hidden border border-[#C2A36E]/65 bg-[#000000] shrink-0">
                <img
                  src="/logo-ts.jpg"
                  alt="Logo TS Moda Masculina e Feminina"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold tracking-[0.14em] text-[#62594F] leading-none">
                  TS MODA
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#817568] mt-1">
                  Masculina &amp; Feminina
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-[#817568] max-w-sm">
              Moda masculina e feminina com curadoria contemporânea, tecidos confortáveis e
              peças versáteis pensadas para acompanhar sua rotina com elegância e naturalidade.
            </p>

            <div className="pt-1">
              <a
                href="https://wa.me/5581994066698"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D7B982]" />
                WhatsApp (81) 99406-6698
              </a>
            </div>
          </div>

          {/* Store Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm text-[#817568]">
              <li>
                <Link to="/" className="hover:text-[#62594F] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/masculino" className="hover:text-[#62594F] transition-colors">
                  Masculino
                </Link>
              </li>
              <li>
                <Link to="/feminino" className="hover:text-[#62594F] transition-colors">
                  Feminino
                </Link>
              </li>
              <li>
                <Link to="/novidades" className="hover:text-[#62594F] transition-colors">
                  Novidades
                </Link>
              </li>
              <li>
                <Link to="/promocoes" className="hover:text-[#62594F] transition-colors">
                  Promoções
                </Link>
              </li>
              <li>
                <Link to="/acessorios" className="hover:text-[#62594F] transition-colors">
                  Acessórios
                </Link>
              </li>
            </ul>
          </div>

          {/* Male Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
              Masculino
            </h3>
            <ul className="space-y-2 text-sm text-[#817568]">
              {MALE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categoria/masculino/${cat.slug}`}
                    className="hover:text-[#62594F] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Female Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
              Feminino
            </h3>
            <ul className="space-y-2 text-sm text-[#817568]">
              {FEMALE_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/categoria/feminino/${cat.slug}`}
                    className="hover:text-[#62594F] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
              Contato
            </h3>
            <ul className="space-y-2.5 text-sm text-[#817568]">
              <li>
                <a
                  href="https://wa.me/5581994066698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#62594F] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C2A36E] shrink-0" />
                  <span>(81) 99406-6698</span>
                </a>
              </li>
              <li className="text-xs leading-relaxed text-[#817568]">
                Atendimento personalizado via WhatsApp para dúvidas sobre peças, tamanhos e
                disponibilidade.
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-[#D7B982]/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#817568]">
          <p>© {new Date().getFullYear()} TS Moda Masculina e Feminina. Todos os direitos reservados.</p>
          <p className="text-[11px] tracking-wide text-[#A99B89]">
            Catálogo demonstrativo local · Preços e condições ilustrativos
          </p>
        </div>
      </div>
    </footer>
  );
}
