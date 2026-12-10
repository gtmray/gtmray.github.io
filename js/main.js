"use strict";

function initializeNavigation() {
    if (!("IntersectionObserver" in window)) return;

    const links = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const visibleSections = new Set();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) visibleSections.add(entry.target.id);
            else visibleSections.delete(entry.target.id);
        });

        const activeLink = links.find((link) => visibleSections.has(link.hash.slice(1)));
        links.forEach((link) => {
            if (link === activeLink) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    }, { rootMargin: "-15% 0px -45% 0px" });

    links.forEach((link) => {
        const section = document.querySelector(link.hash);
        if (section) observer.observe(section);
    });
}

function initializeImagePreview() {
    const dialog = document.querySelector(".image-preview");
    if (!dialog || typeof dialog.showModal !== "function") return;

    const previewImage = document.getElementById("preview-image");
    const previewCaption = document.getElementById("preview-caption");

    document.querySelectorAll("[data-image-preview]").forEach((link) => {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();

            const figure = link.closest("figure");
            previewImage.src = link.href;
            previewImage.alt = link.querySelector("img").alt;
            previewCaption.textContent = figure.querySelector("figcaption").textContent;
            dialog.showModal();
            document.body.classList.add("preview-open");
        });
    });

    dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });

    dialog.addEventListener("close", () => {
        document.body.classList.remove("preview-open");
        previewImage.removeAttribute("src");
    });
}

initializeNavigation();
initializeImagePreview();
document.getElementById("copyright-year").textContent = new Date().getFullYear();
