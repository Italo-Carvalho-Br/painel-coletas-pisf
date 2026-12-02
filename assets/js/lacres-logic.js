// Lógica PURA do módulo Lacres (sem DOM, sem Firebase) — testável com Node.
//
// Convenção do técnico: número de lacre "-", "0" ou vazio = amostra NÃO
// coletada; item Sim/Não marcado como "Não" = idem. Nesses casos o painel
// exibe "Sem Amostras" (tabela, Excel, fichas oficiais e resumo), e a amostra
// não conta como presente (status de entrega e rastreabilidade).
//
// Extraído do index.html para ter testes automatizados — foi exatamente aqui
// que o tratamento do "-" tinha um furo. É a fonte única: o index.html importa
// estas funções.

export const SEM_AMOSTRA_LABEL = "Sem Amostras";

/** true quando o número do lacre indica "não coletado" ("", "0" ou traços -, –, —). */
export function semAmostraLacre(v) {
  const s = (v == null ? "" : String(v)).trim();
  return s === "" || s === "0" || /^[-–—]+$/.test(s);
}

/** Rótulo de exibição do número do lacre: "Sem Amostras" ou o próprio valor. */
export function rotuloLacre(v) {
  return semAmostraLacre(v) ? SEM_AMOSTRA_LABEL : String(v == null ? "" : v).trim();
}

/** Rótulo do item Sim/Não: "Sim", "Sem Amostras" (quando "Não"/false) ou "" (não respondido). */
export function rotuloItem(v) {
  if (v === true) return "Sim";
  if (v === false) return SEM_AMOSTRA_LABEL;
  return "";
}

/** A amostra de lacre existe? (inverso de semAmostraLacre) */
export function amostraPresenteLacre(v) {
  return !semAmostraLacre(v);
}

/** O item Sim/Não existe? Aceita true, "Sim", 1 ou "1" (tolerante a dados antigos). */
export function itemPresente(v) {
  return v === true || v === "Sim" || v === 1 || v === "1";
}
