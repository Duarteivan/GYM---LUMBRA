import {
    getCart,
    updateQuantity,
    removeFromCart,
    initCartUI
} from "../modules/cart.js";

import { findProduct } from "../modules/products-ui.js";
import { formatPrice } from "../data/products.js";

import {
    renderFooter,
    initMobileMenu
} from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();

const itemsTarget = document.querySelector("[data-cart-items]");
const summaryTarget = document.querySelector("[data-cart-summary]");

function render() {
    const cart = getCart();

    const enriched = cart
        .map(item => ({
            ...item,
            product: findProduct(item.id)
        }))
        .filter(item => item.product);

    if (!enriched.length) {
        itemsTarget.innerHTML = `
            <div class="cart-empty">
                <h2>SUA SACOLA ESTÁ VAZIA.</h2>

                <p>
                    Explore a coleção e encontre sua próxima peça favorita.
                </p>

                <a
                    class="button button--lime"
                    href="../index.html#novidades"
                >
                    CONTINUAR COMPRANDO ↗
                </a>
            </div>
        `;

        summaryTarget.innerHTML = "";
        return;
    }

    itemsTarget.innerHTML = enriched
        .map(({ product, quantity }) => `
            <article class="cart-row">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div>
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>

                    <strong class="cart-row__price">
                        ${formatPrice(product.price)}
                    </strong>

                    <div class="quantity-control">
                        <button
                            type="button"
                            data-minus="${product.id}"
                            aria-label="Diminuir quantidade"
                        >
                            −
                        </button>

                        <span>${quantity}</span>

                        <button
                            type="button"
                            data-plus="${product.id}"
                            aria-label="Aumentar quantidade"
                        >
                            +
                        </button>
                    </div>
                </div>

                <button
                    class="remove-item"
                    type="button"
                    data-remove="${product.id}"
                >
                    Remover
                </button>
            </article>
        `)
        .join("");

    const subtotal = enriched.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    summaryTarget.innerHTML = `
        <h2>RESUMO DO PEDIDO</h2>

        <div class="summary-line">
            <span>Subtotal</span>
            <strong>${formatPrice(subtotal)}</strong>
        </div>

        <div class="summary-line">
            <span>Entrega</span>
            <span>Calculada no checkout</span>
        </div>

        <div class="summary-line summary-total">
            <span>Total parcial</span>
            <strong>${formatPrice(subtotal)}</strong>
        </div>

        <button
            class="button button--lime checkout-button"
            type="button"
            data-checkout
        >
            FINALIZAR COMPRA ↗
        </button>

        <p class="checkout-note">
            Demonstração de loja: o checkout e o processamento de pagamentos
            ainda precisam ser integrados a um provedor seguro.
        </p>
    `;

    itemsTarget
        .querySelectorAll("[data-minus]")
        .forEach(button => {
            button.addEventListener("click", () => {
                const item = getCart().find(
                    row => row.id === button.dataset.minus
                );

                updateQuantity(item.id, item.quantity - 1);
                render();
            });
        });

    itemsTarget
        .querySelectorAll("[data-plus]")
        .forEach(button => {
            button.addEventListener("click", () => {
                const item = getCart().find(
                    row => row.id === button.dataset.plus
                );

                updateQuantity(item.id, item.quantity + 1);
                render();
            });
        });

    itemsTarget
        .querySelectorAll("[data-remove]")
        .forEach(button => {
            button.addEventListener("click", () => {
                removeFromCart(button.dataset.remove);
                render();
            });
        });

    summaryTarget
        .querySelector("[data-checkout]")
        ?.addEventListener("click", () => {
            location.href = "checkout.html";
        });
}

window.addEventListener("lumbra:cart-updated", render);

render();
