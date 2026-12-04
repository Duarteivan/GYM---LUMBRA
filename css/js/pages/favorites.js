import {
    products,
    renderProducts
} from "../modules/products-ui.js";

import {
    getFavorites
} from "../modules/favorites.js";

import {
    initCartUI
} from "../modules/cart.js";

import {
    renderFooter,
    initMobileMenu
} from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();

const target = document.querySelector("[data-favorite-products]");

function render() {
    const ids = getFavorites();

    renderProducts(
        target,
        products.filter(product => ids.includes(product.id))
    );

    if (!ids.length) {
        target.innerHTML = `
            <div class="empty-state">
                Você ainda não salvou produtos.
                <a href="../index.html#novidades">Explore a coleção</a>.
            </div>
        `;
    }
}

window.addEventListener("lumbra:favorites-updated", render);

render();