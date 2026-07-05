// JavaScript für den interaktiven Lebenslauf und Navigation
document.addEventListener('DOMContentLoaded', function() {

    // 1. Timeline auf- und zuklappen bei Klick
    const timelineItems = document.querySelectorAll('.timeline-content');

    timelineItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });

    // 2. Sanftes Scrollen (Smooth Scroll) für die Menü-Links
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 70, // 70px Offset wegen der fixierten Navigationsleiste
                    behavior: 'smooth'
                });
            }
        });
    });
});