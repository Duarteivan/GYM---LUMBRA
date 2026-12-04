import {
    products,
    renderProducts
} from "../modules/products-ui.js";

import { initCartUI } from "../modules/cart.js";

import {
    renderFooter,
    initMobileMenu
} from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();

const category = document.body.dataset.category;

const target = document.querySelector("[data-catalog-products]");
const sort = document.querySelector("[data-sort-products]");
const search = document.querySelector("[data-catalog-search]");
const type = document.querySelector("[data-type-filter]");

function update() {
    let list = products.filter(
        product => product.category === category
    );

    if (type?.value) {
        list = list.filter(
            product => product.type === type.value
        );
    }

    if (search?.value.trim()) {
        const q = search.value.toLowerCase();

        list = list.filter(product =>
            (
                product.name + " " +
                product.description + " " +
                product.type
            )
                .toLowerCase()
                .includes(q)
        );
    }

    if (sort?.value === "price-asc") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort?.value === "price-desc") {
        list.sort((a, b) => b.price - a.price);
    }

    renderProducts(target, list);
}

[sort, search, type].forEach(el => {
    el?.addEventListener(
        el === search ? "input" : "change",
        update
    );
});

update();
