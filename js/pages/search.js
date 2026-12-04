import { products, renderProducts } from "../modules/products-ui.js";
import { initCartUI } from "../modules/cart.js";
import { renderFooter, initMobileMenu } from "../modules/layout.js";

initCartUI();
renderFooter();
initMobileMenu();

const form = document.querySelector("[data-search-form]");
const input = form.querySelector("input");
const results = document.querySelector("[data-search-results]");
const title = document.querySelector("[data-results-title]");

function run(query) {
    const q = query.trim().toLocaleLowerCase("pt-BR");

    const matches = products.filter(p =>
        !q ||
        [
            p.name,
            p.category,
            p.type,
            p.description,
            p.color
        ]
            .join(" ")
            .toLocaleLowerCase("pt-BR")
            .includes(q)
    );

    title.textContent = q
        ? `${matches.length} RESULTADO(S) PARA "${query.toUpperCase()}"`
        : "EXPLORE A COLEÇÃO.";

    renderProducts(results, matches);
}

form.addEventListener("submit", event => {
    event.preventDefault();
    run(input.value);
});

const initial = new URLSearchParams(location.search).get("q") || "";

input.value = initial;

run(initial);
