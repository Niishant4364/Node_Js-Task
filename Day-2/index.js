import express from 'express'
import { configDotenv } from 'dotenv'
import { GetProduct,createProduct,GetProductById,updateProduct,deleteProduct } from './Controllers/Product_handler.js'

let app= express()
app.use(express.json())
let port= process.env.PORT || 8090
app.get('/',(req,res)=>{
res.send("server started");
})


app.get('/products',GetProduct)
app.get('/products/:id',GetProductById)
app.post('/product/',createProduct)
app.put('/products/:id',updateProduct)
app.delete('/product/:id',deleteProduct)
app.listen(port,()=>{
    console.log("Server started on port 8090")

})