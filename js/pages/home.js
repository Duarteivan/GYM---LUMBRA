import {
    products,
    renderProducts
} from "../modules/products-ui.js";

import {
    initCartUI
} from "../modules/cart.js";

import {
    renderFooter,
    initMobileMenu,
    initNewsletter
} from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();
initNewsletter();

const featured = document.querySelector("[data-featured-products]");

if (featured) {
    renderProducts(featured, products.slice(0, 4));
}