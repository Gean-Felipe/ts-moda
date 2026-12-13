import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  MessageCircle,
} from 'lucide-react';
import { PRODUCTS, findProductBySlug } from '../data/products';
import type { ProductColor } from '../types/store';
import {
  formatCurrency,
  getDiscountPercentage,
  getEffectivePrice,
} from '../utils/format';
import { useCart } from '../context/CartContext';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { addItem } = useCart();

  const product = useMemo(() => (slug ? findProductBySlug(slug) : undefined), [slug]);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  // Reset variation state when opening a different product
  useEffect(() => {
    setActiveImageIndex(0);
    setSelectedSize(null);
    setSelectedColor(null);
    setQuantity(1);
    setValidationError(null);
    setJustAdded(false);
  }, [slug]);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | TS Moda Masculina e Feminina`;
    } else {
      document.title = 'Produto não encontrado | TS Moda Masculina e Feminina';
    }
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.department === product.department &&
        p.categorySlug === product.categorySlug
    );
    const sameDeptOthers = PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.department === product.department &&
        p.categorySlug !== product.categorySlug
    );
    return [...sameCategory, ...sameDeptOthers].slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-editorial text-4xl text-[#62594F]">Peça não encontrada</h1>
        <p className="text-sm text-[#817568]">
          Não localizamos o produto solicitado em nosso catálogo atual.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/masculino"
            className="px-6 py-3 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em]"
          >
            Explorar Masculino
          </Link>
          <Link
            to="/feminino"
            className="px-6 py-3 bg-white border border-[#A99B89] text-[#62594F] text-xs uppercase tracking-[0.16em]"
          >
            Explorar Feminino
          </Link>
        </div>
      </div>
    );
  }

  const discount = getDiscountPercentage(product);
  const effectivePrice = getEffectivePrice(product);
  const deptLabel = product.department === 'masculino' ? 'Masculino' : 'Feminino';
  const deptPath = product.department === 'masculino' ? '/masculino' : '/feminino';

  const handleAddToCart = () => {
    if (!selectedColor && !selectedSize) {
      setValidationError(
        'Por favor, selecione a cor e o tamanho desejados antes de adicionar à sacola.'
      );
      return;
    }
    if (!selectedColor) {
      setValidationError('Por favor, selecione uma cor disponível.');
      return;
    }
    if (!selectedSize) {
      setValidationError('Por favor, selecione um tamanho disponível.');
      return;
    }

    setValidationError(null);
    addItem(product, selectedSize, selectedColor, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2200);
  };

  const activeImage = product.images[activeImageIndex] ?? product.images[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: deptLabel, to: deptPath },
          {
            label: product.categoryLabel,
            to: `/categoria/${product.department}/${product.categorySlug}`,
          },
          { label: product.name },
        ]}
      />

      {/* Product Main Grid */}
      <div className="mt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Interactive Photo Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:w-22 shrink-0">
              {product.images.map((img, idx) => {
                const isSelected = idx === activeImageIndex;
                return (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative aspect-[3/4] w-18 sm:w-full overflow-hidden bg-[#EAE3D8] border transition-all shrink-0 ${
                      isSelected
                        ? 'border-[#62594F] ring-1 ring-[#62594F]'
                        : 'border-[#EAE3D8] opacity-75 hover:opacity-100'
                    }`}
                    aria-label={`Ver imagem ${idx + 1} de ${product.name}`}
                  >
                    <img
                      src={img.url}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Main Image */}
          <div className="flex-1 bg-white border border-[#EAE3D8] overflow-hidden">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAE3D8]/50">
              <img
                src={activeImage.url}
                alt={activeImage.alt}
                className="w-full h-full object-cover object-center transition-opacity duration-300"
              />
              {discount > 0 && (
                <span className="absolute top-4 left-4 bg-[#62594F] text-[#F8F5EF] text-xs font-medium tracking-wider px-3 py-1">
                  -{discount}%
                </span>
              )}
            </div>
            {activeImage.caption && (
              <p className="px-4 py-2.5 text-xs text-[#817568] border-t border-[#EAE3D8] bg-[#F8F5EF]/60">
                {activeImage.caption}
              </p>
            )}
          </div>
        </div>

        {/* Right: Product Details & Selectors */}
        <div className="lg:col-span-5 bg-white border border-[#EAE3D8] p-5 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-[#EAE3D8] pb-5">
            <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#817568]">
              <span>
                {deptLabel} · {product.categoryLabel}
              </span>
              <span className="text-[#A99B89]">Ref. {product.id.toUpperCase()}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-medium text-[#62594F] leading-tight">
              {product.name}
            </h1>

            {/* Pricing */}
            <div className="pt-2 flex flex-wrap items-baseline gap-3">
              <span className="font-editorial text-3xl font-semibold text-[#62594F]">
                {formatCurrency(effectivePrice)}
              </span>
              {product.promotionalPrice && (
                <>
                  <span className="text-base text-[#A99B89] line-through">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-xs font-medium text-[#62594F] bg-[#EAE3D8] px-2 py-0.5">
                    -{discount}% demonstrativo
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[#817568]">
            {product.description}
          </p>

          {/* Color Selector (Strictly registered product colors) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.16em] font-semibold text-[#62594F]">
                Cor <span className="text-[#C2A36E]">*</span>
              </span>
              <span className="text-[#817568]">
                {selectedColor ? selectedColor.name : 'Selecione uma opção'}
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label="Selecionar cor">
              {product.colors.map((color) => {
                const isSelected = selectedColor?.name === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedColor(color);
                      if (validationError) setValidationError(null);
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs border transition-colors ${
                      isSelected
                        ? 'bg-[#EAE3D8]/80 border-[#62594F] text-[#62594F] font-semibold'
                        : 'bg-[#F8F5EF]/60 border-[#EAE3D8] text-[#817568] hover:border-[#C2A36E]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-[#A99B89]"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span>{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector (Strictly registered product sizes) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-[0.16em] font-semibold text-[#62594F]">
                Tamanho <span className="text-[#C2A36E]">*</span>
              </span>
              <span className="text-[#817568]">
                {selectedSize ? `Selecionado: ${selectedSize}` : 'Selecione um tamanho'}
              </span>
            </div>

            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Selecionar tamanho">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setSelectedSize(size);
                      if (validationError) setValidationError(null);
                    }}
                    className={`min-w-12 px-3.5 py-2.5 text-xs font-medium border transition-colors ${
                      isSelected
                        ? 'bg-[#62594F] text-[#F8F5EF] border-[#62594F]'
                        : 'bg-[#F8F5EF]/60 text-[#62594F] border-[#EAE3D8] hover:border-[#C2A36E]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="space-y-2.5">
            <span className="block text-xs uppercase tracking-[0.16em] font-semibold text-[#62594F]">
              Quantidade
            </span>
            <div className="inline-flex items-center bg-[#F8F5EF] border border-[#EAE3D8]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2.5 text-[#62594F] hover:bg-[#EAE3D8] transition-colors"
                aria-label="Diminuir quantidade"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span
                className="w-12 text-center text-sm font-semibold text-[#62594F]"
                data-testid="product-quantity"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="p-2.5 text-[#62594F] hover:bg-[#EAE3D8] transition-colors"
                aria-label="Aumentar quantidade"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mandatory Variation Validation Feedback */}
          {validationError && (
            <div
              role="alert"
              data-testid="variation-validation-alert"
              className="flex items-start gap-2.5 p-3.5 bg-[#EAE3D8]/90 border border-[#C2A36E] text-xs text-[#62594F]"
            >
              <AlertCircle className="w-4 h-4 text-[#C2A36E] shrink-0 mt-0.5" />
              <span>{validationError}</span>
            </div>
          )}

          {/* Add to Cart Actions */}
          <div className="space-y-3 pt-1">
            <button
              type="button"
              onClick={handleAddToCart}
              data-testid="add-to-cart-button"
              className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#463E36] transition-colors cursor-pointer"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 text-[#D7B982]" />
                  Adicionado à sacola
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#D7B982]" />
                  Adicionar ao carrinho
                </>
              )}
            </button>

            <a
              href={`https://wa.me/5581994066698?text=${encodeURIComponent(
                `Olá! Gostaria de saber mais sobre a peça ${product.name} da TS Moda.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#F8F5EF] border border-[#EAE3D8] hover:border-[#C2A36E] text-xs uppercase tracking-[0.15em] font-medium text-[#62594F] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C2A36E]" />
              Tirar dúvidas no WhatsApp
            </a>
          </div>

          {/* Specifications & Fabric Details */}
          <div className="pt-4 border-t border-[#EAE3D8] space-y-3 text-xs text-[#817568]">
            <div>
              <strong className="uppercase tracking-[0.14em] text-[#62594F] block mb-1">
                Destaques da peça
              </strong>
              <ul className="space-y-1 list-disc list-inside">
                {product.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-[#F8F5EF]">
                <strong className="uppercase tracking-[0.14em] text-[10px] text-[#62594F] block">
                  Composição
                </strong>
                <span className="mt-0.5 block">{product.fabric}</span>
              </div>
              <div className="p-3 bg-[#F8F5EF]">
                <strong className="uppercase tracking-[0.14em] text-[10px] text-[#62594F] block">
                  Cuidados
                </strong>
                <span className="mt-0.5 block">{product.careNote}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-[#EAE3D8]" aria-labelledby="heading-relacionados">
          <div className="flex items-end justify-between pb-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C2A36E] font-medium">
                Combine ou explore
              </span>
              <h2
                id="heading-relacionados"
                className="font-editorial text-3xl font-medium text-[#62594F] mt-1"
              >
                Produtos Relacionados
              </h2>
            </div>
            <Link
              to={`/categoria/${product.department}/${product.categorySlug}`}
              className="text-xs uppercase tracking-[0.15em] font-medium text-[#817568] hover:text-[#62594F]"
            >
              Ver categoria
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
