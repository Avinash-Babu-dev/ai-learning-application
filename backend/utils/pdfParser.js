import fs from "fs/promises";
import pdfParse from "pdf-parse-fork";

/**
 * Extract text from PDF File
 * @param {string} filePath - path to PDF file
 * @returns {Promise<{text: string, numPages: number}>}
 */
export const extractTextFromPDF = async (filePath) => {
    try {
        console.log('📄 Reading PDF file:', filePath);
        const dataBuffer = await fs.readFile(filePath);
        
        console.log('📄 Buffer size:', dataBuffer.length);
        console.log('📄 Parsing PDF...');
        
        // pdf-parse-fork works with Buffer directly
        const data = await pdfParse(dataBuffer);
        
        console.log('✅ PDF parsed successfully!');
        console.log('📝 Text length:', data.text?.length || 0);
        console.log('📄 Pages:', data.numpages);
        
        return {
            text: data.text,
            numPages: data.numpages,
            info: data.info
        };
    } catch (error) {
        console.error("❌ PDF parsing error:", error.message);
        console.error("❌ Error stack:", error.stack);
        throw new Error("Failed to extract text from PDF");
    }
}