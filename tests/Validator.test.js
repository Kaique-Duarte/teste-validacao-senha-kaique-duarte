import LowerCaseRule from "../src/rules/LowerCaseRule";
import MinCharRule from "../src/rules/MinCharRule";
import NoRepeatRule from "../src/rules/NoRepeatRule";
import NumberRule from "../src/rules/NumberRule";
import SpecialCharRule from "../src/rules/SpecialCharRule";
import UpperCaseRule from "../src/rules/UpperCaseRule";
import Validator from "../src/validator/validator";

const rules = [
  new LowerCaseRule(),
  new MinCharRule(),
  new NoRepeatRule(),
  new NumberRule(),
  new SpecialCharRule(),
  new UpperCaseRule(),
];

const validator = new Validator(rules);

test("senha válida", () => {
  const resultado = validator.validarS("Ab@1CdEfG");

  expect(resultado.length).toBe(0);
});

test("senha sem número", () => {
  const resultado = validator.validarS("Ab@CdEfGh")
  expect(resultado.length).toBeGreaterThan(0)
})

test("senha sem letra maiúscula", () => {
  const resultado = validator.validarS("ab@1cdefg")
  expect(resultado.length).toBeGreaterThan(0)
})

test("senha sem letra minúscula", () => {
  const resultado = validator.validarS("AB@1CDEFG")
  expect(resultado.length).toBeGreaterThan(0)
})

test("senha sem caractere especial", () => {
  const resultado = validator.validarS("Ab1CdEfGh")
  expect(resultado.length).toBeGreaterThan(0)
})

test("senha com caracteres repetidos", () => {
  const resultado = validator.validarS("Ab@1CdEfA")
  expect(resultado.length).toBeGreaterThan(0)
})

test("senha menor que 9 caracteres", () => {
  const resultado = validator.validarS("Ab@1CdE")
  expect(resultado.length).toBeGreaterThan(0)
})
