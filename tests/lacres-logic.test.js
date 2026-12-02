import { test } from "node:test";
import assert from "node:assert/strict";
import {
  SEM_AMOSTRA_LABEL,
  semAmostraLacre,
  rotuloLacre,
  rotuloItem,
  amostraPresenteLacre,
  itemPresente,
} from "../assets/js/lacres-logic.js";

test("semAmostraLacre: vazio, 0 e traços = sem amostra", () => {
  for (const v of ["", " ", "0", " 0 ", "-", "--", "–", "—", null, undefined]) {
    assert.equal(semAmostraLacre(v), true, `esperava sem amostra para ${JSON.stringify(v)}`);
  }
});

test("semAmostraLacre: número real = tem amostra", () => {
  for (const v of ["1", "0123", "A45", "100"]) {
    assert.equal(semAmostraLacre(v), false, `esperava amostra para ${JSON.stringify(v)}`);
  }
});

test("rotuloLacre: devolve rótulo ou o valor", () => {
  assert.equal(rotuloLacre("0"), SEM_AMOSTRA_LABEL);
  assert.equal(rotuloLacre("-"), SEM_AMOSTRA_LABEL);
  assert.equal(rotuloLacre(""), SEM_AMOSTRA_LABEL);
  assert.equal(rotuloLacre(" 789 "), "789"); // trim
  assert.equal(rotuloLacre("A12"), "A12");
});

test("rotuloItem: Sim / Sem Amostras / vazio", () => {
  assert.equal(rotuloItem(true), "Sim");
  assert.equal(rotuloItem(false), SEM_AMOSTRA_LABEL);
  assert.equal(rotuloItem(undefined), "");
  assert.equal(rotuloItem(null), "");
  assert.equal(rotuloItem("Sim"), ""); // só bool estrito vira rótulo (igual ao original)
});

test("amostraPresenteLacre: inverso de semAmostraLacre", () => {
  assert.equal(amostraPresenteLacre("0"), false);
  assert.equal(amostraPresenteLacre("-"), false);
  assert.equal(amostraPresenteLacre("55"), true);
});

test("itemPresente: aceita true/'Sim'/1/'1'", () => {
  for (const v of [true, "Sim", 1, "1"]) assert.equal(itemPresente(v), true);
  for (const v of [false, "Não", 0, "0", "", null, undefined]) assert.equal(itemPresente(v), false);
});
