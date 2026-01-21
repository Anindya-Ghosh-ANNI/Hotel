const express = require("express")
const Person = require("../Models/Person")
const router = express.Router()


router.post("/post", async (req, res)=>{
    try{
        const data = req.body

        const newPerson = new Person(data)  // This puts the body data into the newPerson variable

        const response = await newPerson.save()  // Saving the data in the data base .save() is a method of the Person model
        console.log("Data saved successfully.")
        res.status(200).json(response) // After saving show the status 200 & print the response variable
    }
    catch(err){
        console.log(err)
        res.status(500).json({error: "Internal server error."})
    }
})

router.get("/get", async (req, res)=>{
    try{
        const data = await Person.find()  // .find() is a method of the Person model.
        console.log("Data Fetched.")
        res.status(200).json(data)  // The data is passed in the response to display the data.
    }
    catch(err){
        console.log(err)
        res.status(500).json({error: "Internal server error."})
    }
})

router.get("/get/:workType", async (req, res)=> {
    try{
        const workType = req.params.workType  // The workType in the first argument is not a variable. So I have to make one for this.

        if(workType=="chief" || workType=="waiter" || workType=="manager"){
            const data = await Person.find({work: workType})
            console.log("Data fetched.")
            res.status(200).json(data)
        }
        else{
            res.status(404).json("Not an valid work type. You have to choose between 'chief', 'waiter' or 'manager'.")
        } 
    }
    catch(err){
        console.log(err)
        res.status(500).json({error: "Internal server error."})
    }
})

router.patch("/update/:id", async (req, res)=> {
    try{
        const id = req.params.id
        const updatedData = req.body

        const response = await Person.findByIdAndUpdate(id, updatedData, {
            new: true, 
            runValidators: true
        })

        if(!response){
            return res.status(200).json({message: "Person not found."})
        }

        console.log("Data Updated.")
        res.status(200).json(response)
    }
    catch(err){
        console.log(err)
        res.status(500).json({error: "Internal Server Error."})
    }
})

router.delete("/delete/:id", async (req, res)=> {
    try{
        const id = req.params.id
        const deletedPerson = await Person.findByIdAndDelete(id)

        if(!deletedPerson){
            return res.status(404).json({message: "Person not found."})
        }

        res.status(200).json({
            message: "Deleted successfully.", 
            deletedItem: deletedPerson
        })
    }
    catch(err){
        console.log(err)
        res.status(500).json({error: "Internal server error."})
    }
})



module.exports = router

