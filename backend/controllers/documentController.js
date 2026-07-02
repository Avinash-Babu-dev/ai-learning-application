import Document from '../models/Document.js';
import Flashcard from '../models/Flashcard.js';
import Quiz from '../models/Quiz.js';
import {extractTextFromPDF} from '../utils/pdfParser.js';
import {chunkText} from '../utils/textChunker.js';
import fs from 'fs/promises';
import mongoose from 'mongoose';

//@desc upload PDF document
//@route POST /api/documents/upload
//access Private
export const uploadDocument = async(req,res,next)=>{
    try{
        if(!req.file){
            return res.status(400).json({
                success:false,
                error:'Please upload a PDF File',
                statusCode: 400
            });
        }
        const {title} = req.body;
        const documentTitle = title?.trim() || req.file.originalname;
        // construct the url for the uploaded file
        const baseUrl = `http://localhost:${process.env.PORT || 8000}`;
        const fileUrl = `${baseUrl}/uploads/${req.file.filename}`;
        // create a document now 
        const document = await Document.create({
            userId: req.user._id,
            title: documentTitle,
            fileName: req.file.originalname,
            filePath: fileUrl,
            fileSize: req.file.size,
            status: 'processing'
        });
        // process PDF in background
        processPDF(document._id, req.file.path).catch(err=>{
            console.error('PDF processing error: ',err);
        });
        res.status(201).json({
            success: true,
            data: document
        });
    }catch(error){
        // clean up file on error
        if(req.file){
            await fs.unlink(req.file.path).catch(() => {});
        }
        next(error);
    }
};

// Helper function to process pdf 
const processPDF = async(documentId, filePath) => {
    try{
        const {text} = await extractTextFromPDF(filePath);
        // create chunks
        const chunks = chunkText(text, 500, 50);
        // update document
        await Document.findByIdAndUpdate(documentId,{
            extractedText: text,
            chunks: chunks,
            status: 'ready'
        });
        console.log(` Document ${documentId} processed successfully`);
    }catch(error) {
        console.error(`Error processing document ${documentId} :`,error);
        await Document.findByIdAndUpdate(documentId,{
            status: 'failed'
        });
    }
};

//@desc get all user documents
//@route GET /api/documents
//access Private
export const getDocuments = async(req,res,next) =>{
    try{
    const { search } = req.query;
    
    // Build match query
    const matchQuery = { userId: new mongoose.Types.ObjectId(req.user._id) };
    
    // Add search filter if provided
    if (search && search.trim()) {
        matchQuery.$or = [
            { title: { $regex: search, $options: 'i' } },
            { fileName: { $regex: search, $options: 'i' } }
        ];
    }
    
    const documents = await Document.aggregate([
        {
            $match: matchQuery
        },
        {
            $lookup: {
            from : 'flashcards',
            localField: '_id',
            foreignField: 'documentId',
            as: 'flashcardSets'
        }
    },
    {
        $lookup: {
            from: 'quizzes',
            localField: '_id',
            foreignField: 'documentId',
            as: 'quizzes'
        }
    },
    {
        $addFields: {
            flashcardCount: { $size: { $ifNull: ['$flashcardSets', []] } },
            quizCount: { $size: { $ifNull: ['$quizzes', []] } }
        }
    },
    {
        $project: {
            extractedText: 0,
            chunks: 0,
            flashcardSets: 0,
            quizzes: 0
        }
    },
    {
        $sort : {uploadDate: -1}
    }
    ]);
    res.status(200).json({
        success: true,
        count: documents.length,
        data: documents
    });
    }catch(error){
        next(error);
    }
};

//@desc get single user document
//@route GET /api/documents/:id
//access Private
export const getDocument = async(req,res,next)=>{
    try{
    const document = await Document.findOne({
        _id: req.params.id,
        userId: req.user._id
    });
    if(!document){
        return res.status(404).json({
            success: false,
            error: 'Document not found',
            statusCode : 404
        });
    }
    // get counts of associated flashcards and quizzes 
    // FIXED: was `flashcardCount` (undefined), now uses `flashcards` variable
    const flashcards = await Flashcard.countDocuments({ documentId: document._id, userId: req.user._id});
    const quizCount = await Quiz.countDocuments({ documentId: document._id, userId: req.user._id});
    // update last accessed 
    document.lastaccessed = Date.now();
    await document.save();
    const documentData = document.toObject();
    // FIXED: was `documentData.flashcardCount = flashcardCount` (undefined variable)
    documentData.flashcardCount = flashcards;
    documentData.quizCount = quizCount;
    // FIXED: was `success: TuningMethod` (wrong import), now `success: true`
    res.status(200).json({
        success: true,
        data: documentData
    });
    }catch(error){
        next(error);
    }
};

//@desc delete document
//@route DELETE /api/documents/:id
//access Private
export const deleteDocument = async(req,res,next)=>{
    try{
    const document = await Document.findOne({
        _id: req.params.id,
        userId: req.user._id
    });
    if(!document) {
        return res.status(404).json({
            success: false,
            error: 'Document not found',
            statusCode: 404
        });
    }
    // Try deleting file from filesystem (may fail if URL-based)
    const localPath = document.filePath.replace(/^https?:\/\/[^/]+/, '');
    await fs.unlink(`./uploads${localPath}`.replace('/uploads/uploads/','/uploads/')).catch(()=>{});
    // delete document and related data
    await document.deleteOne();
    // cascade delete flashcards and quizzes for this document
    await Flashcard.deleteMany({ documentId: document._id }).catch(() => {});
    await Quiz.deleteMany({ documentId: document._id }).catch(() => {});
    res.status(200).json({
        success: true,
        message: 'Document deleted Successfully'
    });
    }catch(error){
        next(error);
    }
};