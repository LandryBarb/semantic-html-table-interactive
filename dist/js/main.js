"use strict";
// src/scripts/main.ts
// Example TypeScript logic: toggle between light and dark themes using CSS class
document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('themeToggle');
    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            const body = document.body;
            body.classList.toggle('theme-dark');
            body.classList.toggle('theme-light');
        });
    }
});
