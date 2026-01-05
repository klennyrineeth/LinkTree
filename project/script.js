// Initialize Lucide Icons
lucide.createIcons();

// Trigger Animations
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => {
        document.body.classList.add("loaded");
    }, 100);
});

