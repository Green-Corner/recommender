const OPTIONS = [
  { value: "advance_career", label: "Advance my career" },
  { value: "switch_jobs", label: "Switch jobs/industries" },
  { value: "earn_credential", label: "Earn a credential" },
  { value: "learn_something_new", label: "Learn something new" },
];

const BASE_URL = "https://asuforlife.asu.edu/recommender";

const optionList = document.querySelector("#option-list");
const form = document.querySelector("#recommender-form");
const nextButton = document.querySelector("#next-button");
const selectedValues = new Set();

function createIcon(isSelected) {
  return isSelected
    ? `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6 6 18"></path>
        <path d="M6 6 18 18"></path>
      </svg>
    `
    : `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 5v14"></path>
        <path d="M5 12h14"></path>
      </svg>
    `;
}

function getBuiltUrl() {
  const url = new URL(BASE_URL);
  const selected = OPTIONS
    .filter((option) => selectedValues.has(option.value))
    .map((option) => option.value);

  if (selected.length > 0) {
    url.searchParams.set("reasons", selected.join(","));
  }

  return url.toString();
}

function toggleValue(value) {
  if (selectedValues.has(value)) {
    selectedValues.delete(value);
  } else {
    selectedValues.add(value);
  }

  renderOptions();
}

function renderOptions() {
  optionList.innerHTML = "";

  OPTIONS.forEach((option) => {
    const isSelected = selectedValues.has(option.value);
    const button = document.createElement("button");

    button.type = "button";
    button.className = "option-pill";
    button.setAttribute("aria-pressed", String(isSelected));
    button.dataset.value = option.value;
    button.innerHTML = `
      <span class="option-label">${option.label}</span>
      <span class="option-icon">${createIcon(isSelected)}</span>
    `;

    button.addEventListener("click", () => toggleValue(option.value));
    optionList.appendChild(button);
  });

  nextButton.disabled = selectedValues.size === 0;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  window.open(getBuiltUrl(), "_blank", "noopener,noreferrer");
});

renderOptions();
