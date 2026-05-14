class ThemeToggle extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    const isDark = localStorage.getItem('theme') === 'dark';
    
    if (isDark) {
      document.body.classList.add('dark-mode');
    }

    const button = document.createElement('button');
    button.setAttribute('aria-label', 'Toggle Day/Night Mode');
    this.updateButtonLabel(button, isDark);

    const style = document.createElement('style');
    style.textContent = `
      button {
        padding: 0.5rem 1rem;
        border: 1px solid var(--text-color);
        border-radius: 20px;
        background-color: var(--card-bg);
        color: var(--text-color);
        cursor: pointer;
        font-size: 0.9rem;
        transition: all var(--transition-speed);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        box-shadow: var(--card-shadow);
      }
      button:hover {
        opacity: 0.8;
        transform: translateY(-1px);
      }
    `;

    button.addEventListener('click', () => {
      const isDarkNow = document.body.classList.toggle('dark-mode');
      localStorage.setItem('theme', isDarkNow ? 'dark' : 'light');
      this.updateButtonLabel(button, isDarkNow);
    });

    shadow.appendChild(style);
    shadow.appendChild(button);
  }

  updateButtonLabel(button, isDark) {
    button.textContent = isDark ? '🌙 Night Mode' : '☀️ Day Mode';
  }
}

customElements.define('theme-toggle', ThemeToggle);

class RandomNumber extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: "open" });

    const wrapper = document.createElement("div");
    wrapper.setAttribute("class", "wrapper");

    const h2 = document.createElement("h2");
    h2.textContent = "Your Lucky Numbers";

    const numberContainer = document.createElement("div");
    numberContainer.setAttribute("class", "number-container");

    const style = document.createElement("style");
    style.textContent = `
      .wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 2rem;
        border-radius: 16px;
        background-color: var(--card-bg);
        box-shadow: var(--card-shadow);
        width: 350px;
        margin: 2rem auto;
        transition: all var(--transition-speed);
        color: var(--text-color);
      }
      h2 {
        margin: 0 0 1.5rem 0;
        font-weight: 400;
      }
      .number-container {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.75rem;
        margin-top: 1rem;
      }
      .number {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 45px;
        height: 45px;
        border-radius: 50%;
        background-color: var(--number-bg);
        color: var(--number-text);
        font-size: 1.1rem;
        font-weight: 600;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        transition: all var(--transition-speed);
      }
      button {
        margin-top: 2rem;
        padding: 0.8rem 2rem;
        border: none;
        border-radius: 30px;
        background-color: var(--button-bg);
        color: var(--button-text);
        font-size: 1rem;
        font-weight: 500;
        cursor: pointer;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all var(--transition-speed);
      }
      button:hover {
        background-color: var(--button-hover);
        transform: translateY(-2px);
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
      }
      button:active {
        transform: translateY(0);
      }
    `;

    const button = document.createElement("button");
    button.textContent = "Generate Numbers";
    button.addEventListener("click", () => {
      this.generateNumbers(numberContainer);
    });

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(h2);
    wrapper.appendChild(numberContainer);
    wrapper.appendChild(button);

    this.generateNumbers(numberContainer);
  }

  generateNumbers(container) {
    container.innerHTML = "";
    const numbers = new Set();
    while (numbers.size < 6) {
      numbers.add(Math.floor(Math.random() * 45) + 1);
    }
    for (const number of [...numbers].sort((a, b) => a - b)) {
      const numberElement = document.createElement("div");
      numberElement.setAttribute("class", "number");
      numberElement.textContent = number;
      container.appendChild(numberElement);
    }
  }
}

customElements.define("random-number", RandomNumber);
