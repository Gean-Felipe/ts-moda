import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '../types/store';
import { formatCurrency, getDiscountPercentage, getEffectivePrice } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const discount = getDiscountPercentage(product);
  const effectivePrice = getEffectivePrice(product);
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];

  return (
    <article
      className="group flex flex-col bg-white border border-[#EAE3D8] transition-colors duration-300 hover:border-[#C2A36E]/60"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link
        to={`/produto/${product.slug}`}
        className="relative block aspect-[3/4] w-full overflow-hidden bg-[#EAE3D8]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2A36E]"
        aria-label={`Ver detalhes de ${product.name}`}
      >
        <img
          src={hovered && secondaryImage ? secondaryImage.url : primaryImage.url}
          alt={primaryImage.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {discount > 0 && (
            <span className="bg-[#62594F] text-[#F8F5EF] text-[11px] font-medium tracking-wider px-2.5 py-1">
              -{discount}%
            </span>
          )}
          {product.isNew && discount === 0 && (
            <span className="bg-[#F8F5EF]/95 text-[#62594F] border border-[#D7B982]/70 text-[11px] font-medium uppercase tracking-[0.14em] px-2.5 py-1">
              Novidade
            </span>
          )}
        </div>

        {/* Subtle available sizes strip on desktop hover */}
        <div className="hidden sm:flex absolute inset-x-0 bottom-0 bg-[#F8F5EF]/92 backdrop-blur-[2px] border-t border-[#EAE3D8] px-3 py-2 items-center justify-between opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#817568]">
              Tam:
            </span>
            {product.sizes.map((size) => (
              <span
                key={size}
                className="text-[11px] font-medium text-[#62594F]"
              >
                {size}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#62594F]">
            Detalhes
            <ArrowUpRight className="w-3.5 h-3.5 text-[#C2A36E]" />
          </span>
        </div>
      </Link>

      {/* Card information */}
      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4 gap-2.5">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#817568]">
              {product.department === 'masculino' ? 'Masculino' : 'Feminino'} · {product.categoryLabel}
            </span>
            <div className="flex items-center gap-1" aria-label="Cores disponíveis">
              {product.colors.map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className="h-2.5 w-2.5 rounded-full border border-[#A99B89]/70"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          <h3 className="font-editorial text-lg sm:text-[20px] leading-snug font-medium text-[#62594F] group-hover:text-[#463E36] transition-colors">
            <Link to={`/produto/${product.slug}`} className="focus:outline-none">
              {product.name}
            </Link>
          </h3>
        </div>

        <div className="pt-1 flex items-baseline justify-between gap-2 border-t border-[#EAE3D8]/75">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-sm sm:text-[15px] font-semibold text-[#62594F]">
              {formatCurrency(effectivePrice)}
            </span>
            {product.promotionalPrice && (
              <span className="text-xs text-[#A99B89] line-through">
                {formatCurrency(product.price)}
              </span>
            )}
          </div>

          <Link
            to={`/produto/${product.slug}`}
            className="text-[11px] uppercase tracking-[0.14em] font-medium text-[#817568] hover:text-[#62594F] transition-colors shrink-0"
          >
            Ver peça
          </Link>
        </div>
      </div>
    </article>
  );
}
