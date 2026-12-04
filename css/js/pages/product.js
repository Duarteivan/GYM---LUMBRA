import {
    products,
    findProduct,
    formatPrice,
    renderProducts
} from "../modules/products-ui.js";

import {
    addToCart,
    initCartUI
} from "../modules/cart.js";

import {
    getFavorites,
    toggleFavorite,
    isFavorite
} from "../modules/favorites.js";

import {
    renderFooter,
    initMobileMenu
} from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();

const id = new URLSearchParams(location.search).get("id");
const product = findProduct(id);
const target = document.querySelector("[data-product-detail]");

if (!product) {
    target.innerHTML = `
        <div class="empty-state">
            Produto não encontrado.
            <a href="../index.html#novidades">Voltar à loja</a>
        </div>
    `;
} else {
    let selectedSize = "";

    target.innerHTML = `
        <div class="product-detail__image">
            <img src="${product.image}" alt="${product.name}">
        </div>

        <section class="product-detail__info">
            <p class="eyebrow eyebrow--dark">
                ${product.category.toUpperCase()} / LUMBRA TRAINING
            </p>

            <h1>${product.name.toUpperCase()}</h1>

            <div class="product-detail__price">
                ${formatPrice(product.price)}
            </div>

            <p class="product-detail__description">
                ${product.details}
            </p>

            <p class="eyebrow eyebrow--dark" style="margin-top: 28px;">
                COR: ${product.color.toUpperCase()}
            </p>

            <p class="eyebrow eyebrow--dark">
                SELECIONE SEU TAMANHO
            </p>

            <div class="size-picker">
                ${product.sizes.map(size => `
                    <button type="button" data-size="${size}">
                        ${size}
                    </button>
                `).join("")}
            </div>

            <div class="detail-actions">
                <button
                    class="button button--lime"
                    type="button"
                    data-detail-add
                >
                    ADICIONAR À SACOLA ↗
                </button>

                <button
                    class="favorite-button"
                    type="button"
                    data-favorite
                >
                    ${isFavorite(product.id) ? "♥ SALVO" : "♡ FAVORITAR"}
                </button>
            </div>

            <div class="detail-meta">
                • Consulte o guia de tamanhos antes de escolher.<br>
                • Trocas e devoluções devem seguir a política oficial da loja.<br>
                • Produto demonstrativo: disponibilidade e estoque não são reais.
            </div>
        </section>
    `;

    target.querySelectorAll("[data-size]").forEach(button => {
        button.addEventListener("click", () => {
            target.querySelectorAll("[data-size]").forEach(item => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");
            selectedSize = button.dataset.size;
        });
    });

    target.querySelector("[data-detail-add]").addEventListener("click", () => {
        if (!selectedSize) {
            alert("Selecione um tamanho antes de adicionar à sacola.");
            return;
        }

        addToCart(product.id);

        alert(
            `Adicionado à sacola — tamanho ${selectedSize}. (Tamanho não é persistido nesta demonstração.)`
        );
    });

    target.querySelector("[data-favorite]").addEventListener("click", event => {
        const saved = toggleFavorite(product.id);

        event.currentTarget.textContent = saved
            ? "♥ SALVO"
            : "♡ FAVORITAR";
    });

    const related = products
        .filter(p => p.id !== product.id && p.category === product.category)
        .slice(0, 4);

    renderProducts(
        document.querySelector("[data-related-products]"),
        related
    );
}