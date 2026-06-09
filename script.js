const form = document.querySelector("#commitForm");
const typeCards = [...document.querySelectorAll(".type-card")];
const scopeInput = document.querySelector("#scope");
const issueInput = document.querySelector("#issue");
const descriptionInput = document.querySelector("#description");
const bodyInput = document.querySelector("#body");
const breakingInput = document.querySelector("#breaking");
const preview = document.querySelector("#commitPreview");
const charCount = document.querySelector("#charCount");
const meterFill = document.querySelector("#meterFill");
const hint = document.querySelector("#hint");
const copyButton = document.querySelector("#copyButton");
const clearButton = document.querySelector("#clearButton");

function sanitizeScope(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-_.]/g, "");
}

function getSelectedType() {
  return new FormData(form).get("type") || "feat";
}

function buildCommit() {
  const type = getSelectedType();
  const scope = sanitizeScope(scopeInput.value);
  const description = descriptionInput.value.trim().replace(/\s+/g, " ");
  const issue = issueInput.value.trim();
  const body = bodyInput.value.trim();
  const breaking = breakingInput.checked;
  const scopeText = scope ? `(${scope})` : "";
  const bang = breaking ? "!" : "";
  const header = `${type}${scopeText}${bang}: ${description || "descreva a mudan\u00e7a"}`;
  const footer = [
    breaking ? "BREAKING CHANGE: descreva o impacto da mudan\u00e7a" : "",
    issue ? `Refs: ${issue}` : "",
  ].filter(Boolean);

  return {
    header,
    message: [header, body, ...footer].filter(Boolean).join("\n\n"),
  };
}

function updateTypeCards() {
  typeCards.forEach((card) => {
    const input = card.querySelector("input");
    card.classList.toggle("selected", input.checked);
  });
}

function updateQuality(header) {
  const length = header.length;
  const percent = Math.min((length / 72) * 100, 100);
  charCount.textContent = `${length}/72`;
  meterFill.style.width = `${percent}%`;

  if (!descriptionInput.value.trim()) {
    hint.textContent = "Comece escolhendo um tipo e descrevendo a mudan\u00e7a.";
    meterFill.style.background = "var(--yellow)";
    return;
  }

  if (length <= 50) {
    hint.textContent = "\u00d3timo: direto, leg\u00edvel e f\u00e1cil de escanear no hist\u00f3rico.";
    meterFill.style.background = "var(--green)";
    return;
  }

  if (length <= 72) {
    hint.textContent = "Ainda est\u00e1 dentro do limite, mas vale cortar palavras se der.";
    meterFill.style.background = "var(--yellow)";
    return;
  }

  hint.textContent = "Passou de 72 caracteres. Tente deixar o cabe\u00e7alho mais curto.";
  meterFill.style.background = "var(--orange)";
}

function render() {
  updateTypeCards();
  const commit = buildCommit();
  preview.textContent = commit.message;
  updateQuality(commit.header);
}

async function copyCommit() {
  const commit = buildCommit();
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(commit.message);
  } else {
    const helper = document.createElement("textarea");
    helper.value = commit.message;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    document.execCommand("copy");
    helper.remove();
  }

  copyButton.lastChild.textContent = " Commit copiado";
  window.setTimeout(() => {
    copyButton.lastChild.textContent = " Copiar commit";
  }, 1600);
}

function clearForm() {
  form.reset();
  render();
  descriptionInput.focus();
}

form.addEventListener("input", render);
form.addEventListener("change", render);
copyButton.addEventListener("click", copyCommit);
clearButton.addEventListener("click", clearForm);

render();
