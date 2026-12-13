import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search, RotateCcw } from 'lucide-react';
import {
  ALL_CATEGORIES,
  FEMALE_CATEGORIES,
  MALE_CATEGORIES,
  findCategoryInfo,
} from '../data/categories';
import { PRODUCTS } from '../data/products';
import type {
  Department,
  PriceRangeKey,
  Product,
  SortOption,
} from '../types/store';
import {
  getDiscountPercentage,
  getEffectivePrice,
  normalizeText,
} from '../utils/format';
import { Breadcrumbs, type BreadcrumbItem } from '../components/Breadcrumbs';
import { ProductCard } from '../components/ProductCard';

export type CatalogMode =
  | 'department'
  | 'category'
  | 'novidades'
  | 'promocoes'
  | 'acessorios'
  | 'busca';

interface CatalogPageProps {
  mode: CatalogMode;
  fixedDepartment?: Department;
}

const PRICE_RANGES: { key: PriceRangeKey; label: string }[] = [
  { key: 'all', label: 'Todas as faixas' },
  { key: 'up-to-180', label: 'Até R$ 180' },
  { key: '180-to-280', label: 'R$ 180 a R$ 280' },
  { key: '280-to-380', label: 'R$ 280 a R$ 380' },
  { key: 'above-380', label: 'Acima de R$ 380' },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'recent', label: 'Mais recentes' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'discount-desc', label: 'Maior desconto' },
  { value: 'alpha-asc', label: 'Ordem alfabética' },
];

function matchesPriceRange(price: number, range: PriceRangeKey): boolean {
  switch (range) {
    case 'up-to-180':
      return price <= 180;
    case '180-to-280':
      return price > 180 && price <= 280;
    case '280-to-380':
      return price > 280 && price <= 380;
    case 'above-380':
      return price > 380;
    default:
      return true;
  }
}

export function CatalogPage({ mode, fixedDepartment }: CatalogPageProps) {
  const params = useParams<{ department?: string; categorySlug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get('q') ?? '';
  const [localSearchInput, setLocalSearchInput] = useState(urlQuery);

  // Filter & Sort states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<'all' | Department>('all');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeDepartment: Department | undefined =
    fixedDepartment ??
    (params.department === 'masculino' || params.department === 'feminino'
      ? params.department
      : undefined);

  const activeCategorySlug = params.categorySlug;

  // Reset filters when navigating to another route/category
  useEffect(() => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange('all');
    setSelectedDeptFilter('all');
    setMobileFiltersOpen(false);
  }, [mode, activeDepartment, activeCategorySlug]);

  useEffect(() => {
    setLocalSearchInput(urlQuery);
  }, [urlQuery]);

  const categoryMetadata = useMemo(() => {
    if (mode === 'category' && activeDepartment && activeCategorySlug) {
      return findCategoryInfo(activeDepartment, activeCategorySlug);
    }
    return undefined;
  }, [mode, activeDepartment, activeCategorySlug]);

  // Base product pool for the current page before user facets
  const baseProducts = useMemo<Product[]>(() => {
    switch (mode) {
      case 'department':
        return PRODUCTS.filter((p) => p.department === activeDepartment);
      case 'category':
        return PRODUCTS.filter(
          (p) =>
            p.department === activeDepartment && p.categorySlug === activeCategorySlug
        );
      case 'novidades':
        return PRODUCTS.filter((p) => p.isNew);
      case 'promocoes':
        return PRODUCTS.filter((p) => Boolean(p.promotionalPrice));
      case 'acessorios':
        return PRODUCTS.filter(
          (p) => p.categorySlug === 'acessorios' || p.categorySlug === 'bolsas'
        );
      case 'busca': {
        const q = normalizeText(urlQuery);
        if (!q) return PRODUCTS;
        return PRODUCTS.filter((p) => {
          const haystack = normalizeText(
            `${p.name} ${p.categoryLabel} ${p.department} ${p.description} ${p.fabric}`
          );
          return haystack.includes(q);
        });
      }
      default:
        return PRODUCTS;
    }
  }, [mode, activeDepartment, activeCategorySlug, urlQuery]);

  // Available facet options derived directly from registered products in scope
  const availableFacetOptions = useMemo(() => {
    const categoryMap = new Map<string, string>();
    const sizeSet = new Set<string>();
    const colorMap = new Map<string, string>();

    baseProducts.forEach((p) => {
      categoryMap.set(p.categoryLabel, p.categoryLabel);
      p.sizes.forEach((s) => sizeSet.add(s));
      p.colors.forEach((c) => {
        if (!colorMap.has(c.name)) colorMap.set(c.name, c.hex);
      });
    });

    const sizeOrder = [
      'P',
      'M',
      'G',
      'GG',
      'XG',
      '36',
      '38',
      '39',
      '40',
      '41',
      '42',
      '43',
      '44',
      '46',
      '90',
      '95',
      '100',
      '105',
      'Único',
    ];

    const sortedSizes = Array.from(sizeSet).sort((a, b) => {
      const ia = sizeOrder.indexOf(a);
      const ib = sizeOrder.indexOf(b);
      if (ia === -1 && ib === -1) return a.localeCompare(b);
      if (ia === -1) return 1;
      if (ib === -1) return -1;
      return ia - ib;
    });

    return {
      categories: Array.from(categoryMap.keys()).sort((a, b) => a.localeCompare(b, 'pt-BR')),
      sizes: sortedSizes,
      colors: Array.from(colorMap.entries()).map(([name, hex]) => ({ name, hex })),
    };
  }, [baseProducts]);

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    const result = baseProducts.filter((product) => {
      if (selectedDeptFilter !== 'all' && product.department !== selectedDeptFilter) {
        return false;
      }
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.categoryLabel)
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !product.sizes.some((s) => selectedSizes.includes(s))
      ) {
        return false;
      }
      if (
        selectedColors.length > 0 &&
        !product.colors.some((c) => selectedColors.includes(c.name))
      ) {
        return false;
      }
      if (!matchesPriceRange(getEffectivePrice(product), priceRange)) {
        return false;
      }
      return true;
    });

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return getEffectivePrice(a) - getEffectivePrice(b);
        case 'price-desc':
          return getEffectivePrice(b) - getEffectivePrice(a);
        case 'discount-desc':
          return getDiscountPercentage(b) - getDiscountPercentage(a);
        case 'alpha-asc':
          return a.name.localeCompare(b.name, 'pt-BR');
        case 'recent':
        default:
          return b.createdAtOrder - a.createdAtOrder;
      }
    });
  }, [
    baseProducts,
    selectedDeptFilter,
    selectedCategories,
    selectedSizes,
    selectedColors,
    priceRange,
    sortBy,
  ]);

  // Page header & SEO metadata
  const pageHeader = useMemo(() => {
    if (mode === 'department') {
      if (activeDepartment === 'masculino') {
        return {
          eyebrow: 'Departamento Masculino',
          title: 'Moda Masculina',
          description:
            'Camisetas em algodão nobre, camisas de linho puro, calças chino, bermudas de alfaiataria leve, calçados e acessórios masculinos.',
          breadcrumbs: [{ label: 'Masculino' }] as BreadcrumbItem[],
        };
      }
      return {
        eyebrow: 'Departamento Feminino',
        title: 'Moda Feminina',
        description:
          'Blusas fluidas, vestidos midi, calças de cintura alta, conjuntos coordenados, bolsas estruturadas e acessórios femininos.',
        breadcrumbs: [{ label: 'Feminino' }] as BreadcrumbItem[],
      };
    }

    if (mode === 'category') {
      const deptLabel = activeDepartment === 'masculino' ? 'Masculino' : 'Feminino';
      const deptLink = activeDepartment === 'masculino' ? '/masculino' : '/feminino';
      return {
        eyebrow: `Coleção ${deptLabel}`,
        title: categoryMetadata ? categoryMetadata.name : 'Categoria',
        description:
          categoryMetadata?.description ??
          'Explore as peças selecionadas desta categoria.',
        breadcrumbs: [
          { label: deptLabel, to: deptLink },
          { label: categoryMetadata?.name ?? 'Categoria' },
        ] as BreadcrumbItem[],
      };
    }

    if (mode === 'novidades') {
      return {
        eyebrow: 'Lançamentos',
        title: 'Novidades da TS',
        description:
          'Peças recém-chegadas às linhas masculina e feminina em tecidos naturais e tons atemporais.',
        breadcrumbs: [{ label: 'Novidades' }] as BreadcrumbItem[],
      };
    }

    if (mode === 'promocoes') {
      return {
        eyebrow: 'Condições Demonstrativas',
        title: 'Promoções Selecionadas',
        description:
          'Confira peças masculinas e femininas com descontos demonstrativos no catálogo da TS.',
        breadcrumbs: [{ label: 'Promoções' }] as BreadcrumbItem[],
      };
    }

    if (mode === 'acessorios') {
      return {
        eyebrow: 'Complementos TS',
        title: 'Acessórios & Bolsas',
        description:
          'Cintos em couro, relógios minimalistas, bolsas estruturadas, colares e óculos solares que finalizam o visual.',
        breadcrumbs: [{ label: 'Acessórios' }] as BreadcrumbItem[],
      };
    }

    return {
      eyebrow: 'Pesquisa no Catálogo',
      title: urlQuery ? `Resultados para “${urlQuery}”` : 'Explorar Catálogo',
      description:
        'Pesquise por nome da peça, tecido ou categoria nas coleções masculina e feminina.',
      breadcrumbs: [{ label: 'Busca' }] as BreadcrumbItem[],
    };
  }, [mode, activeDepartment, categoryMetadata, urlQuery]);

  useEffect(() => {
    document.title = `${pageHeader.title} | TS Moda Masculina e Feminina`;
  }, [pageHeader.title]);

  const toggleArrayValue = (
    value: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange('all');
    setSelectedDeptFilter('all');
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    (priceRange !== 'all' ? 1 : 0) +
    (selectedDeptFilter !== 'all' ? 1 : 0);

  const departmentSubcategories =
    activeDepartment === 'masculino'
      ? MALE_CATEGORIES
      : activeDepartment === 'feminino'
      ? FEMALE_CATEGORIES
      : null;

  // Invalid category route check
  if (mode === 'category' && !categoryMetadata) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-editorial text-4xl text-[#62594F]">Categoria não encontrada</h1>
        <p className="text-sm text-[#817568]">
          A categoria solicitada não existe ou foi movida. Explore nossas categorias oficiais abaixo.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/masculino"
            className="px-6 py-3 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em]"
          >
            Ver Masculino
          </Link>
          <Link
            to="/feminino"
            className="px-6 py-3 bg-white border border-[#A99B89] text-[#62594F] text-xs uppercase tracking-[0.16em]"
          >
            Ver Feminino
          </Link>
        </div>
      </div>
    );
  }

  const renderFilterSections = () => (
    <div className="space-y-7">
      {/* Department filter when viewing cross-department pages */}
      {!activeDepartment && (
        <div className="space-y-3">
          <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
            Departamento
          </h3>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: 'Todos' },
                { key: 'masculino', label: 'Masculino' },
                { key: 'feminino', label: 'Feminino' },
              ] as const
            ).map((dept) => (
              <button
                key={dept.key}
                type="button"
                onClick={() => setSelectedDeptFilter(dept.key)}
                className={`px-3 py-1.5 text-xs border transition-colors ${
                  selectedDeptFilter === dept.key
                    ? 'bg-[#62594F] text-[#F8F5EF] border-[#62594F]'
                    : 'bg-white text-[#62594F] border-[#EAE3D8] hover:border-[#C2A36E]'
                }`}
              >
                {dept.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter */}
      {availableFacetOptions.categories.length > 1 && (
        <div className="space-y-3">
          <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
            Categoria
          </h3>
          <div className="space-y-2">
            {availableFacetOptions.categories.map((catName) => {
              const checked = selectedCategories.includes(catName);
              return (
                <label
                  key={catName}
                  className="flex items-center gap-2.5 text-sm text-[#817568] hover:text-[#62594F] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleArrayValue(catName, setSelectedCategories)}
                    className="h-4 w-4 accent-[#62594F] border-[#A99B89]"
                  />
                  <span className={checked ? 'font-medium text-[#62594F]' : ''}>
                    {catName}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Size Filter */}
      {availableFacetOptions.sizes.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
            Tamanho
          </h3>
          <div className="flex flex-wrap gap-2">
            {availableFacetOptions.sizes.map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleArrayValue(size, setSelectedSizes)}
                  className={`min-w-10 px-2.5 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#62594F] text-[#F8F5EF] border-[#62594F]'
                      : 'bg-white text-[#62594F] border-[#EAE3D8] hover:border-[#C2A36E]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Color Filter */}
      {availableFacetOptions.colors.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
            Cor
          </h3>
          <div className="space-y-2">
            {availableFacetOptions.colors.map((color) => {
              const active = selectedColors.includes(color.name);
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => toggleArrayValue(color.name, setSelectedColors)}
                  className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 text-left text-xs border transition-colors ${
                    active
                      ? 'bg-[#EAE3D8]/75 border-[#C2A36E] text-[#62594F] font-semibold'
                      : 'bg-white border-[#EAE3D8] text-[#817568] hover:border-[#A99B89]'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-[#A99B89] shrink-0"
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className="truncate">{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Range Filter */}
      <div className="space-y-3">
        <h3 className="text-xs font-sans-ui uppercase tracking-[0.18em] font-semibold text-[#62594F]">
          Faixa de Preço
        </h3>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <label
              key={range.key}
              className="flex items-center gap-2.5 text-sm text-[#817568] hover:text-[#62594F] cursor-pointer"
            >
              <input
                type="radio"
                name="ts-price-range"
                checked={priceRange === range.key}
                onChange={() => setPriceRange(range.key)}
                className="h-4 w-4 accent-[#62594F]"
              />
              <span className={priceRange === range.key ? 'font-medium text-[#62594F]' : ''}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 bg-[#EAE3D8] text-xs uppercase tracking-[0.14em] font-medium text-[#62594F] hover:bg-[#D7B982]/45 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Limpar filtros ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Breadcrumbs items={pageHeader.breadcrumbs} />

      {/* Page Editorial Intro */}
      <header className="pb-8 border-b border-[#EAE3D8] space-y-4">
        <div className="space-y-2 max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#C2A36E] font-medium">
            {pageHeader.eyebrow}
          </span>
          <h1 className="font-editorial text-3xl sm:text-5xl font-medium text-[#62594F]">
            {pageHeader.title}
          </h1>
          <p className="text-sm sm:text-base text-[#817568] leading-relaxed">
            {pageHeader.description}
          </p>
        </div>

        {/* Direct Search Box on /busca */}
        {mode === 'busca' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchParams(
                localSearchInput.trim() ? { q: localSearchInput.trim() } : {}
              );
            }}
            className="pt-2 max-w-xl flex gap-2"
          >
            <div className="flex-1 flex items-center bg-white border border-[#EAE3D8] px-3.5 py-2.5 focus-within:border-[#C2A36E]">
              <Search className="w-4 h-4 text-[#A99B89] mr-2.5 shrink-0" />
              <input
                type="search"
                value={localSearchInput}
                onChange={(e) => setLocalSearchInput(e.target.value)}
                placeholder="Digite o nome da peça ou categoria..."
                className="w-full text-sm text-[#62594F] placeholder:text-[#A99B89] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors"
            >
              Buscar
            </button>
          </form>
        )}

        {/* Quick Subcategory Navigation Strip for Department/Category views */}
        {departmentSubcategories && (
          <div className="pt-3 flex items-center gap-2 overflow-x-auto pb-1">
            <Link
              to={`/${activeDepartment}`}
              className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] shrink-0 border transition-colors ${
                mode === 'department'
                  ? 'bg-[#62594F] text-[#F8F5EF] border-[#62594F]'
                  : 'bg-white text-[#62594F] border-[#EAE3D8] hover:border-[#C2A36E]'
              }`}
            >
              Ver Tudo
            </Link>
            {departmentSubcategories.map((sub) => {
              const isCurrent = mode === 'category' && activeCategorySlug === sub.slug;
              return (
                <Link
                  key={sub.id}
                  to={`/categoria/${sub.department}/${sub.slug}`}
                  className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.14em] shrink-0 border transition-colors ${
                    isCurrent
                      ? 'bg-[#62594F] text-[#F8F5EF] border-[#62594F]'
                      : 'bg-white text-[#62594F] border-[#EAE3D8] hover:border-[#C2A36E]'
                  }`}
                >
                  {sub.name}
                </Link>
              );
            })}
          </div>
        )}
      </header>

      {/* Toolbar: Product Count, Mobile Filter Trigger & Sorting */}
      <div className="py-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE3D8]">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#EAE3D8] text-xs uppercase tracking-[0.14em] font-medium text-[#62594F]"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#C2A36E]" />
            Filtros
            {activeFilterCount > 0 && (
              <span className="px-1.5 py-0.5 bg-[#62594F] text-[#F8F5EF] text-[10px] rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          <p className="text-xs sm:text-sm text-[#817568]" data-testid="catalog-product-count">
            Exibindo <strong className="text-[#62594F]">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'produto' : 'produtos'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label
            htmlFor="catalog-sort"
            className="text-xs uppercase tracking-[0.14em] text-[#817568] hidden sm:inline"
          >
            Ordenar por:
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-white border border-[#EAE3D8] px-3 py-2 text-xs sm:text-sm text-[#62594F] focus:outline-none focus:border-[#C2A36E]"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilterCount > 0 && (
        <div className="pt-4 flex flex-wrap items-center gap-2">
          {selectedDeptFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedDeptFilter('all')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EAE3D8] text-xs text-[#62594F]"
            >
              <span className="capitalize">Depto: {selectedDeptFilter}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {selectedCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => toggleArrayValue(cat, setSelectedCategories)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EAE3D8] text-xs text-[#62594F]"
            >
              <span>{cat}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          {selectedSizes.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleArrayValue(size, setSelectedSizes)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EAE3D8] text-xs text-[#62594F]"
            >
              <span>Tam: {size}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          {selectedColors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => toggleArrayValue(color, setSelectedColors)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EAE3D8] text-xs text-[#62594F]"
            >
              <span>Cor: {color}</span>
              <X className="w-3 h-3" />
            </button>
          ))}
          {priceRange !== 'all' && (
            <button
              type="button"
              onClick={() => setPriceRange('all')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EAE3D8] text-xs text-[#62594F]"
            >
              <span>{PRICE_RANGES.find((r) => r.key === priceRange)?.label}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-xs underline text-[#817568] hover:text-[#62594F] ml-1"
          >
            Limpar todos
          </button>
        </div>
      )}

      {/* Main Layout: Desktop Filters Sidebar + Product Grid */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3 pr-2" aria-label="Filtros do catálogo">
          <div className="sticky top-28 bg-white border border-[#EAE3D8] p-5">
            {renderFilterSections()}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white border border-[#EAE3D8] p-10 sm:p-14 text-center space-y-4">
              <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#62594F]">
                Nenhuma peça encontrada com esses critérios
              </h2>
              <p className="text-sm text-[#817568] max-w-md mx-auto">
                {activeFilterCount > 0
                  ? 'Experimente remover alguns dos filtros selecionados para visualizar mais opções da nossa coleção.'
                  : 'Não encontramos resultados exatos para sua pesquisa. Que tal explorar uma das nossas categorias principais?'}
              </p>

              <div className="pt-3 flex flex-wrap justify-center gap-3">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="px-6 py-2.5 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#463E36] transition-colors"
                  >
                    Limpar filtros
                  </button>
                )}
                {ALL_CATEGORIES.slice(0, 4).map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/categoria/${cat.department}/${cat.slug}`}
                    className="px-4 py-2.5 bg-[#F8F5EF] border border-[#EAE3D8] hover:border-[#C2A36E] text-xs uppercase tracking-[0.14em] text-[#62594F]"
                  >
                    {cat.name} ({cat.department === 'masculino' ? 'Masc' : 'Fem'})
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Off-Canvas Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
          <div
            className="fixed inset-0 bg-[#62594F]/35 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="relative w-full max-w-sm bg-[#F8F5EF] h-full shadow-xl flex flex-col justify-between z-10"
            aria-label="Filtros mobile"
          >
            <div className="p-4 bg-white border-b border-[#EAE3D8] flex items-center justify-between">
              <h2 className="font-editorial text-2xl font-medium text-[#62594F]">
                Filtrar Peças
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 text-[#62594F]"
                aria-label="Fechar filtros"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">{renderFilterSections()}</div>

            <div className="p-4 bg-white border-t border-[#EAE3D8] flex gap-3">
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="w-1/2 py-3 border border-[#EAE3D8] text-xs uppercase tracking-[0.14em] text-[#62594F]"
                >
                  Limpar
                </button>
              )}
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className={`${
                  activeFilterCount > 0 ? 'w-1/2' : 'w-full'
                } py-3 bg-[#62594F] text-[#F8F5EF] text-xs uppercase tracking-[0.16em] font-medium`}
              >
                Ver {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'peça' : 'peças'}
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
