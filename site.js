const form = document.querySelector(".feedback-form");

if (form) {
  const status = document.querySelector("#feedback-status");
  const submit = form.querySelector("button[type='submit']");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    status.textContent = "Salvando…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new URLSearchParams(new FormData(form)),
      });
      const result = await response.json();
      status.textContent = result.message;
      if (response.ok) form.reset();
    } catch {
      status.textContent = "O serviço de feedback está indisponível. Seu texto continua no formulário.";
    } finally {
      submit.disabled = false;
    }
  });
}

if (form && location.hostname === "127.0.0.1") form.hidden = false;

const header = document.querySelector(".gz-topo");
const button = document.querySelector(".gz-topo__botao");
const menu = document.querySelector("#gz-menu-movel");
function showMenu(open) {
  document.documentElement.classList.toggle("gz-menu-aberto", open);
  button.setAttribute("aria-expanded", String(open));
  button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menu.inert = !open;
}
button.addEventListener("click", () => showMenu(menu.inert));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !menu.inert) {
    showMenu(false);
    button.focus();
  }
});
window.addEventListener("resize", () => {
  if (!button.offsetWidth) showMenu(false);
});
function updateHeader() {
  header.classList.toggle("rolou", window.scrollY > 16 || !document.querySelector(".hero"));
}
window.addEventListener("scroll", updateHeader, {passive:true});
updateHeader();
