class UpperCaseRule{

    mensage = "A Senha Precisa Conter Pelo Menos Uma Letra Maiúscula"

    validar(password){
        return /[A-Z]/.test(password)

    }
}
export default UpperCaseRule