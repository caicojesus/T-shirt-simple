// Espera todo o HTML carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. CARREGAR O CARRINHO
    // Busca o carrinho na memória do navegador. Se não existir, cria uma lista vazia [].
    let cart = JSON.parse(localStorage.getItem('fioeforma_cart')) || [];
    
    // Função para atualizar o número vermelho no ícone do carrinho
    function updateCartUI() {
        const cartCount = document.querySelector('.cart-count');
        // Soma a quantidade de todos os itens no carrinho
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }

    // --- ELEMENTOS DO CARRINHO ---
    const cartBtnOpen = document.querySelector('.cart-btn');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartTotalValue = document.getElementById('cartTotalValue');

    // Função para abrir o carrinho e desenhar os itens
    function openCart() {
        cartOverlay.classList.add('active');
        renderCartItems();
    }

    // Função para fechar o carrinho
    function closeCart() {
        cartOverlay.classList.remove('active');
    }

    // Eventos de clique para abrir e fechar
    cartBtnOpen.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    
    // Fecha o carrinho se clicar fora da barra branca
    cartOverlay.addEventListener('click', (event) => {
        if (event.target === cartOverlay) {
            closeCart();
        }
    });

    // Função para desenhar os itens na tela
    function renderCartItems() {
        cartItemsContainer.innerHTML = ''; // Limpa a lista antes de desenhar
        let totalAmount = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p style="text-align:center; color:#6b7280; margin-top:2rem;">Seu carrinho está vazio.</p>';
        } else {
            cart.forEach((item, index) => {
                const itemTotal = item.price * item.quantity;
                totalAmount += itemTotal;

                // Cria o HTML para cada item do carrinho
                cartItemsContainer.innerHTML += `
                    <div class="cart-item">
                        <div class="cart-item-info">
                            <h4>${item.name}</h4>
                            <span class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                            <div style="font-size: 0.85rem; color: #6b7280; margin-top: 0.3rem;">Qtd: ${item.quantity}</div>
                            <button class="btn-remove" onclick="removeItem(${index})">Remover</button>
                        </div>
                        <div class="cart-item-total">
                            <strong>R$ ${itemTotal.toFixed(2).replace('.', ',')}</strong>
                        </div>
                    </div>
                `;
            });
        }

        // Atualiza o valor total no rodapé
        cartTotalValue.textContent = `R$ ${totalAmount.toFixed(2).replace('.', ',')}`;
    }

    // Função para remover um item do carrinho
    window.removeItem = function(index) {
        cart.splice(index, 1); // Remove 1 item na posição do index
        saveCart();            // Salva a nova lista no navegador
        renderCartItems();     // Redesenha a tela do carrinho
    };
    
    // Função para salvar as mudanças na memória
    function saveCart() {
        localStorage.setItem('fioeforma_cart', JSON.stringify(cart));
        updateCartUI();
    }

    // Atualiza o contador na tela assim que a página abre
    updateCartUI();

    // 2. LÓGICA DE ADICIONAR AO CARRINHO
    const addButtons = document.querySelectorAll('.btn-add-cart');

    addButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // "closest" acha o card inteiro (a caixa do produto) onde o botão foi clicado
            const card = event.target.closest('.product-card');
            
            // Pega o nome e o preço de dentro desse card específico
            const title = card.querySelector('.product-title').innerText;
            const priceText = card.querySelector('.product-price').innerText;
            
            // Transforma o texto "R$ 89,90" em um número matemático (89.90)
            const price = parseFloat(priceText.replace('R$ ', '').replace(',', '.'));

            // Verifica se este produto já está no carrinho
            const existingItem = cart.find(item => item.name === title);
            
            if (existingItem) {
                // Se já tem, só aumenta a quantidade
                existingItem.quantity += 1;
            } else {
                // Se não tem, cria um novo item no carrinho
                cart.push({ 
                    name: title, 
                    price: price, 
                    quantity: 1 
                });
            }

            // Salva na memória e atualiza a bolinha vermelha
            saveCart();

            // 3. EFEITO VISUAL DE FEEDBACK
            // Muda o botão rapidinho para mostrar que funcionou
            const originalHTML = button.innerHTML;
            button.innerHTML = '<i class="fa-solid fa-check"></i> Adicionado';
            button.style.backgroundColor = 'var(--terracota)';
            button.style.color = 'white';
            button.style.borderColor = 'var(--terracota)';

            // Depois de 1.5 segundos (1500ms), volta o botão ao normal
            setTimeout(() => {
                button.innerHTML = originalHTML;
                button.style.backgroundColor = '';
                button.style.color = '';
                button.style.borderColor = '';
            }, 1500);
        });
    });
});