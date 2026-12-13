export const store = {
  name: "Protótipo",
  tagline: "Pequenas escolhas. Grandes descobertas.",
  description:
    "Moda feminina e masculina para vestir sua essência. Peças versáteis, escolhas leves e estilo para todos os dias.",
  email: "oi@prototipo.exemplo",
  phone: "(11) 99999-0000",
  address: "Rua das Flores, 123 · São Paulo, SP",
  instagram: "@prototipo.exemplo",
};
export const categories = ["Todos", "Feminino", "Masculino", "Acessórios", "Essenciais"];
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  rating: string;
  badge: string;
  image: number;
  colors: string[];
  sizes: string[];
  description: string;
}
export const products: Product[] = [
  {
    id: 1,
    name: "Blazer de linho Essential",
    category: "Feminino",
    price: 189.9,
    oldPrice: 249.9,
    rating: "4.9",
    badge: "MAIS VENDIDO",
    image: 0,
    colors: ["Creme", "Caramelo"],
    sizes: ["P", "M", "G"],
    description:
      "Elegância sem esforço. Blazer de inspiração em linho, com caimento leve e uma modelagem versátil para acompanhar todos os seus planos. Produto fictício; a foto ilustra o modelo, não altera conforme a cor.",
  },
  {
    id: 2,
    name: "Camisa de linho Leve",
    category: "Masculino",
    price: 119.9,
    oldPrice: 159.9,
    rating: "4.8",
    badge: "",
    image: 1,
    colors: ["Sálvia", "Creme"],
    sizes: ["P", "M", "G", "GG"],
    description:
      "Leveza e personalidade para os dias de sol. Camisa masculina de mangas curtas com textura natural e modelagem confortável. Produto demonstrativo.",
  },
  {
    id: 3,
    name: "Bolsa de ombro Essential",
    category: "Acessórios",
    price: 89.9,
    oldPrice: 119.9,
    rating: "4.9",
    badge: "NOVIDADE",
    image: 2,
    colors: ["Caramelo", "Creme"],
    sizes: ["Único"],
    description:
      "Minimalista, versátil e cheia de personalidade. Uma bolsa de ombro para acompanhar seus planos do dia a dia. Produto fictício.",
  },
  {
    id: 4,
    name: "Vestido midi Aurora",
    category: "Feminino",
    price: 159.9,
    oldPrice: 219.9,
    rating: "4.9",
    badge: "",
    image: 3,
    colors: ["Terracota", "Creme"],
    sizes: ["P", "M", "G"],
    description:
      "Um vestido para viver momentos leves. Silhueta fluida, comprimento midi e delicadeza em cada detalhe. Imagem e características demonstrativas.",
  },
  {
    id: 5,
    name: "Tênis casual Urban",
    category: "Masculino",
    price: 179.9,
    oldPrice: 229.9,
    rating: "4.8",
    badge: "",
    image: 4,
    colors: ["Branco", "Creme"],
    sizes: ["38", "39", "40", "41", "42", "43"],
    description:
      "O complemento perfeito para seus looks casuais. Linhas minimalistas e inspiração em couro para um visual atemporal. Produto fictício.",
  },
  {
    id: 6,
    name: "Calça pantalona Natural",
    category: "Feminino",
    price: 139.9,
    oldPrice: 179.9,
    rating: "4.9",
    badge: "FAVORITO",
    image: 5,
    colors: ["Areia", "Creme"],
    sizes: ["36", "38", "40", "42", "44"],
    description:
      "Conforto que veste bem. Cintura alta e pernas amplas para uma silhueta elegante e descontraída. Produto demonstrativo.",
  },
  {
    id: 7,
    name: "Camiseta algodão Leve",
    category: "Essenciais",
    price: 49.9,
    oldPrice: 69.9,
    rating: "4.8",
    badge: "",
    image: 6,
    colors: ["Sálvia", "Creme", "Rosa"],
    sizes: ["P", "M", "G", "GG"],
    description:
      "O básico que faz a diferença. Camiseta unissex de toque suave com modelagem confortável e cores fáceis de combinar. Produto demonstrativo.",
  },
  {
    id: 8,
    name: "Polo clássica Everyday",
    category: "Masculino",
    price: 99.9,
    oldPrice: 139.9,
    rating: "4.9",
    badge: "",
    image: 7,
    colors: ["Marinho", "Creme"],
    sizes: ["P", "M", "G", "GG"],
    description:
      "Um clássico para todos os dias. Polo masculina com acabamento refinado e estilo versátil. Produto fictício, sem estoque ou venda real.",
  },
];
export interface CartItem {
  key: string;
  productId: number;
  color: string;
  size: string;
  quantity: number;
}
export function addToCart(
  cart: CartItem[],
  productId: number,
  color: string,
  size: string,
  quantity = 1,
): CartItem[] {
  const key = `${productId}-${color}-${size}`;
  const existing = cart.find((item) => item.key === key);
  return existing
    ? cart.map((item) =>
        item.key === key ? { ...item, quantity: item.quantity + quantity } : item,
      )
    : [...cart, { key, productId, color, size, quantity }];
}
export function setQuantity(cart: CartItem[], key: string, quantity: number) {
  return quantity <= 0
    ? cart.filter((item) => item.key !== key)
    : cart.map((item) => (item.key === key ? { ...item, quantity } : item));
}
export function subtotal(cart: CartItem[]) {
  return (
    Math.round(
      cart.reduce(
        (sum, item) =>
          sum + (products.find((p) => p.id === item.productId)?.price ?? 0) * item.quantity,
        0,
      ) * 100,
    ) / 100
  );
}
const normalized = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function filterProducts(
  query: string,
  category: string,
  sort: string,
  sale: boolean,
  maximum: number,
) {
  const result = products.filter(
    (p) =>
      (category === "Todos" || p.category === category) &&
      normalized(p.name).includes(normalized(query)) &&
      (!sale || p.oldPrice > p.price) &&
      p.price <= maximum,
  );
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  return result;
}
export const money = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
