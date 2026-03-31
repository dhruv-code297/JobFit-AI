import pdf from 'pdf-parse';
import fs from 'fs';

/**
 * Extract text from PDF file
 * @param {string} filePath - Path to PDF file
 * @returns {Promise<string>} Extracted text
 */
export const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`PDF parsing failed: ${error.message}`);
  }
};

/**
 * Validate PDF file
 * @param {object} file - Multer file object
 * @returns {boolean} Is valid
 */
export const validatePDFFile = (file) => {
  if (!file) return false;
  
  const validMimeTypes = ['application/pdf'];
  const maxFileSize = 5 * 1024 * 1024; // 5MB
  
  return (
    validMimeTypes.includes(file.mimetype) &&
    file.size <= maxFileSize
  );
};
