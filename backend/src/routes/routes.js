import express from 'express'
import {createUser} from '../controller/controller.js'
const routes= express.Router()


routes.post('/a',createUser)
routes.use((req,res)=>{ 
    res.status(404).send({status:false, msg:'invalid url'})
})
export default routes