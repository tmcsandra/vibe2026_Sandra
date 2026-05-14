# Project Blueprint

## Overview

A modern, responsive "Toto Number Generator" application that features a random number generator and a day/night (light/dark) mode toggle. The app is built using framework-less web technologies: HTML, CSS, and JavaScript with Web Components.

## Project Outline

### Styles & Design (`style.css`)
* **Theme Variables:** Defines CSS variables for colors, backgrounds, and shadows for both light and dark modes.
* **Global Styles:** Centers the application and sets the baseline typography and smooth transitions.
* **Dark Mode Logic:** Uses a `.dark-mode` class on the `body` or `html` to switch variable values.

### Features (`main.js`)
* **`RandomNumber` Web Component:**
  * Generates 6 unique random numbers (1-45) sorted in ascending order.
  * Uses Shadow DOM for encapsulation.
  * Styles are linked to global CSS variables for theme consistency.
* **`ThemeToggle` Web Component:**
  * Provides a button (with icon) to switch between Day and Night modes.
  * Updates the body class and persists the preference in `localStorage`.
  * Reflects the current theme on initialization.
* **`PetHealthQA` Web Component:**
  * Interactive Q&A component for pet health questions.
  * Uses Shadow DOM for encapsulation and predefined answers for common queries.

### HTML Structure (`index.html`)
* Main container for the application.
* Includes the `<theme-toggle>` for theme switching.
* Includes the `<random-number>` generator.

## Current Task: Implement Day/Night Mode

### Plan
1.  **Update `style.css`:** Define CSS variables for Light and Dark themes.
2.  **Update `main.js`:**
    * Create the `<theme-toggle>` Web Component.
    * Modify `<random-number>` to use CSS variables for its internal styles.
3.  **Update `index.html`:** Add the `<theme-toggle>` component and improve the layout.
4.  **Testing:** Verify the theme switch works correctly and persists after page reload.
