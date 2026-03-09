class LowerCaseRule {

    mensage = "A Senha Precisa Conter Pelo Menos Uma Letra Minúscula"

    validar(password){
        return /[a-z]/.test(password)
    }

}
export default LowerCaseRule