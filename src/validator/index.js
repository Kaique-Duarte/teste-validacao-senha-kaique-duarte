import LowerCaseRule from "../rules/LowerCaseRule.js";
import MinCharRule from "../rules/MinCharRule.js";
import NoRepeatRule from "../rules/NoRepeatRule.js";
import NumberRule from "../rules/NumberRule.js";
import SpecialCharRule from "../rules/SpecialCharRule.js";
import UpperCaseRule from "../rules/UpperCaseRule.js";
import Validator from "./validator.js";

let rules = [new LowerCaseRule(), new MinCharRule(), new NoRepeatRule(), new NumberRule(), new SpecialCharRule(), new UpperCaseRule()]

let password = "dadad"
let validador = new Validator(rules)

let resultado = validador.validarS(password)

if (resultado.length === 0){
    console.log("Senha Valida")
}
else{
    console.log("Erros: ")
    console.log(resultado)
}