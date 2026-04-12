import Product from "../models/Product.js";
import mongoose from "mongoose";

// Get Product
export const getProducts = async(req, res) => {

    try {
        const products = await Product.find({});
        return res.status(200).json({ success: true , data: products});
    } catch (error) {
        console.error("Error in Fetching All Products", error.message);
        res.status(500).json({ success: false, message: "Server Error"});
    }
}

// Create Product
export const createProduct = async (req, res) => {
    
    const product = req.body;                       // user will send this data 

    if(!product.name || !product.price || !product.image) {
        return res.status(400).json({ success:false, message: "Please provide all fields"});
    }

    const newProduct = new Product(product);

    try {
        await newProduct.save();
        res.status(201).json({ success: true, data: newProduct});
    } catch (error) {
        console.error("Error in Create Product:", error.message);
        res.status(500).json({ success: false, message: "Server Error"});
    }
}

// Update Product
export const updateProduct = async(req, res) => {
    
    const { id } = req.params;
    const product = req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({ success:false, message: "Invalid Id"});
    }

    try {
        const updateProduct = await Product.findByIdAndUpdate(id, product,{new:true});
        res.status(200).json({ success: true, data: updateProduct});
    } catch (error) {
        console.error("Error in Updating Product:", error.message);
        res.status(500).json({ success: false, message: "Server Error"});
    }
}

// Delete Product 
export const deleteProduct = async(req, res) => {
    const { id } = req.params;

    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Product Deleted"});
    } catch (error) {
        console.error("Error in Deleting Product", error.message);
        res.status(500).json({ success: false, message: "Product not Found"});
    }
}