import {
    getCart,
    initCartUI
} from "../modules/cart.js";

import {
    findProduct,
    formatPrice
} from "../modules/products-ui.js";

import {
    renderFooter,
    initMobileMenu
} from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();

const cart = getCart()
    .map(item => ({
        ...item,
        product: findProduct(item.id)
    }))
    .filter(item => item.product);

const summary = document.querySelector("[data-checkout-summary]");

const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
);

summary.innerHTML = `
    <h2>SEU PEDIDO</h2>

    ${
        cart.length
            ? cart.map(item => `
                <div class="summary-line">
                    <span>
                        ${item.product.name} × ${item.quantity}
                    </span>

                    <strong>
                        ${formatPrice(item.product.price * item.quantity)}
                    </strong>
                </div>
            `).join("")
            : '<p>Sua sacola está vazia.</p>'
    }

    <div class="summary-line summary-total">
        <span>Total</span>
        <strong>${formatPrice(total)}</strong>
    </div>

    <p class="checkout-note">
        Nenhum pagamento será cobrado nesta versão demonstrativa.
    </p>
`;

document.querySelector("[data-checkout-form]")?.addEventListener("submit", event => {
    event.preventDefault();

    document.querySelector("[data-checkout-feedback]").textContent =
        "Dados validados localmente. Para concluir pedidos, integre backend, cálculo de frete e gateway de pagamento.";
});