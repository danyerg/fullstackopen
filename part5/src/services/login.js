import axios from 'axios'

//post para hacer login

const base_url='/api/login'

//funcion asincrona (permite segir intercatuando y no pegarse)
const login=async(Credential)=>{

    //manda los datos del post desde el fonted al bakend
    const response= await axios.post(base_url,Credential)

    //devuelve el objeto recibido del bakend atra vez de axios
    return response.data
}

export default {login}