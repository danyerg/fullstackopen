import axios from "axios";

//post para crear blog (enviando token)

const base_url='/api/blogs'
let token

//guarda el token y le añade bearer al principio
const set_token=(new_token)=>{
    token=`Bearer ${new_token}`}

//crea el blog usando el token (si la petcion post no lleva token no se crea)
const create=async(nuevo_blog)=>{
    const config={
        headers:{Authorization:token}}

    const response=await axios.post(base_url,nuevo_blog,config)
    return response.data}

//actializar blog
const update=async(id,blog_actualizado)=>{
    const res=await axios.put(`${base_url}/${id}`,blog_actualizado)
    return res.data}

//pedir blogs
const get_blogs=async()=>{
    const res=await axios.get(base_url)

    //responde con el body de la url (en axios es data)
    return res.data}

//eliminar blogs (por usuario asociado al blog)
const eliminar=async(id)=>{

    const config={
        headers:{Authorization:token}}

    const res=await axios.delete(`${base_url}/${id}`,config)
    return res.data}

export default {set_token,create,get_blogs,update,eliminar}