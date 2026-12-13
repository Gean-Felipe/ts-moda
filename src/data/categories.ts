import type { CategoryInfo, CategorySlug, Department } from '../types/store';

export const MALE_CATEGORIES: CategoryInfo[] = [
  {
    id: 'masc-camisetas',
    slug: 'camisetas',
    department: 'masculino',
    name: 'Camisetas',
    shortSubtitle: 'Algodão nobre & tricot leve',
    description:
      'Camisetas e polos em algodão penteado e tricot texturizado, com caimento equilibrado e toque macio para o dia a dia.',
    image: '/images/categories/masc-camisetas.jpg',
  },
  {
    id: 'masc-camisas',
    slug: 'camisas',
    department: 'masculino',
    name: 'Camisas',
    shortSubtitle: 'Linho puro & oxford contemporâneo',
    description:
      'Camisas de manga longa e curta em linho natural e algodão respirável, pensadas para transitar entre ocasiões casuais e formais.',
    image: '/images/categories/masc-camisas.jpg',
  },
  {
    id: 'masc-calcas',
    slug: 'calcas',
    department: 'masculino',
    name: 'Calças',
    shortSubtitle: 'Chinos & alfaiataria reta',
    description:
      'Calças masculinas com corte preciso, cintura confortável e tecidos estruturados em tons versáteis.',
    image: '/images/categories/masc-calcas.jpg',
  },
  {
    id: 'masc-bermudas',
    slug: 'bermudas',
    department: 'masculino',
    name: 'Bermudas',
    shortSubtitle: 'Linho & sarja amaciada',
    description:
      'Bermudas de alfaiataria leve e chino com comprimento acima do joelho e acabamento refinado.',
    image: '/images/categories/masc-bermudas.jpg',
  },
  {
    id: 'masc-calcados',
    slug: 'calcados',
    department: 'masculino',
    name: 'Calçados',
    shortSubtitle: 'Mocassins & casuais em couro',
    description:
      'Calçados masculinos desenvolvidos para conforto prolongado e combinação natural com peças de linho e sarja.',
    image: '/images/categories/masc-calcados.jpg',
  },
  {
    id: 'masc-acessorios',
    slug: 'acessorios',
    department: 'masculino',
    name: 'Acessórios',
    shortSubtitle: 'Couro legítimo & relojoaria clássica',
    description:
      'Cintos, relógios e complementos discretos que finalizam o visual masculino com sobriedade.',
    image: '/images/categories/masc-acessorios.jpg',
  },
];

export const FEMALE_CATEGORIES: CategoryInfo[] = [
  {
    id: 'fem-blusas',
    slug: 'blusas',
    department: 'feminino',
    name: 'Blusas',
    shortSubtitle: 'Drapeados suaves & tricot fino',
    description:
      'Blusas femininas com modelagens fluidas, texturas delicadas e paleta luminosa em marfim, areia e champagne.',
    image: '/images/categories/fem-blusas.jpg',
  },
  {
    id: 'fem-vestidos',
    slug: 'vestidos',
    department: 'feminino',
    name: 'Vestidos',
    shortSubtitle: 'Comprimentos midi & caimento natural',
    description:
      'Vestidos contemporâneos com movimento leve, recortes limpos e tecidos frescos para diferentes momentos.',
    image: '/images/categories/fem-vestidos.jpg',
  },
  {
    id: 'fem-calcas',
    slug: 'calcas',
    department: 'feminino',
    name: 'Calças',
    shortSubtitle: 'Pantalonas & cintura alta',
    description:
      'Calças de alfaiataria feminina com pregas sutis, silhueta alongada e excelente estrutura.',
    image: '/images/categories/fem-calcas.jpg',
  },
  {
    id: 'fem-conjuntos',
    slug: 'conjuntos',
    department: 'feminino',
    name: 'Conjuntos',
    shortSubtitle: 'Coordenados de alfaiataria leve',
    description:
      'Conjuntos coordenados em linho e viscose estruturada que multiplicam possibilidades no guarda-roupa.',
    image: '/images/categories/fem-conjuntos.jpg',
  },
  {
    id: 'fem-bolsas',
    slug: 'bolsas',
    department: 'feminino',
    name: 'Bolsas',
    shortSubtitle: 'Design estruturado & tons neutros',
    description:
      'Bolsas de mão e tiracolo com linhas arquitetônicas, ferragens discretas e compartimentos funcionais.',
    image: '/images/categories/fem-bolsas.jpg',
  },
  {
    id: 'fem-acessorios',
    slug: 'acessorios',
    department: 'feminino',
    name: 'Acessórios',
    shortSubtitle: 'Banho dourado & óculos solares',
    description:
      'Colares, brincos e óculos com estética atemporal para iluminar produções minimalistas.',
    image: '/images/categories/fem-acessorios.jpg',
  },
];

export const ALL_CATEGORIES: CategoryInfo[] = [...MALE_CATEGORIES, ...FEMALE_CATEGORIES];

export function findCategoryInfo(
  department: Department,
  slug: CategorySlug | string
): CategoryInfo | undefined {
  return ALL_CATEGORIES.find(
    (cat) => cat.department === department && cat.slug === slug
  );
}
