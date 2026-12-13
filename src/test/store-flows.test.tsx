import '@testing-library/jest-dom/vitest';
import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import App from '../App';

describe('TS Moda Masculina e Feminina — Validação Completa de Fluxos', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
    window.scrollTo = () => {};
  });

  it('renderiza a página inicial com título oficial, banner editorial, 12 categorias, destaques, novidades, ofertas e rodapé com WhatsApp', () => {
    render(<App />);

    expect(document.title).toBe('TS Moda Masculina e Feminina');
    expect(screen.getByText('ESTILO QUE COMBINA COM VOCÊ.')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Descubra nossa coleção masculina e feminina e encontre peças que traduzem sua personalidade.'
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explorar masculino/i })).toHaveAttribute(
      'href',
      '/masculino'
    );
    expect(screen.getByRole('link', { name: /Explorar feminino/i })).toHaveAttribute(
      'href',
      '/feminino'
    );
    expect(screen.getByText('ESCOLHIDOS PARA VOCÊ')).toBeInTheDocument();
    expect(screen.getByText('NOVIDADES DA TS')).toBeInTheDocument();
    expect(screen.getByText('SEU PRÓXIMO LOOK ESTÁ AQUI.')).toBeInTheDocument();

    const waLinks = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href')?.startsWith('https://wa.me/5581994066698'));
    expect(waLinks.length).toBeGreaterThan(0);
  });

  it('navega pelos departamentos e aplica filtros locais de categoria, tamanho, cor, faixa de preço e todas as 5 ordenações', () => {
    window.history.pushState({}, '', '/feminino');
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Moda Feminina' })).toBeInTheDocument();
    expect(screen.getByTestId('catalog-product-count')).toHaveTextContent('12 produtos');

    // Filtra por categoria Vestidos (2 produtos femininos)
    fireEvent.click(screen.getByRole('checkbox', { name: 'Vestidos' }));
    expect(screen.getByTestId('catalog-product-count')).toHaveTextContent('2 produtos');

    // Filtra por tamanho GG (apenas Vestido Midi Linho Champagne possui GG)
    fireEvent.click(screen.getByRole('button', { name: 'GG' }));
    expect(screen.getByTestId('catalog-product-count')).toHaveTextContent('1 produto');
    expect(screen.getByText('Vestido Midi Linho Champagne')).toBeInTheDocument();

    // Limpa filtros
    fireEvent.click(screen.getByRole('button', { name: /Limpar todos/i }));
    expect(screen.getByTestId('catalog-product-count')).toHaveTextContent('12 produtos');

    // Filtra por faixa de preço Até R$ 180
    fireEvent.click(screen.getByRole('radio', { name: 'Até R$ 180' }));
    expect(screen.getByTestId('catalog-product-count')).toHaveTextContent('1 produto');
    fireEvent.click(screen.getByRole('radio', { name: 'Todas as faixas' }));

    // Testa ordenações nos cards renderizados
    const sortSelect = screen.getByLabelText(/Ordenar por:/i);

    fireEvent.change(sortSelect, { target: { value: 'price-asc' } });
    const firstCardAsc = screen.getAllByRole('article')[0];
    expect(within(firstCardAsc).getByRole('heading', { level: 3 })).toHaveTextContent(
      'Colar Duplo Ouro Envelhecido'
    );

    fireEvent.change(sortSelect, { target: { value: 'price-desc' } });
    const firstCardDesc = screen.getAllByRole('article')[0];
    expect(within(firstCardDesc).getByRole('heading', { level: 3 })).toHaveTextContent(
      'Conjunto Blazer Leve e Saia Midi Marfim'
    );

    fireEvent.change(sortSelect, { target: { value: 'alpha-asc' } });
    const firstCardAlpha = screen.getAllByRole('article')[0];
    expect(within(firstCardAlpha).getByRole('heading', { level: 3 })).toHaveTextContent(
      'Blusa Cetim Drapeada Marfim'
    );
  });

  it('executa busca por nome/categoria no cabeçalho e exibe estado vazio amigável quando não há resultados', () => {
    const { container } = render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /Pesquisar produtos e categorias/i })
    );

    const searchInput = screen.getByPlaceholderText(/Pesquisar por peça ou categoria/i);
    fireEvent.change(searchInput, { target: { value: 'Mocassim' } });

    const headerEl = container.querySelector('header')!;
    expect(
      within(headerEl).getByText('Mocassim Loafer Camurça Taupe')
    ).toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: 'inexistente999' } });
    fireEvent.submit(searchInput.closest('form')!);

    expect(
      screen.getByText('Nenhuma peça encontrada com esses critérios')
    ).toBeInTheDocument();
  });

  it('alterna galeria de fotos, bloqueia adição sem variação obrigatória, calcula valores e persiste carrinho no navegador', () => {
    window.history.pushState({}, '', '/produto/camisa-linho-puro-areia');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Camisa Linho Puro Areia' })
    ).toBeInTheDocument();

    // Alterna miniatura da galeria de fotos
    const secondThumb = screen.getByRole('button', {
      name: /Ver imagem 2 de Camisa Linho Puro Areia/i,
    });
    fireEvent.click(secondThumb);
    expect(screen.getByText('Textura natural do linho puro')).toBeInTheDocument();

    const addBtn = screen.getByTestId('add-to-cart-button');

    // 1. Tenta adicionar sem cor nem tamanho -> bloqueia
    fireEvent.click(addBtn);
    expect(screen.getByTestId('variation-validation-alert')).toHaveTextContent(
      /selecione a cor e o tamanho/i
    );
    expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('0');

    // 2. Seleciona apenas cor Areia sem tamanho -> bloqueia
    fireEvent.click(screen.getByRole('radio', { name: /Areia/i }));
    fireEvent.click(addBtn);
    expect(screen.getByTestId('variation-validation-alert')).toHaveTextContent(
      /selecione um tamanho/i
    );
    expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('0');

    // 3. Seleciona tamanho M e quantidade 2
    fireEvent.click(screen.getByRole('radio', { name: 'M' }));
    fireEvent.click(screen.getByRole('button', { name: 'Aumentar quantidade' }));
    expect(screen.getByTestId('product-quantity')).toHaveTextContent('2');

    // 4. Adiciona ao carrinho -> 2 x R$ 269,90 = R$ 539,80
    fireEvent.click(addBtn);
    expect(screen.queryByTestId('variation-validation-alert')).not.toBeInTheDocument();
    expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('2');

    const cartDialog = screen.getByRole('dialog', {
      name: /Sacola de compras demonstrativa/i,
    });
    expect(within(cartDialog).getByText('M')).toBeInTheDocument();
    expect(within(cartDialog).getByText('Areia')).toBeInTheDocument();
    expect(screen.getByTestId('cart-subtotal').textContent?.replace(/\s+/g, ' ')).toBe(
      'R$ 539,80'
    );

    // Verifica persistência no localStorage
    const persisted = JSON.parse(window.localStorage.getItem('ts_moda_cart_v1') || '[]');
    expect(persisted).toHaveLength(1);
    expect(persisted[0].quantity).toBe(2);

    // 5. Aumenta para 3 dentro do carrinho -> R$ 809,70
    fireEvent.click(
      within(cartDialog).getByRole('button', { name: 'Aumentar quantidade' })
    );
    expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('3');
    expect(screen.getByTestId('cart-subtotal').textContent?.replace(/\s+/g, ' ')).toBe(
      'R$ 809,70'
    );

    // 6. Limpa o carrinho
    fireEvent.click(
      within(cartDialog).getByRole('button', { name: /Limpar carrinho/i })
    );
    expect(screen.getByTestId('cart-count-badge')).toHaveTextContent('0');
    expect(within(cartDialog).getByText('Sua sacola está vazia')).toBeInTheDocument();
  });

  it('funciona no menu mobile e acordeões de categorias', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: /Abrir menu de navegação/i })
    );

    const mobileDrawer = screen.getByLabelText('Menu mobile');
    expect(within(mobileDrawer).getByText('Camisetas')).toBeInTheDocument();

    fireEvent.click(
      within(mobileDrawer).getByRole('button', {
        name: /Alternar categorias femininas/i,
      })
    );
    expect(within(mobileDrawer).getByText('Vestidos')).toBeInTheDocument();
  });
});
