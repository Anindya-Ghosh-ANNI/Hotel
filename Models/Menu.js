const mongoose = require("mongoose")

const menuSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    taste: {
        type: String,
        enum: ["sour", "sweet", "spicy"]
    },
    is_drink: {
        type: Boolean,
        default: false
    },
    ingredients: {
        type: [String],
        default: []
    },
    total_sale: {
        type: Number,
        default: 0
    }
})

const Menu = mongoose.model("Menu", menuSchema)

module.exports = Menu