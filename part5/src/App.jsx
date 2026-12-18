import {useState,useEffect} from 'react'
import login_services from './services/login'
import blogs_services from './services/blogs'
import Blog_form from './components/Blog_form'
import Login_form from './components/Login_form'
import {Routes, Route, Link, useNavigate } from 'react-router-dom'
import Blog_list from './components/Blog_list'
import Blog from './components/Blog'

//contiewne estilos de ui (estilos visuales)
import {Container,Alert,AppBar,Toolbar,Button} from '@mui/material'


const App=()=>{

    //variables de estado para user
    const [user,actualizar_user]=useState(null)

    //para actualizar blogs en la pantalla
    const [blogs,actualizar_blogs]=useState([])

    //notificacion
    const [mensaje_notificacion,actualizar_notificacion]=useState(null)

    //cambia la url en un evento determinado
    const navigate=useNavigate()


    //se ejecutar al recargar la pagina una sola vez
    useEffect(()=>{

        const cargar_datos=async()=>{

        //extare el inicio de seccion previo a recargar la pagina
        const usuario_guardado=window.localStorage.getItem('usuario_logeado')



        //revisa que halla un usario logeado antes de la recarga
        if(usuario_guardado){

             //de string lo convierte a json otra vez
            const user_parseado=JSON.parse(usuario_guardado)

            actualizar_user(user_parseado)
            blogs_services.set_token(user_parseado.token)}

        //muestra los blogs de la db
        const mostrar_blogs=await blogs_services.get_blogs()
        actualizar_blogs(mostrar_blogs)
        }

        cargar_datos()

    },[])

    //muestra notificacions
    const mostrar_notificacion=(texto,tipo)=>{
        actualizar_notificacion({texto,tipo})

        setTimeout(()=>{
            actualizar_notificacion(null)
        },5000);

    }

    //cerrar seccion
    const handle_logout=()=>{
        window.localStorage.removeItem('usuario_logeado')
        actualizar_user(null)
        navigate('/')
    }

    //enviar datos del blog nuevo
    const handle_blog=async(crear_blog)=>{

        try{

            //crea el nuevo blog lo guarda y lo pone al final de la lista
            const blog_guardado=await blogs_services.create(crear_blog)
            actualizar_blogs(blogs.concat(blog_guardado))

            // Un pequeño aviso para confirmar
            mostrar_notificacion(`Blog '${blog_guardado.titulo}' creado exitosamente`, "success")

            navigate('/')


        }catch{
            mostrar_notificacion("error al crear el blog", "error")
        }}

    //enviar datos del login
    const handle_login=async(credentials)=>{


        try{

            //recibe 3 datos de controller del bakend (token,user_name,name)
            const user_logeado=await login_services.login(credentials)
            actualizar_user(user_logeado)

            //traforma de json a string (y se matendra la seccion si se recarga la pagina)
            window.localStorage.setItem('usuario_logeado',JSON.stringify(user_logeado))

            //guarda el token del usuario que hizo login para crear el blog
            blogs_services.set_token(user_logeado.token)

            //avisa a login_form si debe navegar o no
            return true

        }catch{
            mostrar_notificacion("Usuario o contraseña incorrectos", "error")

            //avisa a login form si debe navegar o no
            return false
        }
    }

    //actualiza likes
     const actualizar_likes=async(blog)=>{

        //actualizar likes
        const blog_actualizado={
            ...blog,
            likes:blog.likes+1
        }

        try{
            const res=await blogs_services.update(blog.id,blog_actualizado)

            //actualiza en pnatalla solo el nuevo blog los demas no los toca
            actualizar_blogs(blogs.map(buscar=>buscar.id===res.id?res:buscar))

        }catch{
            mostrar_notificacion("error al actualizar el like","error")
        }



    }

    //elimina blogs
    const eliminar_blog=async(blog)=>{


            try{

                //eliminamos de la db
                await blogs_services.eliminar(blog.id)

                //mostramos solo los blogs diferentes al borrado
                actualizar_blogs(blogs.filter(buscar=>buscar.id!==blog.id))


            }catch{
                 mostrar_notificacion("error al eliminar el blog","error")
            }


    }

    //estilos para lso botones (lo pongo por que lo usa el curso)
    const estilo_boton={'&:hover':{bgcolor:'rgba(255,255,255,0.3)'}}

   return(

        <Container>

            {mensaje_notificacion && (
                <Alert severity={mensaje_notificacion.tipo} style={{marginTop:10,marginBottom:10}}>
                    {mensaje_notificacion.texto}
                </Alert>
            )}

            <AppBar position="static">
                <Toolbar>
                    <Button color="inherit" component={Link} to="/" sx={estilo_boton}>blogs</Button>
                    {user && <Button color="inherit" component={Link} to="/create" sx={estilo_boton}>create new</Button>}
                    {!user && <Button color="inherit" component={Link} to="/login" sx={estilo_boton}>login</Button>}
                    {user && <Button color="inherit" onClick={handle_logout}>logout</Button>}
                </Toolbar>
            </AppBar>


            <Routes>

                <Route path="/" element={
                    <Blog_list
                        blogs={blogs}
                        actualizar_likes={actualizar_likes}
                        eliminar_blog={eliminar_blog}
                        user={user}
                    />
                } />

                <Route path="/blogs/:id" element={
                    <Blog
                        blogs={blogs}
                        actualizar_likes={actualizar_likes}
                        eliminar_blog={eliminar_blog}
                        user={user}
                    />
                } />
                <Route path="/create" element={<Blog_form crear_blog={handle_blog} />} />

                <Route path="/login" element={<Login_form login={handle_login} />} />

            </Routes>
        </Container>

)


}

export default App