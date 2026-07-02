import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname,'../uploads');

if(!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir, {recursive: true});
}
// Configure storage
const storage = multer.diskStorage({
    destination: (req,file,cb) => {
        cb(null, uploadDir);
    },
    filename: (req,file,cb)  => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random()* 1E9);
        cb(null,`${uniqueSuffix}-${file.originalname}`);
    }
});

// file filter - allow common document types
const fileFilter = (req,file,cb) => {
    const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
    ];
    if(allowedTypes.includes(file.mimetype)){
        cb(null,true);
    }else{
        cb(new Error('Only PDF, DOC, DOCX, or TXT files are allowed'), false);
    }
};
// configure multer 
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760 // 10MB default
    }
});
export default upload;