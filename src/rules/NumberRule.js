class NumberRule{
  
  mensage = "A Senha Precisa Conter Pelo Menos Um Número"

  validar(password) {
    return /[0-9]/.test(password)

  }
}

export default NumberRule