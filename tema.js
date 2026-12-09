const temasGuia = {
  sistema: { nome: "Sistema", icone: "", proximo: "claro" },
  claro: { nome: "Claro", icone: "☀︎", proximo: "escuro" },
  escuro: { nome: "Escuro", icone: "☾", proximo: "sistema" }
};
const chaveTemaGuia = "guia-amigo-tema";
const preferenciaSistemaGuia = window.matchMedia("(prefers-color-scheme: dark)");
let modoTemaGuia = "sistema";
try {
  const salvo = localStorage.getItem(chaveTemaGuia);
  if (salvo === "claro" || salvo === "escuro" || salvo === "sistema") modoTemaGuia = salvo;
  else if (salvo !== null) localStorage.removeItem(chaveTemaGuia);
} catch {}

function temaEfetivoGuia() {
  if (modoTemaGuia !== "sistema") return modoTemaGuia;
  return preferenciaSistemaGuia.matches ? "escuro" : "claro";
}
document.documentElement.dataset.tema = temaEfetivoGuia();

document.addEventListener("DOMContentLoaded", () => {
  const botao = document.querySelector("#tema");
  const icone = botao.querySelector(".tema-icone");
  const cor = document.querySelector('meta[name="theme-color"]');
  function aplicarTema() {
    const efetivo = temaEfetivoGuia();
    const tema = temasGuia[modoTemaGuia];
    const atual = modoTemaGuia === "sistema" ? `Sistema (${temasGuia[efetivo].nome})` : tema.nome;
    document.documentElement.dataset.tema = efetivo;
    cor.content = getComputedStyle(document.documentElement).getPropertyValue("--fundo").trim();
    botao.dataset.modo = modoTemaGuia;
    icone.textContent = tema.icone;
    const rotulo = `Tema: ${atual}. Alternar para ${temasGuia[tema.proximo].nome}.`;
    botao.setAttribute("aria-label", rotulo);
    botao.title = rotulo;
  }
  aplicarTema();
  botao.hidden = false;
  botao.addEventListener("click", () => {
    modoTemaGuia = temasGuia[modoTemaGuia].proximo;
    aplicarTema();
    try { localStorage.setItem(chaveTemaGuia, modoTemaGuia); } catch {}
  });
  preferenciaSistemaGuia.addEventListener("change", () => {
    if (modoTemaGuia === "sistema") aplicarTema();
  });
  const limpar = document.querySelector("#limpar-dados");
  if (limpar) {
    const feedback = document.querySelector("#status-dados");
    limpar.hidden = false;
    limpar.addEventListener("click", () => {
      try {
        localStorage.removeItem(chaveTemaGuia);
        feedback.textContent = "Preferência do Guia Amigo apagada deste navegador.";
      } catch {
        feedback.textContent = "O navegador bloqueou a limpeza. Confira as configurações de dados deste site.";
      }
      modoTemaGuia = "sistema";
      aplicarTema();
    });
  }
});
