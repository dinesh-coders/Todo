const express= require('express');
const mongoose= require('mongoose');
const cors =require('cors')

//instcance
const app =express();
app.use(express.json())
app.use(cors())

//connecting mongodb
mongoose.connect('mongodb://localhost:27017/mern-app')
.then( ()=>{
    console.log("conneted mongodb")
})
.catch((err)=>{
    console.log(err)
})
// create a schema 
const todoSchema= new mongoose.Schema({
    titel: {
        required : true,
        type:String
    },
    description:String
});

// create model 
const todoModel= mongoose.model('Todo',todoSchema);

//craete todo items 
app.post('/todos', async(req,res)=>{
    const {titel,description}=req.body;
    // const newTodo={
    //     id:todos.length+1,
    //     titel,
    //     description
    // };
    // todos.push(newTodo);
    // console.log(todos)
    try {
        const newTodo= new todoModel({titel,description});
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message});
    }
      
})
// get all items 
app.get('/todos',async(req,res)=>{
    try {
        const todos=await todoModel.find();
        res.json(todos)
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message});
        
    }   
})
//update a todo item
app.put("/todos/:id", async (req,res)=>{
    try {
    const {titel,description}=req.body;
    const id =req.params.id;
    const updateTodo= await todoModel.findByIdAndUpdate(
        id,
        {titel,description},
        {new:true}
    )
    if(!updateTodo){
        return res.status(404).json({message:"Todo not found"})
    }
    res.json(updateTodo)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message:error.message});
        
    }
   
})
//delete a todo item 
app.delete('/todos/:id', async(req,res)=>{
    try {
      const id= req.params.id;
      await todoModel.findByIdAndDelete(id)
      res.status(204).end()
        
    } catch (error) {
         console.log(error)
        res.status(500).json({message:error.message});
        
    }
})

// server start
port=8000
app.listen(port , ()=>{
    console.log("server is listening"+ port)
})