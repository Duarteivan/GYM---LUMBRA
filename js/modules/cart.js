const STORAGE_KEY = "lumbra-cart-v1";

export function getCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));

    window.dispatchEvent(
        new CustomEvent("lumbra:cart-updated")
    );
}

export function addToCart(productId) {
    const cart = getCart();
    const found = cart.find(item => item.id === productId);

    if (found) {
        found.quantity += 1;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart(cart);
}

export function updateQuantity(productId, quantity) {
    const cart = getCart()
        .map(item =>
            item.id === productId
                ? { ...item, quantity }
                : item
        )
        .filter(item => item.quantity > 0);

    saveCart(cart);
}

export function removeFromCart(productId) {
    saveCart(
        getCart().filter(item => item.id !== productId)
    );
}

export function cartCount() {
    return getCart().reduce(
        (sum, item) => sum + item.quantity,
        0
    );
}

export function renderCartCount() {
    document
        .querySelectorAll("[data-cart-count]")
        .forEach(el => {
            el.textContent = cartCount();
        });
}

export function initCartUI() {
    renderCartCount();

    window.addEventListener(
        "lumbra:cart-updated",
        renderCartCount
    );
}
