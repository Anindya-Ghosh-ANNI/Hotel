const express = require("express")
const Menu = require("../Models/Menu")
const router = express.Router()

router.post("/post", async (req, res)=> {
    try{
        const data = req.body
        const newMenu = new Menu(data)

        const response = await newMenu.save()

        console.log("Menu saved successfully")
        res.status(200).json(response)
    }
    catch(err){
        console.log(err)
        res.status(500).json({error: "Internal Server Error."})
    }
})

router.get("/get", async (req, res)=> {
    try{
        const data = await Menu.find()

        console.log("Menu fetched successfully.")
        res.status(200).json(data)
    }
    catch(err){
        console.log(err)
        res.status(200).json({error: "Internal server error."})
    }
})

router.delete("/delete/:id", async (req, res)=> {
    try{
        const id = req.params.id
        const deletedMenu = await Menu.findByIdAndDelete(id)

        if(!deletedMenu){
            return res.status(404).json({message: "Menu not found."})
        }

        res.status(200).json({
            message: "Menu deleted successfully.",
            deletedItem: deletedMenu
        })
    }
    catch(err){
        res.status(500).json({error: "Internal server error."})
    }
})


module.exports = router