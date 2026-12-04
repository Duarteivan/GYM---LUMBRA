import { products, formatPrice } from "../data/products.js";
import { addToCart } from "./cart.js";

export function productCard(product) {
    const pagePrefix = location.pathname.includes("/pages/")
        ? ""
        : "pages/";

    const productUrl = `${pagePrefix}produto.html?id=${encodeURIComponent(product.id)}`;

    return `
        <article class="product-card">
            <div class="product-card__image">
                ${
                    product.tag
                        ? `<span class="product-tag">${product.tag}</span>`
                        : ""
                }

                <a
                    href="${productUrl}"
                    aria-label="Ver ${product.name}"
                >
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                </a>

                <button
                    class="product-card__add"
                    type="button"
                    data-add-product="${product.id}"
                >
                    ADICIONAR À SACOLA +
                </button>
            </div>

            <div class="product-card__info">
                <a href="${productUrl}">
                    <h3>${product.name}</h3>
                </a>

                <p>${product.description}</p>

                <span class="product-card__price">
                    ${formatPrice(product.price)}
                </span>
            </div>
        </article>
    `;
}

export function renderProducts(container, items) {
    if (!container) return;

    container.innerHTML = items.length
        ? items.map(productCard).join("")
        : `<p class="empty-state">Nenhum produto encontrado com esses filtros.</p>`;

    container
        .querySelectorAll("[data-add-product]")
        .forEach(button => {
            button.addEventListener("click", () => {
                addToCart(button.dataset.addProduct);

                const old = button.textContent;

                button.textContent = "ADICIONADO ✓";

                setTimeout(() => {
                    button.textContent = old;
                }, 1100);
            });
        });
}

export function findProduct(id) {
    return products.find(product => product.id === id);
}

export { products, formatPrice };
