# Project Blueprint

## Overview

A simple web application built with HTML, CSS, and vanilla JavaScript that provides a Pet Health Q&A tool. The application is built using a Web Component to create an interactive and encapsulated user experience.

## Project Outline

### Styles & Design (`style.css`)
*   Provides basic, clean styling for the application, centering the content and ensuring a responsive layout.
*   Includes styles for the main heading and general page appearance.

### Features

#### Pet Health Q&A (`pet-health-qa.js`)
*   **`PetHealthQA` Web Component:**
    *   Defines a custom element named `<pet-health-qa>`.
    *   Provides an interactive Q&A interface for pet health questions.
    *   Includes an input field for users to type questions and a button to submit them.
    *   Displays answers from a predefined set of common questions.
    *   Encapsulates its own structure and styles using the Shadow DOM.

### HTML Structure (`index.html`)
*   The main entry point for the application.
*   Sets the page title to "Pet Health Q&A".
*   Includes the `<pet-health-qa>` component in the body.
*   Links to the necessary stylesheet (`style.css`) and script (`pet-health-qa.js`).

## Current Task: Refactor to a Single-Purpose Application

### Plan
1.  **Remove Toto Number Generator:** Delete the `main.js` file containing the `<random-number>` component.
2.  **Update `index.html`:** Remove the `<random-number>` element and its script link. Update the page title and `<h1>` to focus on the Pet Health Q&A tool.
3.  **Update `blueprint.md`:** Remove all references to the Toto Number Generator and update the project description to reflect its new single purpose.
