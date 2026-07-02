import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Document from './models/Document.js';

dotenv.config();

const checkDocument = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB');
        
        const documentId = '69ac568809c249055b87e171'; // LATEST document ID
        const doc = await Document.findById(documentId);
        
        if (!doc) {
            console.log('❌ Document not found');
        } else {
            console.log('\n📄 Document Status:');
            console.log('Title:', doc.title);
            console.log('Status:', doc.status);
            console.log('Has Text:', doc.extractedText ? 'Yes' : 'No');
            console.log('Text Length:', doc.extractedText?.length || 0);
            console.log('Chunks:', doc.chunks?.length || 0);
            console.log('\n');
            
            if (doc.status === 'failed') {
                console.log('⚠️  This document FAILED processing!');
                console.log('💡 Solution: Delete this document and re-upload the PDF');
            } else if (doc.status === 'processing') {
                console.log('⏳ This document is still processing...');
                console.log('💡 Wait a few more seconds');
            } else if (doc.status === 'ready') {
                console.log('✅ This document is ready to use!');
            }
        }
        
        await mongoose.disconnect();
    } catch (error) {
        console.error('Error:', error);
    }
};

checkDocument();
