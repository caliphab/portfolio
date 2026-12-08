document.addEventListener("DOMContentLoaded", () => {
    const modalLayer = document.getElementById("modal-layer");
    const signupModal = document.getElementById("modal-signup");
    const signinModal = document.getElementById("modal-signin");

    // Single helper to open a specific modal and close the other
    const showModal = (target) => {
        modalLayer?.classList.add("active");
        signupModal?.classList.toggle("active", target === signupModal);
        signinModal?.classList.toggle("active", target === signinModal);
    };

    const closeModal = () => modalLayer?.classList.remove("active");

    // Close when clicking the dark backdrop
    modalLayer?.addEventListener("click", (e) => {
        if (e.target === modalLayer) closeModal();
    });

    // Hero buttons
    document.getElementById("signin-btn")?.addEventListener("click", () => showModal(signinModal));
    document.getElementById("signup-btn")?.addEventListener("click", () => showModal(signupModal));

    // Switch links inside the modals
    signinModal?.querySelector("a")?.addEventListener("click", (e) => {
        e.preventDefault();
        showModal(signupModal);
    });

    signupModal?.querySelector("a")?.addEventListener("click", (e) => {
        e.preventDefault();
        showModal(signinModal);
    });
});
