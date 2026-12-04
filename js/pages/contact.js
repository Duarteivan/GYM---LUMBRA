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

document.querySelector("[data-contact-form]")?.addEventListener("submit", event => {
    event.preventDefault();

    document.querySelector("[data-contact-feedback]").textContent =
        "Mensagem validada nesta demonstração. Configure um serviço de atendimento para receber envios.";

    event.currentTarget.reset();
});
