class Validator {
  constructor(rules) {
    this.rules = rules;
  }

  validarS(password) {
    
    let erros = []
    
    for (let rule of this.rules) {
      if (!rule.validar(password)) {
        erros.push(rule.mensage)
      }
    }
    return erros;
  }
}
export default Validator;
