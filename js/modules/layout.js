export function renderFooter() {
    const target = document.querySelector("[data-site-footer]");

    if (!target) return;

    const inPages = location.pathname.includes("/pages/");
    const p = inPages ? "" : "pages/";
    const home = inPages ? "../index.html" : "index.html";

    target.innerHTML = `
        <footer class="site-footer">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a class="wordmark" href="${home}">
                        LUMBRA<span>®</span>
                    </a>

                    <p>
                        Performance, atitude e evolução.
                        Vista sua força em cada movimento.
                    </p>
                </div>

                <div class="footer-col">
                    <strong>EXPLORE</strong>

                    <a href="${p}masculino.html">Masculino</a>
                    <a href="${p}feminino.html">Feminino</a>
                    <a href="${home}#novidades">Novidades</a>
                    <a href="${p}busca.html">Buscar produtos</a>
                </div>

                <div class="footer-col">
                    <strong>ATENDIMENTO</strong>

                    <a href="${p}contato.html">Fale conosco</a>
                    <a href="${p}sobre.html">Sobre a LUMBRA</a>
                    <a href="${p}guia-de-tamanhos.html">Guia de tamanhos</a>
                    <a href="${p}sacola.html">Minha sacola</a>
                </div>

                <div class="footer-col">
                    <strong>SUA CONTA</strong>

                    <a href="${p}favoritos.html">Favoritos</a>
                    <a href="${p}busca.html">Encontrar uma peça</a>
                    <a href="${p}contato.html">Ajuda</a>
                </div>
            </div>

            <div class="footer-bottom">
                <span>
                    © ${new Date().getFullYear()}
                    LUMBRA. TODOS OS DIREITOS RESERVADOS.
                </span>

                <span>
                    PRIVACIDADE · TERMOS · PORTUGUÊS (BR)
                </span>
            </div>
        </footer>
    `;
}

export function initMobileMenu() {
    const button = document.querySelector(".mobile-menu-toggle");
    const nav = document.querySelector(".main-nav");

    if (!button || !nav) return;

    button.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");

        button.setAttribute("aria-expanded", String(open));
        button.textContent = open ? "✕" : "☰";
    });
}

export function initNewsletter() {
    const form = document.querySelector("[data-newsletter-form]");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const feedback = form.querySelector(
            "[data-newsletter-feedback]"
        );

        feedback.textContent =
            "Obrigado! Seu e-mail foi validado nesta demonstração.";

        form.reset();
    });
}
