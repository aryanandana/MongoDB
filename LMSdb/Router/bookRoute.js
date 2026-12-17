import { Router } from "express";
import Book from '../models/Book.js'

const bookroute=Router()

//ADD BOOK

bookroute.post('/addbook',async(req,res)=>{
    try{
        const { Title, Author, Price, PublishedYear, Availability } = req.body

    if (await Book.findOne({ Title: Title })) {
      return res.send("Book already exist")
    }
    else{
        const newBook = new Book({
        Title: Title,
        Author: Author,
        Price:Number(Price),
        PublishedYear:Number(PublishedYear),
        Availability: Boolean(Availability)
      });
      await newBook.save();
      return res.send("BOOK added successfully")
    }

    }
    catch(error){
        console.log(error);
        return res.send("Something went wrong")
        

    }
})

//GET ALL BOOK

bookroute.get('/getAllBooks',async(req,res)=>{

    try {
        const allBooks = await Book.find()
        res.status(200).json(allBooks)
    }
    catch (err) {
        res.status(500).json("Internal Server Error!")
    }
})


//UPDATE BOOK BYID

bookroute.put('/updateBook/:id',async(req,res)=>{
    try{
        const {id}=req.params
        const updatebook=await Book.findByIdAndUpdate(id,req.body)

         if (!updatebook) {
            return res.status(404).json({msg: "Book not found"})
        }
        res.status(200).json({msg: "Book updated successfully"})
    }

    catch(error){
        console.log(error);
        
        res.send("Something went wrong")
    }
})

//DELETE BOOK BYID

bookroute.delete('/deleteBook/:id',async(req,res)=>{

    try{
        const {id}=req.params
        const deletebook = await Book.findByIdAndDelete(id)
        if (!deletebook) {
            return res.status(404).json({msg: "Book not found"})
        }
        res.status(200).json({msg: "Book deleted successfully"})
    }
    
    catch(error){
        console.log(error);
        return res.send('Book deleted successfully')
        
    }
})


export default bookroute