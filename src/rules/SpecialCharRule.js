class SpecialCharRule{

    mensage = "A Senha Precisa Conter Pelo Menos Um Caractere Especial"

    validar(password){
        return /[@#$%^&*()-+]/.test(password)
    }
}
export default SpecialCharRule