import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import routes from './routes/routes.js'

dotenv.config()
const app = express()

app.use(express.json()) 

const port = process.env.PORT || 6060

mongoose.connect(process.env.MONGOODB_URL)
    .then(() => console.log("MongooDb connected"))
    .catch((err) => console.log("MongooDb not connected", err.message))
app.use('/',routes)
app.listen(port, () => { console.log(`server is running on port:${port}`) })




