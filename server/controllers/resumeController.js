import Resume from '../models/Resume.js';
import { extractTextFromPDF, validatePDFFile } from '../utils/pdfParser.js';
import fs from 'fs';

/**
 * Upload resume file
 * POST /api/upload
 */
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    if (!validatePDFFile(req.file)) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: 'Invalid PDF file' });
    }

    // Extract text from PDF
    const rawText = await extractTextFromPDF(req.file.path);

    // Create resume record
    const resume = new Resume({
      userId: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      rawText,
      status: 'uploaded',
    });

    await resume.save();

    res.status(201).json({
      success: true,
      message: 'Resume uploaded successfully',
      resumeId: resume._id,
      fileName: resume.fileName,
    });
  } catch (error) {
    console.error('Upload Error:', error);
    res.status(500).json({ error: 'Failed to upload resume' });
  }
};

/**
 * Get resume details
 * GET /api/resume/:id
 */
export const getResume = async (req, res) => {
  try {
    const { id } = req.params;

    const resume = await Resume.findOne({ _id: id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    res.json({
      success: true,
      data: resume,
    });
  } catch (error) {
    console.error('Get Resume Error:', error);
    res.status(500).json({ error: 'Failed to fetch resume' });
  }
};

/**
 * Get user's resume history
 * GET /api/resume
 */
export const getUserResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .sort({ uploadedAt: -1 })
      .select('-rawText'); // Exclude large text field

    res.json({
      success: true,
      data: resumes,
    });
  } catch (error) {
    console.error('Get Resumes Error:', error);
    res.status(500).json({ error: 'Failed to fetch resumes' });
  }
};

/**
 * Delete resume
 * DELETE /api/resume/:id
 */
export const deleteResume = async (req, res) => {
  try {
    const { id } = req.params;

    const resume = await Resume.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    // Delete file from disk if it exists
    if (resume.filePath && fs.existsSync(resume.filePath)) {
      fs.unlinkSync(resume.filePath);
    }

    res.json({
      success: true,
      message: 'Resume deleted successfully',
    });
  } catch (error) {
    console.error('Delete Error:', error);
    res.status(500).json({ error: 'Failed to delete resume' });
  }
};
