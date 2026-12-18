//elimina lso datos de la db de test cada vez que se inicica una prueba 

const router=require('express').Router()
const user=require('../models/user')
const blog=require('../models/blog')

router.post('/reset',async(req,res)=>{
    await blog.deleteMany({})
    await user.deleteMany({})
    res.status(204).end()
})

module.exports=router