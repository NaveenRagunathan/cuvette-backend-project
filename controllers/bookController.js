import Book from "../models/Book.js";
import mongoose from "mongoose";

// Create a new book (Protected)
export const createBook = async (req, res) => {
    try {
        const { title, author, genre, price, inStock } = req.body;

        // Validate required fields
        if (!title || !author || !genre || price === undefined) {
            return res.status(400).json({
                message: "All fields are required (title, author, genre, price)"
            });
        }

        // Validate price
        if (price < 0) {
            return res.status(400).json({
                message: "Price cannot be negative"
            });
        }

        // Create new book
        const book = new Book({ title, author, genre, price, inStock });
        await book.save();

        res.status(201).json({
            message: "Book created successfully",
            book
        });
    } catch (error) {
        console.error("Create book error:", error);
        res.status(500).json({
            message: "Server error while creating book",
            error: error.message
        });
    }
};

// Get all books (Public)
export const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find({});

        res.status(200).json({
            count: books.length,
            books
        });
    } catch (error) {
        console.error("Get all books error:", error);
        res.status(500).json({
            message: "Server error while fetching books",
            error: error.message
        });
    }
};

// Get book by ID (Public)
export const getBookById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID format"
            });
        }

        const book = await Book.findById(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({ book });
    } catch (error) {
        console.error("Get book by ID error:", error);
        res.status(500).json({
            message: "Server error while fetching book",
            error: error.message
        });
    }
};

// Update book (Protected)
export const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, genre, price, inStock } = req.body;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID format"
            });
        }

        // Validate price if provided
        if (price !== undefined && price < 0) {
            return res.status(400).json({
                message: "Price cannot be negative"
            });
        }

        // Find and update book
        const book = await Book.findByIdAndUpdate(
            id,
            { title, author, genre, price, inStock },
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book
        });
    } catch (error) {
        console.error("Update book error:", error);
        res.status(500).json({
            message: "Server error while updating book",
            error: error.message
        });
    }
};

// Delete book (Protected)
export const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid book ID format"
            });
        }

        const book = await Book.findByIdAndDelete(id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });
    } catch (error) {
        console.error("Delete book error:", error);
        res.status(500).json({
            message: "Server error while deleting book",
            error: error.message
        });
    }
};