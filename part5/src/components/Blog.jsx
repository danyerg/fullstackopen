import {useParams,useNavigate} from 'react-router-dom'
import {Paper,Typography,Button} from '@mui/material'

const Blog=({ blogs, actualizar_likes, eliminar_blog, user})=>{
    const id=useParams().id
    const navigate=useNavigate()
    const blog=blogs.find(b => b.id === id)

    if(!blog){
        return null
    }



    const handle_delete=()=>{
    if(window.confirm("¿Seguro que quieres eliminar este blog?")){
        eliminar_blog(blog)
        navigate('/')
    }
}

    return(
        <Paper elevation={3} style={{padding:15,marginBottom:10}} className='blog'>
         <Typography variant="h5">{blog.titulo} - {blog.author}</Typography>
        <Typography variant="body2" color="text.secondary">{blog.url}</Typography>
        <Typography variant="body1">
            likes: {blog.likes}
            {user && <Button size="small" onClick={()=>actualizar_likes(blog)} style={{marginLeft:10}}>like</Button>}
        </Typography>
        <Typography variant="body2">{blog.user?.name}</Typography>
        {user?.user_name === blog.user?.user_name && (
            <Button variant="contained" color="error" size="small" onClick={handle_delete}>delete</Button>
        )}
        </Paper>
    )
}

export default Blog