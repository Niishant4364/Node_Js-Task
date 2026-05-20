import Product from '../product_data/productData.js'

export let GetProduct=(req,res)=>{
    let resData={
        message:"All Data fetched Sucessfully ",
        allProducts: Product
    }
    res.status(200).json(resData)


}
export let GetProductById=(req,res)=>{
    let id=req.params.id;
    let ProductByid= Product.findIndex(ele=> ele.id==id)
    if(ProductByid==-1) return res.status(404).json({
        message:`product with id ${id} not found `
    })
    let data= {
        message: `Product  with id ${id} fetched sucessfully`,
        product:{...Product[ProductByid]}
    }
    res.status(200).json(data)
    
    
}
export let createProduct=(req,res)=>{
    let newData= req.body
    let newId= Product.length+1;
    newData.id= newId
    Product.push(newData)
    let data= {
        message: "new data created sucessfully",
        d: Product
    }
    res.status(200).json(data);
 
}
export let updateProduct=(req,res)=>{
       let get_id= req.params.id
    let newDataProduct= req.body
    let ProductByid=Product.findIndex(ele=> ele.id==get_id)
    if(ProductByid===-1) return res.status(404).json({
        message:`Product with id ${get_id} not found `
    })
    Product[ProductByid]= {...Product[ProductByid],...newDataProduct}
    let updatedData={
        message:`Data with id ${get_id} updated`,
        newProduct: Product

    }
    res.status(200).json(updatedData)
    
}
export let deleteProduct=(req,res)=>{
    
}