import {useState} from "react"
import {TextField,Button} from '@mui/material'

const Blog_form=({crear_blog})=>{

    //muestra las letras que se escriben en los inputs
    const [url,actualizar_url]=useState("")
    const [author,actualizar_author]=useState("")
    const [titulo,actualizar_titulo]=useState("")

    //enviar datos del blog nuevo
    const handle_submit=async(event)=>{

        //evita recargar pagina
        event.preventDefault()

            await crear_blog({
                author:author,
                titulo:titulo,
                url:url
            })

            // Limpiamos los campos visuales tecleados
            actualizar_titulo("")
            actualizar_author("")
            actualizar_url("")

    }

        return(
                <div>

                <h3>create new</h3>

                <form onSubmit={handle_submit}>

                    <TextField
                        label="titulo"
                        value={titulo}
                        onChange={({target})=>actualizar_titulo(target.value)}
                    />

                    <TextField
                        label="author"
                        value={author}
                        onChange={({target})=>actualizar_author(target.value)}
                    />

                    <TextField
                        label="url"
                        value={url}
                        onChange={({target})=>actualizar_url(target.value)}
                    />

                    <Button variant="contained" type="submit">create</Button>

                </form>
                </div>
        )
}

export default Blog_form