import type { Product } from '../types/store';

const brlFormatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

export function formatCurrency(value: number): string {
  return brlFormatter.format(value);
}

export function getEffectivePrice(product: Product): number {
  return product.promotionalPrice ?? product.price;
}

export function getDiscountPercentage(product: Product): number {
  if (!product.promotionalPrice || product.promotionalPrice >= product.price) {
    return 0;
  }
  return Math.round(((product.price - product.promotionalPrice) / product.price) * 100);
}

export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}
