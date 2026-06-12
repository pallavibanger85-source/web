import express from 'express'
import {create_user} from '../controller/controller.js'
import multer from 'multer'

const routes= express.Router()

const upload = multer({ storage: multer.diskStorage({}) });

routes.post('/user/create-account', upload.single('userImg'),create_user)

routes.use((req,res)=>{ 
    res.status(404).send({status:false, msg:'invalid url'})
})
export default routes