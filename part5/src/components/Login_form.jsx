import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {TextField,Button} from '@mui/material'

const Login_form=({login})=>{
    const [user_name,actualizar_name]=useState("")
    const [password,actualizar_password]=useState("")

    //permite cambiar la url en un determinado evento
    const navigate=useNavigate()

    const handle_submit=async(event)=>{
        event.preventDefault()
        const exito=await login({user_name,password})
        actualizar_name("")
        actualizar_password("")
        if(exito){
            navigate('/')
        }
    }

    return(
        <div>
            <h2>Log in to application</h2>
            <form onSubmit={handle_submit}>

                <TextField
                    label="user_name"
                    value={user_name}
                    onChange={({target})=>actualizar_name(target.value)}
                />

                <TextField
                    label="password"
                    value={password}
                    type='password'
                    onChange={({target})=>actualizar_password(target.value)}
                />

                <Button variant="contained" type="submit">login</Button>
            </form>
        </div>
    )
}

export default Login_form