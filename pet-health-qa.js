class PetHealthQA extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });

    const wrapper = document.createElement('div');
    wrapper.setAttribute('class', 'wrapper');

    const h2 = document.createElement('h2');
    h2.textContent = 'Pet Health Q&A';

    const input = document.createElement('input');
    input.setAttribute('type', 'text');
    input.setAttribute('placeholder', 'Ask a question about your pet...');

    const button = document.createElement('button');
    button.textContent = 'Ask';

    const answer = document.createElement('div');
    answer.setAttribute('class', 'answer');

    const style = document.createElement('style');
    style.textContent = `
      .wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 1rem;
        border-radius: 8px;
        background-color: #f0f0f0;
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        width: 400px;
        margin: 2rem auto;
      }
      h2 {
        color: #333;
      }
      input {
        width: 80%;
        padding: 0.5rem;
        margin-bottom: 1rem;
        border: 1px solid #ccc;
        border-radius: 4px;
      }
      button {
        padding: 0.5rem 1rem;
        border: none;
        border-radius: 4px;
        background-color: #007bff;
        color: #ffffff;
        font-size: 1rem;
        cursor: pointer;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        transition: background-color 0.3s ease;
      }
      button:hover {
        background-color: #0056b3;
      }
      .answer {
        margin-top: 1rem;
        padding: 1rem;
        background-color: #ffffff;
        border-radius: 4px;
        width: 80%;
        min-height: 50px;
        color: #333;
      }
    `;

    shadow.appendChild(style);
    shadow.appendChild(wrapper);
    wrapper.appendChild(h2);
    wrapper.appendChild(input);
    wrapper.appendChild(button);
    wrapper.appendChild(answer);

    // Pre-defined Q&A pairs
    const qa_map = {
      "what are the signs of a healthy dog?": "A healthy dog has a shiny coat, clear eyes, clean ears, and a good appetite.",
      "how often should i walk my dog?": "Most dogs need to be walked at least once a day, but the frequency and duration depend on the breed, age, and energy level.",
      "what are some common cat illnesses?": "Common cat illnesses include urinary tract infections, dental disease, and skin allergies.",
      "how can i tell if my cat is in pain?": "Signs of pain in cats can be subtle, but may include hiding, loss of appetite, and changes in behavior.",
    };

    button.addEventListener('click', () => {
      const question = input.value.toLowerCase().trim();
      if (qa_map[question]) {
        answer.textContent = qa_map[question];
      } else {
        answer.textContent = "I'm sorry, I don't have an answer to that question right now.";
      }
    });
  }
}

customElements.define('pet-health-qa', PetHealthQA);
