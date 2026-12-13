import { useState } from "react";
import { getRouteApi, useHydrated } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import {
  Search,
  ShoppingBag,
  Heart,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Truck,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  SlidersHorizontal,
  X,
  Plus,
  Minus,
  Trash2,
  Star,
  Menu,
  Instagram,
  Package,
  Headphones,
  Shirt,
  House,
  Flower2,
  Check,
  RotateCcw,
} from "lucide-react";
import {
  store,
  categories,
  products,
  money,
  filterProducts,
  addToCart,
  setQuantity,
  subtotal,
  type Product,
  type CartItem,
} from "@/data/store";
import { bannerUrl, productImages } from "@/assets/media";
const route = getRouteApi("/");
const categoryIcons = [Sparkles, Flower2, Shirt, ShoppingBag, Heart];
function Brand() {
  return (
    <span className="brand">
      {store.name}
      <span className="brand-dot">.</span>
    </span>
  );
}
function Modal({
  open,
  close,
  title,
  description,
  children,
  drawer = false,
}: {
  open: boolean;
  close: () => void;
  title: string;
  description: string;
  children: React.ReactNode;
  drawer?: boolean;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(value) => !value && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content className={drawer ? "cart-drawer" : "store-modal"}>
          <Dialog.Title className="modal-title">{title}</Dialog.Title>
          <Dialog.Description className="modal-description">{description}</Dialog.Description>
          <Dialog.Close className="icon-button modal-close" aria-label="Fechar janela">
            <X size={22} />
          </Dialog.Close>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Storefront() {
  const state = route.useSearch();
  const navigate = route.useNavigate();
  const hydrated = useHydrated();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [quantity, updateQuantity] = useState(1);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [notice, setNotice] = useState("");
  const update = (patch: Partial<typeof state>) =>
    navigate({
      to: ".",
      search: (prev) => ({ ...prev, ...patch }),
      replace: true,
      resetScroll: false,
    });
  const category = categories.includes(state.category) ? state.category : "Todos";
  const filtered = filterProducts(
    state.q,
    category,
    state.sort,
    state.sale,
    Math.max(0, state.max),
  ).filter((p) => !favoritesOnly || favorites.includes(p.id));
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const openProduct = (product: Product) => {
    setSelected(product);
    setColor(product.colors[0] ?? "");
    setSize(product.sizes[0] ?? "");
    updateQuantity(1);
  };
  const browse = (newCategory = "Todos") => {
    update({ category: newCategory, q: "" });
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };
  const favorite = (id: number) =>
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
    );
  return (
    <div className="store-page">
      <div className="announcement">
        <Sparkles size={13} />
        <span>Pequenas descobertas, grandes motivos para sorrir.</span>
        <span className="announcement-tag">LOJA DEMONSTRATIVA</span>
      </div>
      <header className="store-header">
        <div className="container header-main">
          <button
            className="icon-button mobile-menu"
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>
          <button
            className="brand-button"
            aria-label="Página inicial"
            onClick={() => {
              setFavoritesOnly(false);
              update({ q: "", category: "Todos", sort: "featured", sale: false, max: 200 });
            }}
          >
            <Brand />
          </button>
          <div className="header-search">
            <Search size={19} />
            <input
              aria-label="Pesquisar produtos"
              placeholder="O que você quer descobrir hoje?"
              value={state.q}
              onChange={(e) => update({ q: e.target.value })}
            />
            <span className="search-hint">Buscar</span>
          </div>
          <div className="header-actions">
            <button
              className="icon-button favorites-button"
              aria-label="Ver favoritos"
              aria-pressed={favoritesOnly}
              onClick={() => {
                setFavoritesOnly(!favoritesOnly);
                document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Heart size={22} />
            </button>
            <button
              className="cart-button"
              aria-label={`Abrir carrinho, ${count} itens`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={22} />
              <span className="cart-label">Minha sacola</span>
              <span className="cart-count">{count}</span>
            </button>
          </div>
        </div>
        <nav className="container desktop-nav" aria-label="Navegação principal">
          <div className="nav-links">
            {categories.map((c) => (
              <button
                className={category === c ? "nav-link active" : "nav-link"}
                key={c}
                onClick={() => browse(c)}
              >
                {c === "Todos" ? "Todos os produtos" : c}
              </button>
            ))}
            <button
              className="nav-link offers"
              onClick={() => {
                update({ sale: true });
                document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              Ofertas <span>♥</span>
            </button>
          </div>
          <button
            className="nav-contact"
            onClick={() =>
              setNotice(
                "O atendimento por WhatsApp é apenas ilustrativo. Nenhuma mensagem será enviada nesta demonstração.",
              )
            }
          >
            <MessageCircle size={16} /> Precisa de ajuda?
          </button>
        </nav>
      </header>
      <main>
        <section className="container hero-wrap">
          <div className="hero">
            <img
              src={bannerUrl}
              alt="Coleção de moda feminina e masculina em tons naturais"
              width={1536}
              height={864}
              fetchPriority="high"
              className="hero-image"
            />
            <div className="hero-content">
              <span className="eyebrow">
                <span /> O EXTRAORDINÁRIO ESTÁ NO DIA A DIA
              </span>
              <h1>
                Seu estilo.
                <br />
                Sua melhor <em>versão.</em>
              </h1>
              <p>{store.description}</p>
              <button className="primary-button" onClick={() => browse()}>
                Encontre seu próximo favorito <ArrowRight size={18} />
              </button>
              <div className="hero-bottom">
                <span className="mini-stars">★★★★★</span> Escolhidos com carinho, para você.
              </div>
            </div>
            <div className="hero-sticker">
              <Sparkles size={19} />
              <span>
                Vista o que
                <br />
                <strong>faz você feliz.</strong>
              </span>
            </div>
          </div>
          <div className="benefits">
            <div>
              <Truck />
              <span>
                <strong>Entrega para todo o Brasil</strong>
                <small>Seu favorito, pertinho de você</small>
              </span>
            </div>
            <div>
              <ShieldCheck />
              <span>
                <strong>Compre com tranquilidade</strong>
                <small>Cuidado em cada detalhe</small>
              </span>
            </div>
            <div>
              <Package />
              <span>
                <strong>Uma seleção especial</strong>
                <small>Qualidade que surpreende</small>
              </span>
            </div>
            <div>
              <MessageCircle />
              <span>
                <strong>Atendimento de verdade</strong>
                <small>Uma conversa resolve</small>
              </span>
            </div>
          </div>
        </section>
        <section className="container categories-section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">TEM UM MUNDO PARA DESCOBRIR</span>
              <h2>Qual é a sua vibe hoje?</h2>
            </div>
            <span className="section-note">Encontre o que combina com você.</span>
          </div>
          <div className="category-grid">
            {categories.map((c, index) => {
              const Icon = categoryIcons[index] ?? Sparkles;
              return (
                <button
                  key={c}
                  className={`category-tile category-${index} ${category === c ? "selected" : ""}`}
                  onClick={() => browse(c)}
                >
                  <span className="category-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </span>
                  <span>{c === "Todos" ? "Todas as descobertas" : c}</span>
                  <ArrowUpRight size={17} />
                </button>
              );
            })}
          </div>
        </section>
        <section className="container catalog-section" id="catalogo">
          <div className="section-heading catalog-heading">
            <div>
              <span className="eyebrow">UMA CURADORIA FEITA PARA VOCÊ</span>
              <h2>
                {favoritesOnly
                  ? "Seus favoritos"
                  : category === "Todos"
                    ? "Favoritos do seu estilo"
                    : category}
                <span className="heading-dot">.</span>
              </h2>
              <p>Peças que combinam com a sua essência.</p>
            </div>
            <button
              className="text-button"
              onClick={() => {
                setFavoritesOnly(false);
                update({ q: "", category: "Todos", sale: false, max: 200 });
              }}
            >
              Ver todos os produtos <ArrowRight size={17} />
            </button>
          </div>
          <div className="catalog-toolbar">
            <div className="catalog-tabs">
              <button
                className={!state.sale ? "catalog-tab selected" : "catalog-tab"}
                onClick={() => update({ sale: false })}
              >
                Todos os produtos
              </button>
              <button
                className={state.sale ? "catalog-tab selected" : "catalog-tab"}
                onClick={() => update({ sale: true })}
              >
                Em promoção <span className="sale-dot" />
              </button>
            </div>
            <div className="toolbar-right">
              <span className="result-count">{filtered.length} produtos</span>
              <button
                className={`filter-button ${filtersOpen ? "selected" : ""}`}
                aria-expanded={filtersOpen}
                onClick={() => setFiltersOpen(!filtersOpen)}
              >
                <SlidersHorizontal size={16} />
                Filtros
              </button>
              <div className="sort-control">
                <select
                  aria-label="Ordenar produtos"
                  value={state.sort}
                  onChange={(e) => update({ sort: e.target.value })}
                >
                  <option value="featured">Mais relevantes</option>
                  <option value="price-asc">Menor preço</option>
                  <option value="price-desc">Maior preço</option>
                  <option value="name">Nome: A a Z</option>
                </select>
                <ChevronDown size={15} />
              </div>
            </div>
          </div>
          {filtersOpen && (
            <div className="filter-panel">
              <label>
                Categoria
                <select
                  aria-label="Filtrar categoria"
                  value={category}
                  onChange={(e) => update({ category: e.target.value })}
                >
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label>
                Preço máximo: {money(state.max)}
                <input
                  aria-label="Preço máximo"
                  type="range"
                  min="0"
                  max="200"
                  step="10"
                  value={state.max}
                  onChange={(e) => update({ max: Number(e.target.value) })}
                />
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={state.sale}
                  onChange={(e) => update({ sale: e.target.checked })}
                />
                Somente promoções
              </label>
              <button
                className="text-button"
                onClick={() => {
                  setFavoritesOnly(false);
                  update({ q: "", category: "Todos", sort: "featured", sale: false, max: 200 });
                }}
              >
                <RotateCcw size={15} />
                Limpar filtros
              </button>
            </div>
          )}
          {state.q && (
            <p className="search-result">
              Resultados para “{state.q}”{" "}
              <button onClick={() => update({ q: "" })} aria-label="Limpar pesquisa">
                <X size={15} />
              </button>
            </p>
          )}
          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-photo">
                  <button
                    className="product-image-button"
                    aria-label={`Ver detalhes de ${product.name}`}
                    onClick={() => openProduct(product)}
                  >
                    <img
                      src={productImages[product.image]}
                      alt={product.name}
                      width={512}
                      height={512}
                      loading="lazy"
                    />
                  </button>
                  {product.badge && (
                    <span
                      className={`product-badge ${product.badge === "NOVIDADE" ? "new-badge" : ""}`}
                    >
                      {product.badge}
                    </span>
                  )}
                  <button
                    className={`favorite ${favorites.includes(product.id) ? "is-favorite" : ""}`}
                    aria-label={`Favoritar ${product.name}`}
                    aria-pressed={favorites.includes(product.id)}
                    onClick={() => favorite(product.id)}
                  >
                    <Heart
                      size={18}
                      fill={favorites.includes(product.id) ? "currentColor" : "none"}
                    />
                  </button>
                  <span className="discount">
                    −{Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </span>
                  <button
                    className="quick-add"
                    aria-label={`Adicionar ${product.name}`}
                    onClick={() => openProduct(product)}
                  >
                    <Plus size={19} />
                  </button>
                </div>
                <div className="product-meta">
                  <span>{product.category}</span>
                  <span className="rating">
                    <Star size={11} fill="currentColor" />
                    {product.rating}
                  </span>
                </div>
                <button className="product-name" onClick={() => openProduct(product)}>
                  {product.name}
                </button>
                <div className="price-line">
                  <strong>{money(product.price)}</strong>
                  <del>{money(product.oldPrice)}</del>
                </div>
                <p className="installments">ou 3x de {money(product.price / 3)} sem juros*</p>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <Search size={32} />
              <h3>Nenhuma descoberta por aqui.</h3>
              <p>Tente outra busca ou ajuste os filtros.</p>
              <button
                className="primary-button"
                onClick={() => {
                  setFavoritesOnly(false);
                  update({ q: "", category: "Todos", sale: false, max: 200 });
                }}
              >
                Ver todos os produtos
              </button>
            </div>
          )}
          <div className="catalog-end">
            <span />
            Feito para descobrir. Escolhido para encantar.
            <Sparkles size={16} />
            <span />
          </div>
        </section>
        <section className="container bottom-promo">
          <div>
            <span className="eyebrow">VAMOS CONVERSAR?</span>
            <h2>Uma ajudinha para escolher?</h2>
            <p>A gente adora ajudar você a encontrar o seu próximo favorito.</p>
          </div>
          <button
            className="primary-button"
            onClick={() =>
              setNotice(
                "O atendimento por WhatsApp é apenas ilustrativo. Nenhuma mensagem será enviada nesta demonstração.",
              )
            }
          >
            <MessageCircle size={19} />
            Fale com a gente <ArrowUpRight size={18} />
          </button>
        </section>
      </main>
      <footer>
        <div className="container footer-grid">
          <div>
            <Brand />
            <p>
              {store.tagline}
              <br />
              Descobertas que combinam com você.
            </p>
            <button
              className="social-button"
              aria-label="Instagram da loja"
              onClick={() =>
                setNotice(
                  `O perfil ${store.instagram} é fictício e serve apenas para ilustrar a loja.`,
                )
              }
            >
              <Instagram size={19} />
            </button>
          </div>
          <div>
            <h3>Explore a loja</h3>
            {categories.slice(1).map((c) => (
              <button key={c} onClick={() => browse(c)}>
                {c}
              </button>
            ))}
          </div>
          <div>
            <h3>Estamos por aqui</h3>
            <p>
              {store.email}
              <br />
              {store.phone}
              <br />
              Segunda a sexta, das 9h às 18h
            </p>
            <small>Informações de contato fictícias.</small>
          </div>
          <div>
            <h3>Feita com cuidado</h3>
            <p>
              Uma experiência simples,
              <br />
              do primeiro clique à sua escolha.
            </p>
            <span className="secure-note">
              <ShieldCheck size={17} /> Ambiente demonstrativo
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 {store.name}. Todos os direitos reservados.</span>
          <span>
            Protótipo demonstrativo · Nenhuma compra será realizada. *Condições fictícias.
          </span>
        </div>
      </footer>
      <button
        className="floating-contact"
        aria-label="Atendimento via WhatsApp"
        onClick={() =>
          setNotice(
            "O atendimento por WhatsApp é apenas ilustrativo. Nenhuma mensagem será enviada nesta demonstração.",
          )
        }
      >
        <MessageCircle size={25} />
      </button>
      {hydrated && (
        <span className="sr-only" data-testid="store-ready">
          Loja pronta para explorar
        </span>
      )}
      <Modal
        open={selected !== null}
        close={() => setSelected(null)}
        title={selected?.name ?? "Detalhes do produto"}
        description="Produto ilustrativo. Escolha suas opções para experimentar a sacola."
      >
        {selected && (
          <div className="detail-grid">
            <img src={productImages[selected.image]} alt={selected.name} width={512} height={512} />
            <div>
              <span className="eyebrow">{selected.category}</span>
              <p>{selected.description}</p>
              <div className="price-line detail-price">
                <strong>{money(selected.price)}</strong>
                <del>{money(selected.oldPrice)}</del>
              </div>
              <fieldset>
                <legend>Cor: {color}</legend>
                <div className="option-row">
                  {selected.colors.map((c) => (
                    <button
                      key={c}
                      className={`option-button ${c === color ? "selected" : ""}`}
                      onClick={() => setColor(c)}
                      aria-pressed={c === color}
                    >
                      {c === color && <Check size={13} />} {c}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>Tamanho</legend>
                <div className="option-row">
                  {selected.sizes.map((s) => (
                    <button
                      key={s}
                      className={`option-button ${s === size ? "selected" : ""}`}
                      onClick={() => setSize(s)}
                      aria-pressed={s === size}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="quantity-control">
                <button
                  aria-label="Diminuir quantidade"
                  onClick={() => updateQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={16} />
                </button>
                <span>{quantity}</span>
                <button
                  aria-label="Aumentar quantidade"
                  onClick={() => updateQuantity(quantity + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                className="primary-button wide"
                onClick={() => {
                  setCart((prev) => addToCart(prev, selected.id, color, size, quantity));
                  setSelected(null);
                  setCartOpen(true);
                }}
              >
                <ShoppingBag size={18} />
                Adicionar à sacola
              </button>
            </div>
          </div>
        )}
      </Modal>
      <Modal
        drawer
        open={cartOpen}
        close={() => setCartOpen(false)}
        title={`Sua sacola (${count})`}
        description="Seu carrinho é temporário. Esta loja não realiza vendas."
      >
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="empty-state">
              <ShoppingBag size={40} />
              <h3>Sua sacola espera por descobertas.</h3>
              <button className="primary-button" onClick={() => setCartOpen(false)}>
                Continuar explorando
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const p = products.find((product) => product.id === item.productId);
              if (!p) return null;
              return (
                <article className="cart-item" key={item.key}>
                  <img src={productImages[p.image]} alt={p.name} width={100} height={100} />
                  <div>
                    <h3>{p.name}</h3>
                    <p>
                      {item.color} · {item.size}
                    </p>
                    <strong>{money(p.price * item.quantity)}</strong>
                    <div className="cart-item-bottom">
                      <div className="quantity-control">
                        <button
                          aria-label={`Diminuir ${p.name}`}
                          onClick={() =>
                            setCart((prev) => setQuantity(prev, item.key, item.quantity - 1))
                          }
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          aria-label={`Aumentar ${p.name}`}
                          onClick={() =>
                            setCart((prev) => setQuantity(prev, item.key, item.quantity + 1))
                          }
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <button
                        className="icon-button"
                        aria-label={`Remover ${p.name}`}
                        onClick={() => setCart((prev) => setQuantity(prev, item.key, 0))}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-summary">
            <div>
              <span>Subtotal</span>
              <strong data-testid="cart-subtotal">{money(subtotal(cart))}</strong>
            </div>
            <p>Frete e pagamentos não são calculados neste protótipo.</p>
            <button
              className="primary-button wide"
              onClick={() =>
                setNotice(
                  "Esta é uma demonstração de loja virtual. Nenhum pedido será criado e nenhum pagamento será cobrado.",
                )
              }
            >
              Finalizar compra <ArrowRight size={18} />
            </button>
            <button className="text-button wide" onClick={() => setCartOpen(false)}>
              Continuar comprando
            </button>
          </div>
        )}
      </Modal>
      <Modal
        drawer
        open={menuOpen}
        close={() => setMenuOpen(false)}
        title="Explore a loja"
        description="Escolha sua próxima descoberta."
      >
        <div className="mobile-nav">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => {
                browse(c);
                setMenuOpen(false);
              }}
            >
              {c}
              <ArrowRight size={17} />
            </button>
          ))}
        </div>
      </Modal>
      <Modal
        open={notice !== ""}
        close={() => setNotice("")}
        title="Só uma demonstração, por enquanto"
        description={notice}
      >
        <div className="demo-notice">
          <ShieldCheck size={35} />
          <p>Explore à vontade. Todas as interações são fictícias e ficam apenas nesta sessão.</p>
          <button className="primary-button" onClick={() => setNotice("")}>
            Entendi <Check size={16} />
          </button>
        </div>
      </Modal>
    </div>
  );
}
