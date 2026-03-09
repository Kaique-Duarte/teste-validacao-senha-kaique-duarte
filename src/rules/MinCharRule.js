class MinCharRule{

    mensage = "A Senha Precisa Conter Pelo Menos 9 Caracteres"


    validar(password){
        return password.length >= 9
    }


}
export default MinCharRule
