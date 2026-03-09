class NoRepeatRule{

    mensage = "A Senha Não Pode Ter Caracteres Repetidos"


    validar(password){
        let caracteres = password.split("")
        let vistos = []
            for (let caractere of caracteres){


                if (vistos.includes(caractere)){
                   return false
                }           
                
                    vistos.push(caractere)

            }
            
            return true
        
        
        

    }


}
export default NoRepeatRule