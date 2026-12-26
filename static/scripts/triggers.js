const contactButtons = document.querySelectorAll("header button, .hero button");

const openWhatsApp = () => {
    const phoneNumber = "2349030517126";
    const message = encodeURIComponent("Hello! Inventor Caliph.");

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
};

contactButtons.forEach((button) => {
    button.addEventListener("click", openWhatsApp);
});
